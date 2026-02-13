import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';
import { Plus, Trash2, Tag, Palette } from 'lucide-react';

const CategoryPage = () => {
    const [categories, setCategories] = useState([]);
    const [newCat, setNewCat] = useState({ name: '', color: '#3b82f6', type: 'expense' });

    const loadCategories = async () => {
        try {
            const { data } = await api.get('/categories');
            setCategories(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/categories', newCat);
            setNewCat({ name: '', color: '#3b82f6', type: 'expense' });
            loadCategories();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/categories/${id}`);
            loadCategories();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Layout>
            <header className="page-header animate-fade-in">
                <div>
                    <h1>Categories</h1>
                    <p>Organize your transactions with custom categories</p>
                </div>
            </header>

            <div className="grid grid-cols-2 gap-2 mt-2">
                <section className="glass-card p-2">
                    <h3>Create New Category</h3>
                    <form onSubmit={handleCreate} className="mt-1 space-y-1">
                        <div className="input-group">
                            <label className="input-label">Category Name</label>
                            <input
                                type="text"
                                className="input-field"
                                value={newCat.name}
                                onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Type</label>
                            <select
                                className="input-field"
                                value={newCat.type}
                                onChange={(e) => setNewCat({ ...newCat, type: e.target.value })}
                            >
                                <option value="expense">Expense</option>
                                <option value="income">Income</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label className="input-label">Color</label>
                            <div className="flex gap-1 items-center">
                                <input
                                    type="color"
                                    className="w-12 h-10 border-none rounded cursor-pointer"
                                    value={newCat.color}
                                    onChange={(e) => setNewCat({ ...newCat, color: e.target.value })}
                                />
                                <span className="text-dim text-sm">{newCat.color}</span>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary w-full">
                            <Plus size={18} /> Add Category
                        </button>
                    </form>
                </section>

                <section className="glass-card p-2">
                    <h3>Existing Categories</h3>
                    <div className="category-list mt-1">
                        {categories.map(cat => (
                            <div key={cat._id} className="category-item">
                                <div className="flex items-center gap-1">
                                    <div
                                        className="w-4 h-4 rounded-full"
                                        style={{ backgroundColor: cat.color }}
                                    ></div>
                                    <span>{cat.name}</span>
                                    <span className="text-xs text-dim ml-1 uppercase">{cat.type}</span>
                                </div>
                                <button className="icon-btn text-danger" onClick={() => handleDelete(cat._id)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                        {!categories.length && <p className="text-dim text-center py-2">No custom categories yet.</p>}
                    </div>
                </section>
            </div>

        </Layout>
    );
};

export default CategoryPage;
