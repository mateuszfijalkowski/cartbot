const express = require('express');
const cors = require('cors');  // Importowanie biblioteki CORS
const db = require('./database');
const app = express();
const port = 5000;

app.use(cors());  // Dodaj middleware CORS do obsługi zapytań z innych domen

// Endpoint do pobierania produktów
app.get('/products', (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

app.listen(port, () => {
    console.log(`Serwer działa na http://localhost:${port}`);
});
