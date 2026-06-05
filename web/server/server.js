const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite database
const dbPath = path.join('/app/data', 'pview.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS masterfolder (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      path TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('masterfolder table ready');
    }
  });
}

// GET all masterfolders
app.get('/api/masterfolders', (req, res) => {
  db.all('SELECT * FROM masterfolder ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET single masterfolder
app.get('/api/masterfolders/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM masterfolder WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    res.json(row);
  });
});

// POST create new masterfolder
app.post('/api/masterfolders', (req, res) => {
  const { path: folderPath, name } = req.body;
  
  if (!folderPath || !name) {
    res.status(400).json({ error: 'path and name are required' });
    return;
  }
  
  db.run(
    'INSERT INTO masterfolder (path, name) VALUES (?, ?)',
    [folderPath, name],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, path: folderPath, name, created_at: new Date().toISOString() });
    }
  );
});

// PUT update masterfolder
app.put('/api/masterfolders/:id', (req, res) => {
  const id = req.params.id;
  const { path: folderPath, name } = req.body;
  
  if (!folderPath || !name) {
    res.status(400).json({ error: 'path and name are required' });
    return;
  }
  
  db.run(
    'UPDATE masterfolder SET path = ?, name = ? WHERE id = ?',
    [folderPath, name, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.json({ id, path: folderPath, name });
    }
  );
});

// DELETE masterfolder
app.delete('/api/masterfolders/:id', (req, res) => {
  const id = req.params.id;
  
  db.run('DELETE FROM masterfolder WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    res.json({ success: true });
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});
