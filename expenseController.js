const Expense = require('../models/Expense');
const { emitToUser } = require('../socket');
module.exports = {
  create: async (req, res) => {
    const { amount, category, description, date } = req.body;
    const expense = new Expense({
      userId: req.user._id,
      amount,
      category,
      description,
      date: date ? new Date(date) : new Date(),
    });
    await expense.save();
    // Emit realtime update to the user
    emitToUser(req.user._id, 'dataChanged', { kind: 'expense', action: 'create', expense });
    res.status(201).json({ expense });
  },
  getAll: async (req, res) => {
    const expenses = await Expense.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(expenses);
  },
  update: async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const exp = await Expense.findOneAndUpdate({ _id: id, userId: req.user._id }, updates, { new: true });
    if (!exp) return res.status(404).json({ error: 'Not found' });
    emitToUser(req.user._id, 'dataChanged', { kind: 'expense', action: 'update', expense: exp });
    res.json({ expense: exp });
  },
  delete: async (req, res) => {
    const { id } = req.params;
    const del = await Expense.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!del) return res.status(404).json({ error: 'Not found' });
    emitToUser(req.user._id, 'dataChanged', { kind: 'expense', action: 'delete', id });
    res.status(204).send();
  }
};
