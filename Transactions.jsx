import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api, { expenseAPI } from '../services/api';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Trash2,
  Edit3,
  ChevronRight,
  X
} from 'lucide-react';
import { format } from 'date-fns';

const Transactions = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    description: '',
    date: format(new Date(), 'yyyy-MM-dd')
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState([]);
  const defaultCategories = ['Food', 'Travel', 'Rent', 'Shopping', 'Health', 'Utilities', 'Entertainment', 'Other'];

  const loadData = async () => {
    try {
      const [expRes, catRes] = await Promise.all([
        expenseAPI.getAll(),
        api.get('/categories')
      ]);
      setExpenses(expRes.data);

      const customCats = catRes.data.filter(c => c.type === 'expense').map(c => c.name);
      setCategories([...new Set([...defaultCategories, ...customCats])]);

      // Set default category if not set
      if (!formData.category) {
        setFormData(prev => ({ ...prev, category: defaultCategories[0] }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await expenseAPI.update(editingId, formData);
      } else {
        await expenseAPI.create(formData);
      }
      setShowModal(false);
      resetForm();
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      amount: '',
      category: categories[0] || 'Food',
      description: '',
      date: format(new Date(), 'yyyy-MM-dd')
    });
  };

  const handleEdit = (exp) => {
    setEditingId(exp._id);
    setFormData({
      amount: exp.amount,
      category: exp.category,
      description: exp.description || '',
      date: format(new Date(exp.date), 'yyyy-MM-dd')
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await expenseAPI.delete(id);
        loadData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <Layout>
      <header className="page-header animate-fade-in">
        <div>
          <h1>Expenses</h1>
          <p>Track and manage your daily spending</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={20} />
          Add Expense
        </button>
      </header>

      <section className="filters-bar glass-card mt-2">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filters-actions">
          <button className="filter-btn">
            <Filter size={18} />
            Filter
          </button>
        </div>
      </section>

      <div className="transactions-container glass-card mt-2">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses
              .filter(exp =>
                exp.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                exp.category?.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((exp) => (
                <tr key={exp._id} className="table-row">
                  <td>
                    <div className="desc-cell">
                      <span className="tx-title">{exp.description || 'No description'}</span>
                    </div>
                  </td>
                  <td>
                    <span className="category-tag">{exp.category}</span>
                  </td>
                  <td>
                    <span className="text-dim text-sm">{format(new Date(exp.date), 'MMM dd, yyyy')}</span>
                  </td>
                  <td>
                    <span className="tx-amount text-danger">-${exp.amount?.toFixed(2)}</span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button className="icon-btn" onClick={() => handleDelete(exp._id)}>
                        <Trash2 size={18} />
                      </button>
                      <button className="icon-btn" onClick={() => handleEdit(exp)}>
                        <Edit3 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            {!expenses.length && !loading && (
              <tr>
                <td colSpan="5" className="empty-state">No expenses found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-card animate-fade-in">
            <div className="modal-header">
              <h2>{editingId ? 'Edit Expense' : 'Add New Expense'}</h2>
              <button className="icon-btn" onClick={() => { setShowModal(false); resetForm(); }}>
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="input-group">
                <label className="input-label">Amount</label>
                <input
                  type="number"
                  className="input-field"
                  step="0.01"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Category</label>
                <select
                  className="input-field"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label className="input-label">Date</label>
                <input
                  type="date"
                  className="input-field"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label className="input-label">Description (Optional)</label>
                <textarea
                  className="input-field"
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full mt-1">
                Save Expense
              </button>
            </form>
          </div>
        </div>
      )}

    </Layout>
  );
};

export default Transactions;
