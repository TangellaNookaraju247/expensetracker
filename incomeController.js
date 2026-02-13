const Income = require('../models/Income');
const { emitToUser } = require('../socket');
module.exports = {
  create: async (req, res) => {
    const { amount, source, date, notes } = req.body;
    const income = new Income({
      userId: req.user._id,
      amount,
      source,
      notes,
      date: date ? new Date(date) : new Date()
    });
    await income.save();
    emitToUser(req.user._id, 'dataChanged', { kind: 'income', action: 'create', income });
    res.status(201).json({ income });
  },
  getAll: async (req, res) => {
    const incomes = await Income.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(incomes);
  },
  update: async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const inc = await Income.findOneAndUpdate({ _id: id, userId: req.user._id }, updates, { new: true });
    if (!inc) return res.status(404).json({ error: 'Not found' });
    emitToUser(req.user._id, 'dataChanged', { kind: 'income', action: 'update', income: inc });
    res.json({ income: inc });
  },
  delete: async (req, res) => {
    const { id } = req.params;
    const del = await Income.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!del) return res.status(404).json({ error: 'Not found' });
    emitToUser(req.user._id, 'dataChanged', { kind: 'income', action: 'delete', id });
    res.status(204).send();
  }
};
