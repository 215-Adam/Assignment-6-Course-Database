const express = require("express"); 
const sqlite3 = require("sqlite3").verbose(); 
const app = express(); 
const port = 3000; 

// Middleware 
app.use(express.json());

// Connect to database 
const db = new sqlite3.Database('./database/university.db', (err) => {
    if (err) {
        console.error('Error connecting to database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
    }
});
db.all('SELECT * FROM courses', (err, rows) => {
    console.log(rows); // Array of all courses
});
// Get all courses
app.get('/api/courses', (req, res) => { 
    db.all('SELECT * FROM courses', (err, rows) => { 
        res.json(rows); 
    }); 
});
db.all('SELECT * FROM courses WHERE id = ?', [1], (err, row) => {
    console.log(row); // Single course object with id of 1
});
// GET single course
app.get('/api/courses/:id', (req, res) => { 
    const id = req.params.id; 
    db.all('SELECT * FROM courses WHERE id = ?', [id], (err, row) => { 
        res.json(row); 
    }); 
});
// POST new course
app.post('/api/courses', (req, res) => {
    const { courseCode, title, credits, description, semester } = req.body;

    db.run(
        `INSERT INTO courses (courseCode, title, credits, description, semester)
         VALUES (?, ?, ?, ?, ?)`,
        [courseCode, title, credits, description, semester],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            // Return the ID of the newly inserted course
            res.json({ id: this.lastID });
        }
    );
});
// Update an existing course
app.put('/api/courses/:id', (req, res) => { 
    const id = req.params.id; 
    const { courseCode, title, credits, description, semester } = req.body; 

    db.run(
        `UPDATE courses 
         SET courseCode = ?, title = ?, credits = ?, description = ?, semester = ? 
         WHERE id = ?`,
        [courseCode, title, credits, description, semester, id], 
        function(err) { 
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: 'Course updated' }); 
        }
    ); 
});
// DELETE a course
app.delete('/api/courses/:id', (req, res) => { 
    const id = req.params.id; 

    db.run(
        'DELETE FROM courses WHERE id = ?', 
        [id], 
        function(err) { 
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: 'Course deleted' }); 
        }
    ); 
});


// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});