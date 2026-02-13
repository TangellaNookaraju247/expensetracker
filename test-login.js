const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

async function testLogin() {
    try {
        const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/expense-tracker';
        await mongoose.connect(mongoURI);

        const email = 'test@test.com';
        const password = 'password123';

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            console.log('TEST FAILURE: User not found in database.');
            process.exit(1);
        }

        const ok = await bcrypt.compare(password, user.passwordHash);
        if (ok) {
            console.log('TEST SUCCESS: Password matches correctly.');
        } else {
            console.log('TEST FAILURE: Password mismatch.');
            console.log('Stored hash:', user.passwordHash);
        }
        process.exit(0);
    } catch (err) {
        console.error('TEST ERROR:', err);
        process.exit(1);
    }
}
testLogin();
