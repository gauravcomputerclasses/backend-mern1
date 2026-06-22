// step 1 : express ko bulao
const express = require("express");

// sample students data in object
const studentsData = {
    students: [
        { id: 1, name: "Aarav Sharma", age: 20, course: "BCA" },
        { id: 2, name: "Priya Verma", age: 21, course: "BSc IT" },
        { id: 3, name: "Rohan Singh", age: 19, course: "BTech" },
    ],
};

// express ke router ko use kar
const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        message: "Welcome to student dashboard",
    });
});

router.get("/view", (req, res) => {
    res.json({
        message: "Fetch Success",
    });
});

router.post("/add", (req, res) => {
    console.log(req.body);
    res.json({
        message: "New Student Added",
        data: req.body,
    });
});

router.get("/update", (req, res) => {
    res.json({
        message: "Update Student",
    });
});

module.exports = router;
