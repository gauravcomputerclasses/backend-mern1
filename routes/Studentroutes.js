// step 1 : express ko bulao
const express = require("express");

// express ke router ko use kar
const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        message: "Welcome to student dashboard",
    });
});

router.get("/view", (req, res) => {
    res.json({
        message: "See all Students",
    });
});

router.get("/add", (req, res) => {
    res.json({
        message: "Add Student",
    });
});

router.get("/update", (req, res) => {
    res.json({
        message: "Update Student",
    });
});

module.exports = router;
