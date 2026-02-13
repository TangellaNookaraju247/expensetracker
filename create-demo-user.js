const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

async function createDemoUser() {
    try {
        const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/expense-tracker';
        await mongoose.connect(mongoURI);
        console.log('Connected to MongoDB.');

        const email = 'test@test.com';
        const password = 'password123';
        const name = 'Demo User';

        // Delete existing user to start fresh
        await User.deleteOne({ email });
        console.log('Existing demo user deleted (if any).');

        // Create new user
        const salt = await bcrypt.genSalt(12);
        const hash = await bcrypt.hash(password, salt);
        const user = new User({ name, email, passwordHash: hash });
        await user.save();
        console.log('New demo user created.');

        // Verify immediately
        const foundUser = await User.findOne({ email });
        const isMatch = await bcrypt.compare(password, foundUser.passwordHash);

        if (isMatch) {
            console.log('SUCCESS: Internal verification passed. Login should work.');
        } else {
            console.error('FAILURE: Internal verification failed! Something is wrong with bcrypt.');
        }

        console.log('-----------------------------------');
        console.log('Login with these credentials:');
        console.log('Email: test@test.com');
        console.log('Password: password123');
        console.log('-----------------------------------');

        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

createDemoUser();
