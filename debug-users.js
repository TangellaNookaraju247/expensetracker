const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

async function checkUsers() {
    try {
        const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/expense-tracker';
        await mongoose.connect(mongoURI);
        const users = await User.find({}, 'name email');
        console.log('Registered Users:');
        console.table(users.map(u => ({ name: u.name, email: u.email })));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
checkUsers();
