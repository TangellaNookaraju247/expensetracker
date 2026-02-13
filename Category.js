const { Schema, model } = require('mongoose');

const CategorySchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    type: { type: String, enum: ['expense', 'income'], default: 'expense' },
    color: { type: String, default: '#3b82f6' }, // For better UI
    icon: String,
    createdAt: { type: Date, default: Date.now },
});

// Avoid duplicate category names for the same user
CategorySchema.index({ userId: 1, name: 1 }, { unique: true });

module.exports = model('Category', CategorySchema);
