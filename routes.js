const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /books - Liste tous les livres
router.get('/', (req, res) => {
  db.all('SELECT * FROM books ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST /books - Ajoute un livre
router.post('/', (req, res) => {
  const { titre, auteur } = req.body;
  if (!titre || !auteur || !String(titre).trim() || !String(auteur).trim()) {
    return res.status(400).json({ error: 'Titre et auteur requis.' });
  }

  db.run('INSERT INTO books (titre, auteur) VALUES (?, ?)',
    [String(titre).trim(), String(auteur).trim()],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID, titre: titre.trim(), auteur: auteur.trim() });
    }
  );
});

module.exports = router;
