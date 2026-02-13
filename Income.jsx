import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { incomeAPI } from '../services/api';
import {
  Plus,
  Search,
  Trash2,
  Edit3,
  X,
  ArrowUpRight
} from 'lucide-react';
import { format } from 'date-fns';

const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    amount: '',
    source: '',
    notes: '',
    date: format(new Date(), 'yyyy-MM-dd')
  });

  const loadIncomes = async () => {
    try {
      const { data } = await incomeAPI.getAll();
      setIncomes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIncomes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await incomeAPI.update(editingId, formData);
      } else {
        await incomeAPI.create(formData);
      }
      setShowModal(false);
      resetForm();
      loadIncomes();
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      amount: '',
      source: '',
      notes: '',
      date: format(new Date(), 'yyyy-MM-dd')
    });
  };

  const handleEdit = (inc) => {
    setEditingId(inc._id);
    setFormData({
      amount: inc.amount,
      source: inc.source,
      notes: inc.notes || '',
      date: format(new Date(inc.date), 'yyyy-MM-dd')
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this income record?')) {
      try {
        await incomeAPI.delete(id);
        loadIncomes();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <Layout>
      <header className="page-header animate-fade-in">
        <div>
          <h1>Income</h1>
          <p>Manage your earnings and revenue sources</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={20} />
          Add Income
        </button>
      </header>

      <section className="stats-grid mt-2">
        <div className="glass-card stat-card">
          <div className="stat-icon income-bg">
            <ArrowUpRight size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Total Earnings</span>
            <h2 className="stat-value text-success">
              ${incomes.reduce((acc, curr) => acc + curr.amount, 0).toFixed(2)}
            </h2>
          </div>
        </div>
      </section>

      <div className="transactions-container glass-card mt-2">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Source</th>
              <th>Notes</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {incomes.map((inc) => (
              <tr key={inc._id} className="table-row">
                <td>
                  <span className="font-semibold">{inc.source}</span>
                </td>
                <td>
                  <span className="text-dim text-sm">{inc.notes || '-'}</span>
                </td>
                <td>
                  <span className="text-dim text-sm">{format(new Date(inc.date), 'MMM dd, yyyy')}</span>
                </td>
                <td>
                  <span className="tx-amount text-success">+${inc.amount?.toFixed(2)}</span>
                </td>
                <td>
                  <div className="actions-cell">
                    <button className="icon-btn" onClick={() => handleDelete(inc._id)}>
                      <Trash2 size={18} />
                    </button>
                    <button className="icon-btn" onClick={() => handleEdit(inc)}>
                      <Edit3 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!incomes.length && !loading && (
              <tr>
                <td colSpan="5" className="empty-state">No income records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-card animate-fade-in">
            <div className="modal-header">
              <h2>{editingId ? 'Edit Income' : 'Add New Income'}</h2>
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
                <label className="input-label">Source</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. Salary, Freelance"
                  required
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                />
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
                <label className="input-label">Notes (Optional)</label>
                <textarea
                  className="input-field"
                  rows="3"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full mt-1">
                Save Income
              </button>
            </form>
          </div>
        </div>
      )}

    </Layout>
  );
};

export default Income;
