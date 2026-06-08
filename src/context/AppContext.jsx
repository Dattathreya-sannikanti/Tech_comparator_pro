import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Mock Authentication
  const [user, setUser] = useState({ name: 'Tech Enthusiast', role: 'Pro User' });

  // Selection Tray (Max 2 for Comparison Arena)
  const [selectedDevices, setSelectedDevices] = useState([]);

  // Comparison History
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('techCompHistory');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('techCompHistory', JSON.stringify(history));
  }, [history]);

  const toggleSelection = (device) => {
    setSelectedDevices((prev) => {
      const isSelected = prev.find(d => d.id === device.id);
      if (isSelected) {
        return prev.filter(d => d.id !== device.id);
      } else {
        if (prev.length >= 2) {
          // Replace the second one if already 2 selected
          return [prev[0], device];
        }
        return [...prev, device];
      }
    });
  };

  const clearSelection = () => setSelectedDevices([]);

  const addToHistory = (device1, device2) => {
    const entry = {
      id: Date.now(),
      date: new Date().toISOString(),
      devices: [device1.name, device2.name]
    };
    setHistory(prev => [entry, ...prev].slice(0, 10)); // Keep last 10
  };

  return (
    <AppContext.Provider value={{
      user,
      selectedDevices,
      toggleSelection,
      clearSelection,
      history,
      addToHistory
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
