// Import the Express framework
const express = require("express");

// Create an Express application
const app = express();

// Define the port number
const PORT = 5000;

// Create the first route
app.get("/", (req, res) => {
    res.send("🚀 Welcome to EduSphere AI Backend API v1.0");
});

// Start the server
app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
});