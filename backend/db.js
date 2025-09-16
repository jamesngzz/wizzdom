const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'data.sqlite');
const db = new sqlite3.Database(dbPath);

function initialize() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS login_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT,
      success INTEGER NOT NULL,
      ip TEXT,
      user_agent TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  });
}

function recordLoginAttempt({ username, success, ip, userAgent }) {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO login_attempts (username, success, ip, user_agent) VALUES (?, ?, ?, ?)`,
      [username || null, success ? 1 : 0, ip || null, userAgent || null],
      function(err) {
        if (err) return reject(err);
        resolve(this.lastID);
      }
    );
  });
}

function getAttemptsByUsername(username, { limit = 50 } = {}) {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT id, username, success, ip, user_agent as userAgent, created_at as createdAt
       FROM login_attempts
       WHERE username = ?
       ORDER BY created_at DESC
       LIMIT ?`,
      [username, limit],
      function(err, rows) {
        if (err) return reject(err);
        resolve(rows || []);
      }
    );
  });
}

module.exports = { initialize, recordLoginAttempt, getAttemptsByUsername };


