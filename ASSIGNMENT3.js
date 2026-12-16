const express = require("express");

const app = express();

app.use(express.json());

let students = [
    { id: "1", name: "dev", course: Btech },
    { id: "2", name: "geetu", course: BCA }
];

app.get("/students", (req, res) => {
    res.json(students);
});

app.get("/students/:id", (req, res) => {
    const student = students.find(s => s.id === req.params.id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

app.post("/students", (req, res) => {
    const { name, age } = req.body;

    const student = {
        id: String(students.length + 1),
        name: name,
        age: age
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student: student
    });
});

app.listen(4000, () => {
    console.log("REST API running on http://localhost:4000");
});
