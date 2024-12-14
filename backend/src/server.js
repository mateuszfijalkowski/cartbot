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
        return res.status(400).json({ message: 'Brak produktów w koszyku lub brak emaila.' });
    }

    // Obliczamy całkowitą cenę zamówienia
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    // Tworzymy zamówienie w tabeli 'orders'
    db.run('INSERT INTO orders (user_email, total_price) VALUES (?, ?)', [email, totalPrice], function (err) {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        const orderId = this.lastID; // ID ostatnio dodanego zamówienia

        // Dodajemy produkty do tabeli 'order_items'
        const stmt = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)');
        cart.forEach(item => {
            stmt.run(orderId, item.id, item.quantity, item.price);
        });
        stmt.finalize();

        res.status(201).json({ message: 'Zamówienie zostało złożone pomyślnie!' });
    });
});

// Endpoint do logowania użytkownika
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Proszę uzupełnić wszystkie pola.' });
    }

    // Sprawdzenie, czy użytkownik istnieje w bazie
    db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        if (!user) {
            return res.status(400).json({ message: 'Użytkownik nie znaleziony.' });
        }

        // Sprawdzenie hasła
        const isPasswordCorrect = bcrypt.compareSync(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: 'Nieprawidłowe hasło.' });
        }

        // Logowanie udane - tworzymy sesję użytkownika
        res.status(200).json({
            message: 'Zalogowano pomyślnie!',
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    });
});

// Uruchomienie serwera
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
