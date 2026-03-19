
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Models ko sirf ek baar yahan import karein
const User = require('../models/User'); 

// --- 1. REGISTER ROUTE ---
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        let user = await User.findOne({ where: { email } });
        if (user) return res.status(400).json({ msg: "User already exists" });

        // Password hashing
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({ msg: "User registered successfully!" });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// --- 2. LOGIN ROUTE ---
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // User ko email se find karein
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ msg: "Invalid Credentials" });
        }

        // Password match karein
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: "Invalid Credentials" });
        }

        // JWT Token generate karein
        const payload = { userId: user.id };
        const token = jwt.sign(
            payload, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );

        // Success response
        res.json({ 
            token, 
            user: { id: user.id, name: user.name } 
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

module.exports = router;