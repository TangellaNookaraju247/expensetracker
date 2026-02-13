import React, { createContext, useState } from 'react';
export const ExpenseContext = createContext(null);
export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  return (
    <ExpenseContext.Provider value={{ expenses, setExpenses }}>
      {children}
    </ExpenseContext.Provider>
  );
};
