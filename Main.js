const express = require('express');
const Login = require('./authController');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static("Partials"));
app.use('/Auth', Login);

app.get(['/', '/Login'], (req, res) => {
    res.sendFile(path.join(__dirname, "Views", "Login.html"));
});

app.get('/Register', (req, res) => {
    res.sendFile(path.join(__dirname, "Views", "Register.html"));
});

app.listen(1000, () => {
    console.log("Server is Running");
});