const { Schema, model } = require('mongoose');
const ExpenseSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  description: String,
  date: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});
module.exports = model('Expense', ExpenseSchema);
