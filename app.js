// Import Express
const express = require("express");
const studentRoutes = require("./routes/Studentroutes");
const teacherRoutes = require("./routes/TeacherRoutes");

// Create Express application
const app = express();

// Define server port
const PORT = 5000;

// Built-in middleware for JSON requests
app.use(express.json());

// sample GET API
app.get("/", (req, res) => {
    res.json({
        message: "Okay Your API is working.",
    });
});

// use the route created
app.use("/student", studentRoutes);
app.use("/teacher", teacherRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
