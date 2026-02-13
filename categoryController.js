const Category = require('../models/Category');

module.exports = {
    create: async (req, res) => {
        try {
            const { name, type, color, icon } = req.body;
            const category = new Category({
                userId: req.user._id,
                name,
                type,
                color,
                icon
            });
            await category.save();
            res.status(201).json(category);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    getAll: async (req, res) => {
        try {
            const categories = await Category.find({ userId: req.user._id });
            res.json(categories);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    delete: async (req, res) => {
        try {
            await Category.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};
