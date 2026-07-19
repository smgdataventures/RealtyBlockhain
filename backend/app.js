const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Serve the framework-free frontend from Express.
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/health", (request, response) => {
    response.status(200).json({
        status: "healthy",
        service: "real-estate-registry-api"
    });
});

module.exports = app;