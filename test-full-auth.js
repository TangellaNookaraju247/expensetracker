const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

async function testFullAuth() {
    try {
        const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/expense-tracker';
        console.log(`Connecting to Mongo...`);
        await mongoose.connect(mongoURI);
        console.log(`Connected.`);

        const randomId = Math.floor(Math.random() * 10000);
        const email = `testuser${randomId}@example.com`;
        const password = 'password123';
        const name = 'Test User';

        console.log(`Registering user: ${email}`);

        // 1. Register
        const salt = await bcrypt.genSalt(12);
        const hash = await bcrypt.hash(password, salt);
        const user = new User({ name, email, passwordHash: hash });
        await user.save();
        console.log(`User registered successfully with ID: ${user._id}`);

        // 2. Login
        console.log(`Attempting login for: ${email}`);
        const foundUser = await User.findOne({ email });
        if (!foundUser) {
            throw new Error('User not found after registration!');
        }

        const isMatch = await bcrypt.compare(password, foundUser.passwordHash);
        if (isMatch) {
            console.log('SUCCESS: Password matches correctly.');
        } else {
            throw new Error('FAILURE: Password mismatch.');
        }

        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('ERROR:', err);
        process.exit(1);
    }
}

testFullAuth();
