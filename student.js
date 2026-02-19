const express = require('express');
const app = express();
const port = process.env.port || 3000;

app.use(express.json());

// In-memory storage (no database)
let students = [];
let idCounter = 1;

// Home route
app.get('/', (req, res) => {
    res.send("Student Portal API is Running...");
});

// Add student
app.post('/students', (req, res) => {
    const { name, course, marks } = req.body;

    const newStudent = {
        id: idCounter++,
        name,
        course,
        marks
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// Get all students
app.get('/students', (req, res) => {
    res.json(students);
});

// Get single student
app.get('/students/:id', (req, res) => {
    const student = students.find(s => s.id == req.params.id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// Update marks
app.put('/students/:id', (req, res) => {
    const student = students.find(s => s.id == req.params.id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    student.marks = req.body.marks;
    res.json(student);
});

// Delete student
app.delete('/students/:id', (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.json({ message: "Student deleted successfully" });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
