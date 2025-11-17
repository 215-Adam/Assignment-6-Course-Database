const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Correct path since seed.js is in the same folder as university.db
const dbPath = path.join(__dirname, 'university.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) return console.error('Cannot open database:', err.message);
    console.log('Connected to SQLite database');
});

// Insert courses
const insertCourses = `
INSERT INTO courses (courseCode, title, credits, description, semester)
VALUES
('CS101', 'Intro Programming', 3, 'Learn Python basics', 'Fall 2024'),
('BIO120', 'General Biology', 3, 'Introduction to biological principles', 'Fall 2024'),
('MATH150', 'Calculus I', 4, 'Basic calculus', 'Fall 2024'),
('ENG101', 'Composition I', 3, 'Academic writing and critical thinking', 'Spring 2025'),
('ME210', 'Thermodynamics', 3, 'Principles of thermodynamics and heat transfer', 'Spring 2025'),
('CS301', 'Database Systems', 3, 'Design and implementation of database systems', 'Fall 2024'),
('PHYS201', 'Physics II', 4, 'Electricity, magnetism, and modern physics', 'Spring 2025'),
('CS201', 'Data Structures', 4, 'Study of fundamental data structures and algorithms', 'Spring 2025')
`;

db.run(insertCourses, function(err) {
    if (err) return console.error('Error inserting courses:', err.message);
    console.log('Courses successfully inserted');

    // Verify
    db.all('SELECT * FROM courses', (err, rows) => {
        if (err) return console.error(err.message);
        console.log('Courses in database:');
        console.log(rows);
        db.close();
    });
});
