const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.resolve(__dirname, 'books.db'), (err) => {
  if (err) console.error('Erreur SQLite :', err.message);
  else console.log('Connecté à SQLite');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titre TEXT NOT NULL,
    auteur TEXT NOT NULL
  )`);
});

module.exports = db;
