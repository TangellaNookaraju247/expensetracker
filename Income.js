const { Schema, model } = require('mongoose');
const IncomeSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  source: { type: String, required: true },
  notes: String,
  date: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});
module.exports = model('Income', IncomeSchema);
