const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const frontendPath = path.resolve(__dirname, "../frontend");

app.use(express.static(frontendPath));

app.get("/health", (request, response) => {
    response.status(200).json({
        status: "healthy",
        service: "real-estate-registry-api"
    });
});

module.exports = app;