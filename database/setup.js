const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Correct path to database in the same folder
const db = new sqlite3.Database(path.join(__dirname, 'university.db'), (err) => {
    if (err) return console.error('Error connecting to database:', err.message);
    console.log('Connected to SQLite database');
});

// Create courses table if it doesn't exist
db.run(`
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    courseCode TEXT,
    title TEXT,
    credits INTEGER,
    description TEXT,
    semester TEXT
  )
`, (err) => {
    if (err) return console.error('Error creating table:', err.message);
    console.log('Courses table created or already exists');
    db.close(); // Close the connection
});
