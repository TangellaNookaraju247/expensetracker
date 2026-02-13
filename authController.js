const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = {
    register: async (req, res) => {
        try {
            const { name, email, password } = req.body;
            if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });

            const normalizedEmail = email.trim().toLowerCase();
            const existing = await User.findOne({ email: normalizedEmail });
            if (existing) return res.status(400).json({ error: 'User already exists' });

            const salt = await bcrypt.genSalt(12);
            const hash = await bcrypt.hash(password, salt);

            const user = new User({ name, email: normalizedEmail, passwordHash: hash });
            await user.save();

            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
            res.status(201).json({ user: { id: user._id, name: user.name, email: user.email }, token });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    login: async (req, res) => {
        try {
            const { email, password } = req.body;
            if (!email || !password) return res.status(400).json({ error: 'Missing fields' });

            const normalizedEmail = email.trim().toLowerCase();
            console.log(`Login attempt for: [${normalizedEmail}]`);

            const user = await User.findOne({ email: normalizedEmail });
            if (!user) {
                console.log(`Login failed: User [${normalizedEmail}] not found.`);
                return res.status(400).json({ error: 'Invalid credentials' });
            }

            const ok = await bcrypt.compare(password, user.passwordHash);
            if (!ok) {
                console.log(`Login failed: Password mismatch for [${normalizedEmail}].`);
                return res.status(400).json({ error: 'Invalid credentials' });
            }

            user.lastLogin = new Date();
            await user.save();

            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
            res.json({ user: { id: user._id, name: user.name, email: user.email }, token });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};
