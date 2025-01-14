const express = require('express');
const path = require('path');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const db = require('./database');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serwowanie obrazów z folderu 'public/images'
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// Endpoint do składania zamówienia
app.post('/order', (req, res) => {
  const { email, cart } = req.body;

  if (!email || !cart || cart.length === 0) {
    return res
      .status(400)
      .json({ message: 'Brak produktów w koszyku lub brak emaila.' });
  }

  // Obliczamy całkowitą cenę zamówienia
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Tworzymy zamówienie w tabeli 'orders', używając user_email zamiast user_id
  db.run(
    'INSERT INTO orders (user_email, total_price) VALUES (?, ?)',
    [email, totalPrice],
    function (err) {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      const orderId = this.lastID; // ID ostatnio dodanego zamówienia

      // Dodajemy produkty do tabeli 'order_items'
      const stmt = db.prepare(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)'
      );
      cart.forEach((item) => {
        stmt.run(orderId, item.id, item.quantity, item.price);
      });
      stmt.finalize();

      res.status(201).json({ message: 'Zamówienie zostało złożone pomyślnie!' });
    }
  );
});

app.post('/register', (req, res) => {
    const { name, email, password } = req.body;
  
    // Sprawdzamy, czy wszystkie dane zostały przesłane
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Proszę uzupełnić wszystkie pola.' });
    }
  
    // Sprawdzamy, czy użytkownik już istnieje w bazie
    db.get('SELECT id FROM users WHERE email = ?', [email], (err, row) => {
      if (err) {
        return res.status(500).json({ message: 'Błąd sprawdzania użytkownika.' });
      }
  
      if (row) {
        return res.status(400).json({ message: 'Użytkownik z tym emailem już istnieje.' });
      }
  
      // Haszujemy hasło przed zapisaniem
      const hashedPassword = bcrypt.hashSync(password, 10);
  
      // Dodajemy nowego użytkownika do bazy
      db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, hashedPassword], function (err) {
        if (err) {
          return res.status(500).json({ message: 'Błąd podczas rejestracji użytkownika.' });
        }
  
        const newUser = {
          id: this.lastID,
          name: name,
          email: email,
        };
  
        res.status(201).json({ message: 'Zarejestrowano pomyślnie!', user: newUser });
      });
    });
  });
  
  

// Endpoint do logowania użytkownika
app.post('/login', (req, res) => {
    const { email, password } = req.body;
  
    if (!email || !password) {
      return res.status(400).json({ message: 'Proszę uzupełnić wszystkie pola.' });
    }
  
    // Sprawdzamy, czy użytkownik istnieje w bazie
    db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
  
      if (!user) {
        return res.status(400).json({ message: 'Użytkownik nie znaleziony.' });
      }
  
      // Weryfikujemy poprawność hasła
      const isPasswordCorrect = bcrypt.compareSync(password, user.password);
      if (!isPasswordCorrect) {
        return res.status(400).json({ message: 'Nieprawidłowe hasło.' });
      }
  
      // Jeśli hasło jest poprawne, zwracamy dane użytkownika (z wyjątkiem hasła)
      res.status(200).json({
        message: 'Zalogowano pomyślnie!',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    });
  });

  app.post('/checkout', (req, res) => {
    const { email, cart, paymentMethod } = req.body; // Dodano paymentMethod

    if (!email || cart.length === 0 || !paymentMethod) {
        return res
            .status(400)
            .json({ message: 'Koszyk jest pusty, brak użytkownika lub brak metody płatności.' });
    }

    // Obliczanie łącznej ceny zamówienia
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // Rozpoczynamy transakcję, aby dodać zamówienie i jego elementy
    db.serialize(() => {
        // Dodajemy zamówienie do tabeli `orders` (używając user_email zamiast user_id)
        db.run(
            'INSERT INTO orders (user_email, total_price, payment_method) VALUES (?, ?, ?)',
            [email, totalPrice, paymentMethod],
            function (err) {
                if (err) {
                    return res.status(500).json({ message: err.message });
                }

                const orderId = this.lastID; // ID zamówienia, które właśnie zostało dodane

                // Teraz dodajemy przedmioty zamówienia do tabeli `order_items`
                const stmt = db.prepare(
                    'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)'
                );
                cart.forEach((item) => {
                    stmt.run(orderId, item.id, item.quantity, item.price);
                });

                stmt.finalize((err) => {
                    if (err) {
                        return res.status(500).json({ message: err.message });
                    }

                    res
                        .status(200)
                        .json({ message: 'Zamówienie zostało złożone pomyślnie!' });
                });
            }
        );
    });
});


// Endpoint zwracający produkty
app.get('/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows); // Zwracamy dane produktów w formacie JSON
  });
});

// Backend: Endpoint do pobierania szczegółowych danych produktu
app.get('/products/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }
    if (!row) {
      return res.status(404).json({ message: 'Produkt nie znaleziony' });
    }
    res.json(row); // Zwracamy cały produkt, w tym detailed_description
  });
});

// Endpoint do aktualizacji ulubionych produktów
app.post('/favorites', (req, res) => {
  const { userId, favorites } = req.body;

  if (!userId || !Array.isArray(favorites)) {
    return res.status(400).json({ message: 'Nieprawidłowe dane.' });
  }

  db.run(
    'UPDATE users SET favorites = ? WHERE id = ?',
    [JSON.stringify(favorites), userId],
    function (err) {
      if (err) {
        console.error('Błąd zapisu ulubionych produktów:', err);
        return res.status(500).json({ message: 'Błąd serwera.' });
      }
      res.status(200).json({ message: 'Ulubione produkty zapisane.' });
    }
  );
});

// Endpoint do pobierania ulubionych produktów
app.get('/favorites', (req, res) => {
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ message: 'Brak ID użytkownika.' });
  }

  db.get('SELECT favorites FROM users WHERE id = ?', [userId], (err, row) => {
    if (err) {
      console.error('Błąd pobierania ulubionych produktów:', err);
      return res.status(500).json({ message: 'Błąd serwera.' });
    }

    if (!row || !row.favorites) {
      return res.status(404).json({ message: 'Brak ulubionych produktów.' });
    }

    res.status(200).json({ favorites: JSON.parse(row.favorites) });
  });
});

// Sprawdzenie, czy tabela `users` zawiera kolumnę `favorites`
db.all("PRAGMA table_info(users);", (err, columns) => {
  if (err) {
    console.error("Błąd przy sprawdzaniu kolumny:", err);
    return;
  }

  const columnExists = Array.isArray(columns) && columns.some((column) => column.name === "favorites");

  if (!columnExists) {
    db.run('ALTER TABLE users ADD COLUMN favorites TEXT DEFAULT \'[]\';', (err) => {
      if (err) {
        console.error("Błąd podczas dodawania kolumny:", err);
      } else {
        console.log("Kolumna 'favorites' została pomyślnie dodana.");
      }
    });
  }
});

app.get("/products/:id/accessories", (req, res) => {
  const productId = req.params.id;

  const query = `
    SELECT p2.id, p2.name, p2.price, p2.description, p2.image
    FROM product_accessories AS pa
    JOIN products AS p1 ON pa.product_id = p1.id
    JOIN products AS p2 ON pa.accessory_id = p2.id
    WHERE p1.id = ?
  `;

  db.all(query, [productId], (err, rows) => {
    if (err) {
      console.error("Błąd podczas pobierania akcesoriów:", err.message);
      res.status(500).json([]);
    } else {
      res.json(rows);
    }
  });
});

// Uruchomienie serwera
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
