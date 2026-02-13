const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Expense = require('./models/Expense');
const Income = require('./models/Income');
require('dotenv').config();

async function seed() {
    try {
        const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/expense-tracker';
        await mongoose.connect(mongoURI);

        // Clear existing data for test user
        const email = 'test@test.com';
        await User.deleteOne({ email });

        const salt = await bcrypt.genSalt(12);
        const hash = await bcrypt.hash('password123', salt);

        const user = new User({
            name: 'Demo User',
            email: email,
            passwordHash: hash
        });
        await user.save();

        const expenses = [
            { userId: user._id, amount: 45.50, category: 'Food', description: 'Grocery shopping', date: new Date() },
            { userId: user._id, amount: 15.00, category: 'Travel', description: 'Uber ride', date: new Date() },
            { userId: user._id, amount: 120.00, category: 'Utilities', description: 'Electricity bill', date: new Date(new Date().setDate(1)) },
            { userId: user._id, amount: 25.00, category: 'Food', description: 'Lunch', date: new Date() }
        ];

        const incomes = [
            { userId: user._id, amount: 3000.00, source: 'Monthly Salary', notes: 'Main income source', date: new Date(new Date().setDate(1)) },
            { userId: user._id, amount: 150.00, source: 'Freelance', notes: 'Logo design', date: new Date() }
        ];

        await Expense.insertMany(expenses);
        await Income.insertMany(incomes);

        console.log('Database seeded successfully!');
        console.log('Email: test@test.com');
        console.log('Password: password123');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seed();
