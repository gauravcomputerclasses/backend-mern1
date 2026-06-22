// express ko bulao
const express = require("express");
const router = express.Router();

// Sample Teachers Data
const teachers = [
    { id: 1, name: "Mr. Ahmed Khan", subject: "Mathematics", experience: 8 },
    { id: 2, name: "Ms. Fatima Ali", subject: "English", experience: 5 },
    { id: 3, name: "Mr. Hassan Raza", subject: "Physics", experience: 10 },
    { id: 4, name: "Ms. Aisha Malik", subject: "Chemistry", experience: 6 },
    { id: 5, name: "Mr. Ali Hassan", subject: "Biology", experience: 7 },
];

router.get("/", (req, res) => {
    res.json({
        message: "Welcome to Teacher dashboard",
    });
});

router.get("/view", (req, res) => {
    res.json({
        message: "Teacher Data Found Success",
        data: teachers,
    });
});

router.post("/add", (req, res) => {
    console.log(req.body);
    teachers.push(req.body);
    res.json({
        message: "Teacher added success",
        data: req.body,
    });
});

router.get("/update", (req, res) => {
    res.json({
        message: "Update Teacher",
    });
});

module.exports = router;
