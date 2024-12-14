const sqlite3 = require('sqlite3').verbose()

const db = new sqlite3.Database('./store.db', (err) => {
  if (err) {
    console.error('Błąd połączenia z bazą:', err.message)
  } else {
    console.log('Połączono z bazą danych.')
  }
})

// Tworzymy tabelę produktów, jeśli jeszcze nie istnieje
db.serialize(() => {
  db.run(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price REAL NOT NULL,
            description TEXT,
            image TEXT
        )
    `)

  db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        )
    `)
  })

  // Tworzymy tabelę zamówień, jeśli jeszcze nie istnieje
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_email TEXT NOT NULL,
            total_price REAL NOT NULL,
            status TEXT DEFAULT 'pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
});

// Tworzymy tabelę order_items (produkty w zamówieniu), jeśli jeszcze nie istnieje
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL,
            price REAL NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id),
            FOREIGN KEY (product_id) REFERENCES products(id)
        )
    `);
});

  

  // Dodajemy przykładowe produkty, ale tylko jeśli nie istnieją w bazie
  const stmt = db.prepare(
    'INSERT INTO products (name, price, description, image) VALUES (?, ?, ?, ?)',
  )

  // Funkcja do dodawania produktów tylko, jeśli jeszcze ich nie ma w tabeli
  const addProduct = (name, price, description, image) => {
    db.get('SELECT id FROM products WHERE name = ?', [name], (err, row) => {
      if (err) {
        console.error('Błąd sprawdzania produktu:', err.message)
        return
      }

      if (!row) {
        // Jeśli produkt nie istnieje, dodajemy go
        stmt.run(name, price, description, image)
        console.log(`Dodano produkt: ${name}`)
      } else {
        console.log(`Produkt ${name} już istnieje w bazie.`)
      }
    })
  }

  addProduct('Laptop', 2999.99, 'Wydajny laptop do pracy', 'laptop.jpg')
  addProduct(
    'Smartphone',
    999.99,
    'Nowoczesny smartfon z Androidem',
    'smartphone.jpg',
  )
  addProduct('Tablet', 1599.99, 'Tablet do pracy i rozrywki', 'tablet.jpg')

  stmt.finalize()
})

module.exports = db
