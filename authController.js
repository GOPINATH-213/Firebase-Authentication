const express = require("express");
const { auth, User } = require('./Config');
const bcrypt = require('bcryptjs');
const Router = express.Router();

Router.post("/Login", async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.send({ msg: "Email or Password is missing" });
        }
        const snapshot = await User.where("email", "==", email).get();
        if (snapshot.empty) {
            return res.send({ msg: "Email is Invalid" });
        }
        const userData = snapshot.docs[0].data();
        const isMatch = await bcrypt.compare(password, userData.hashedPassword);
        if (!isMatch) {
            return res.send({ msg: "Password is Invalid" });
        }
        const userRecord = await auth.getUserByEmail(email);
        res.send({ msg: "Login successful", user: userRecord });
    } catch (error) {
        res.status(400).send(error);
    }
});

Router.post("/Register", async (req, res) => {
    const { Username, email, password, confirm_password } = req.body;
    try {
        if (password !== confirm_password) {
            return res.send({ msg: "Passwords do not match" });
        }
        const emailExists = await User.where("email", "==", email).get();
        if (!emailExists.empty) {
            return res.send({ msg: "Email is already taken" });
        }
        let hashedPassword = await bcrypt.hash(password, 8);
        await User.add({ Username, email, hashedPassword });
        await auth.createUser({
            email,
            hashedPassword
        });
        res.send({ msg: "Registered Successfully" });
    } catch (error) {
        res.status(400).send(error);
    }
});

module.exports = Router;
