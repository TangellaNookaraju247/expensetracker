const Expense = require('../models/Expense');
const Income = require('../models/Income');

module.exports = {
    getSummary: async (req, res) => {
        try {
            const userId = req.user._id;

            // Parallel queries for speed
            const [expenses, incomes] = await Promise.all([
                Expense.find({ userId }).sort({ date: -1 }),
                Income.find({ userId }).sort({ date: -1 })
            ]);

            const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
            const totalIncome = incomes.reduce((acc, curr) => acc + curr.amount, 0);
            const balance = totalIncome - totalExpenses;

            // Category-wise expenses
            const categorySummary = {};
            expenses.forEach(exp => {
                categorySummary[exp.category] = (categorySummary[exp.category] || 0) + exp.amount;
            });

            const categoryChartData = Object.keys(categorySummary).map(cat => ({
                name: cat,
                value: categorySummary[cat]
            }));

            // Recent transactions (combine last 5 of both)
            const combined = [
                ...expenses.map(e => ({ ...e.toObject(), type: 'expense' })),
                ...incomes.map(i => ({ ...i.toObject(), source: i.source, type: 'income' }))
            ]
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 5);

            // Monthly data for Bar Chart (last 6 months)
            const sixMonthsAgo = new Date();
            sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

            // Group by month
            const monthlyData = {};

            const formatMonth = (date) => {
                return new Date(date).toLocaleString('default', { month: 'short' });
            };

            expenses.forEach(e => {
                if (new Date(e.date) >= sixMonthsAgo) {
                    const m = formatMonth(e.date);
                    if (!monthlyData[m]) monthlyData[m] = { month: m, income: 0, expense: 0 };
                    monthlyData[m].expense += e.amount;
                }
            });

            incomes.forEach(i => {
                if (new Date(i.date) >= sixMonthsAgo) {
                    const m = formatMonth(i.date);
                    if (!monthlyData[m]) monthlyData[m] = { month: m, income: 0, expense: 0 };
                    monthlyData[m].income += i.amount;
                }
            });

            const barChartData = Object.values(monthlyData);

            res.json({
                totalIncome,
                totalExpenses,
                balance,
                recentTransactions: combined,
                categoryChartData,
                barChartData
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};
