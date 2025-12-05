const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

// Serve HTML form
app.get("/", (req, res) => {
    res.send(`
        <h2>Submit Your Name</h2>
        <form action="/submit" method="POST">
            <label>Name:</label>
            <input name="username" required />
            <button type="submit">Submit</button>
        </form>
    `);
});

// POST /submit → Forward request to Flask
app.post("/submit", async (req, res) => {
    try {
        const username = req.body.username;

        // Send data to Flask backend inside Docker network
        const flaskResponse = await axios.post("http://backend:5000/submit", {
            username: username,
        });

        res.send(flaskResponse.data);

    } catch (err) {
        console.error(err);
        res.status(500).send("Error communicating with backend");
    }
});

// Start frontend server
app.listen(3000, "0.0.0.0", () => {
    console.log("Frontend running on port 3000");
});

