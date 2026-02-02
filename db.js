// db.js
const mariadb = require('mariadb');

// Verbindung zur MariaDB
const pool = mariadb.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'firma',
    connectionLimit: 5
});

// Pool exportieren
module.exports = pool;
