import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { dashboardAPI } from '../services/api';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowRight,
  Plus,
  Calendar
} from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data } = await dashboardAPI.getSummary();
        setSummary(data);
      } catch (err) {
        console.error('Failed to load summary', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-full">
        <div className="loader"></div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <header className="dashboard-header animate-fade-in flex flex-col gap-4 mb-6">
        <div>
          <h1>Financial Dashboard</h1>
          <p className="text-muted">Welcome back! Here's your overview.</p>
        </div>
        <div className="date-display w-fit px-4 py-2 bg-white/5 rounded-lg border border-white/10 flex items-center gap-2 text-primary font-medium">
          <Calendar size={18} />
          <span>{format(new Date(), 'MMMM dd, yyyy')}</span>
        </div>
      </header>

      <section className="stats-grid mb-6">
        <div className="glass-card stat-card">
          <div className="stat-icon income-bg">
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Total Income</span>
            <h2 className="stat-value text-success">${summary?.totalIncome?.toFixed(2)}</h2>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon expense-bg">
            <TrendingDown size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Total Expenses</span>
            <h2 className="stat-value text-danger">${summary?.totalExpenses?.toFixed(2)}</h2>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon balance-bg">
            <Wallet size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Current Balance</span>
            <h2 className="stat-value text-info">${summary?.balance?.toFixed(2)}</h2>
          </div>
        </div>
      </section>

      <div className="charts-grid mt-2 mb-6">
        <div className="glass-card chart-container">
          <h3>Income vs Expenses (Monthly)</h3>
          <div className="h-[300px] mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary?.barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#11131a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card chart-container">
          <h3>Expense by Category</h3>
          <div className="h-[300px] mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={summary?.categoryChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {summary?.categoryChartData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#11131a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <section className="recent-transactions mt-2 glass-card">
        <div className="section-header">
          <h3>Recent Transactions</h3>
          <button className="text-btn">
            View All <ArrowRight size={16} />
          </button>
        </div>
        <div className="transactions-list">
          {summary?.recentTransactions?.map((tx, idx) => (
            <div key={idx} className="transaction-item">
              <div className={`tx-icon ${tx.type}-dot`}>
                {tx.type === 'income' ? <Plus size={16} /> : <div className="dot"></div>}
              </div>
              <div className="tx-details">
                <span className="tx-title">{tx.description || tx.source || tx.category}</span>
                <span className="tx-date">{format(new Date(tx.date), 'MMM dd, yyyy')}</span>
              </div>
              <div className={`tx-amount ${tx.type === 'income' ? 'text-success' : 'text-danger'}`}>
                {tx.type === 'income' ? '+' : '-'}${tx.amount?.toFixed(2)}
              </div>
            </div>
          ))}
          {!summary?.recentTransactions?.length && (
            <p className="no-data">No transactions found.</p>
          )}
        </div>
      </section>

    </Layout>
  );
};

export default Dashboard;
