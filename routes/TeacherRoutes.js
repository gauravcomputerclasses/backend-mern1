// express ko bulao

const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        message: "Welcome to Teacher dashboard",
    });
});

router.get("/view", (req, res) => {
    res.json({
        message: "See all Teachers",
    });
});

router.get("/add", (req, res) => {
    res.json({
        message: "Add Teacher",
    });
});

router.get("/update", (req, res) => {
    res.json({
        message: "Update Teacher",
    });
});

module.exports = router;
