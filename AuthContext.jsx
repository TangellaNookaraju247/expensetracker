import React, { createContext, useState, useEffect } from 'react';
export const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  useEffect(() => {
    const t = localStorage.getItem('token');
    if (t) setToken(t);
  }, []);
  const login = (t) => {
    setToken(t);
    localStorage.setItem('token', t);
  };
  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };
  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
