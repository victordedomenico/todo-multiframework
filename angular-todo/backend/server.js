'use strict';

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.use(cors());
app.use(express.json());

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id         SERIAL PRIMARY KEY,
      title      VARCHAR(255) NOT NULL,
      description TEXT,
      completed  BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP
    )
  `);
  console.log('Database ready.');
}

async function waitForDb(retries = 10) {
  for (let i = 0; i < retries; i++) {
    try {
      await initDb();
      return;
    } catch (err) {
      console.log(`DB not ready (${i + 1}/${retries}), retrying in 2s...`);
      await new Promise(r => setTimeout(r, 2000));
    }
  }
  throw new Error('Could not connect to database.');
}

// GET /api/tasks
app.get('/api/tasks', async (_req, res) => {
  const { rows } = await pool.query('SELECT * FROM tasks ORDER BY created_at DESC');
  res.json(rows);
});

// GET /api/tasks/:id
app.get('/api/tasks/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM tasks WHERE id = $1', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
});

// POST /api/tasks
app.post('/api/tasks', async (req, res) => {
  const { title, description = null, completed = false } = req.body;
  if (!title || !title.trim()) {
    return res.status(422).json({ error: 'Le titre ne peut pas être vide.' });
  }
  const { rows } = await pool.query(
    'INSERT INTO tasks (title, description, completed) VALUES ($1, $2, $3) RETURNING *',
    [title.trim(), description, completed]
  );
  res.status(201).json(rows[0]);
});

// PUT /api/tasks/:id
app.put('/api/tasks/:id', async (req, res) => {
  const { title, description = null, completed } = req.body;
  if (!title || !title.trim()) {
    return res.status(422).json({ error: 'Le titre ne peut pas être vide.' });
  }
  const { rows } = await pool.query(
    `UPDATE tasks
     SET title=$1, description=$2, completed=$3, updated_at=NOW()
     WHERE id=$4 RETURNING *`,
    [title.trim(), description, completed, req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
});

// PATCH /api/tasks/:id/toggle
app.patch('/api/tasks/:id/toggle', async (req, res) => {
  const { rows } = await pool.query(
    'UPDATE tasks SET completed = NOT completed, updated_at=NOW() WHERE id=$1 RETURNING *',
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
});

// DELETE /api/tasks/:id
app.delete('/api/tasks/:id', async (req, res) => {
  await pool.query('DELETE FROM tasks WHERE id=$1', [req.params.id]);
  res.status(204).end();
});

waitForDb().then(() => {
  app.listen(PORT, () => console.log(`API listening on port ${PORT}`));
}).catch(err => {
  console.error(err);
  process.exit(1);
});
