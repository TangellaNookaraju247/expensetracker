const mongoose = require('mongoose');
require('dotenv').config();
async function connect() {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/expense-tracker';
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error', err);
    process.exit(1);
  }
}
connect();
