// backend/src/database.js
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./store.db', (err) => {
    if (err) {
        console.error("Błąd połączenia z bazą:", err.message);
    } else {
        console.log('Połączono z bazą danych.');
    }
});

// Tworzymy tabelę produktów, jeśli jeszcze nie istnieje
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price REAL NOT NULL,
            description TEXT
        )
    `);
});

// Dodajemy przykładowe produkty
db.serialize(() => {
    const stmt = db.prepare("INSERT INTO products (name, price, description) VALUES (?, ?, ?)");

    stmt.run('Laptop', 2999.99, 'Wydajny laptop do pracy');
    stmt.run('Smartphone', 999.99, 'Nowoczesny smartfon z Androidem');
    stmt.run('Tablet', 1599.99, 'Tablet do pracy i rozrywki');
    
    stmt.finalize();
});


module.exports = db;
