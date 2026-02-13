import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowUpCircle,
  ArrowDownCircle,
  History,
  LogOut,
  User,
  Wallet,
  Tag
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();

  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <ArrowUpCircle size={20} />, label: 'Income', path: '/income' },
    { icon: <ArrowDownCircle size={20} />, label: 'Expenses', path: '/transactions' },
    { icon: <Tag size={20} />, label: 'Categories', path: '/categories' },
    { icon: <History size={20} />, label: 'History', path: '/transactions' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <aside className="sidebar glass-card">
      <div className="sidebar-logo">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Wallet className="text-white" size={24} />
        </div>
        <span className="font-bold text-xl tracking-tight gradient-text">FinDash</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="nav-item" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </div>
      </div>

    </aside>
  );
};

export default Sidebar;
