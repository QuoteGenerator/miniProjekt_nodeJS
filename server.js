const express = require('express');
const pool = require('./db'); // Pool aus db.js importieren

const app = express();
const port = 3000;

// Statisches Verzeichnis für HTML-Dateien
app.use(express.static('public'));

// Route, die JSON liefert
app.get('/api/mitarbeiter', async (req, res) => {
    let conn;
    try {
        const rows = await pool.query("SELECT vorname, nachname FROM mitarbeiter");
        res.json(rows); // JSON-Antwort
    } catch (err) {
        console.error(err);
    } finally {
        if (conn) conn.release();
    }
});

app.listen(port, () => {
    console.log(`Server läuft auf http://localhost:${port}`);
});
