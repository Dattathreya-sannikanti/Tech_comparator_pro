import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import defaultMobilesData from '../data/mobiles.json';

// ---------------------------------------------------------------------------
// THE GLOBAL USER CONTEXT
// This acts as the centralized brain for user authentication, custom phone arrays,
// search history, compare trays, and global UI themes.
// ---------------------------------------------------------------------------
const UserContext = createContext();

export const UserProvider = ({ children }) => {
  
  // --- STATE 1: Dynamic User Accounts [NEW FEATURE] ---
  // Stores registered user profiles locally.
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('tc_users');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // --- STATE 2: Logged-in User Session [NEW FEATURE] ---
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('tc_currentUser');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // --- STATE 3: Compare Tray (Shared across the app) ---
  const [compareTray, setCompareTray] = useState([]);

  // --- STATE 4: History (Search/Battle logs - Bound uniquely to accounts!) ---
  const [history, setHistory] = useState([]);

  // --- STATE 5: Custom Phones (Sandbox builds - Bound uniquely to accounts!) ---
  const [customPhones, setCustomPhones] = useState([]);

  // --- STATE 6: Global Theme (Emerald, Cyberpunk, Obsidian) ---
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('tc_theme') || 'theme-emerald';
  });

  // --- DERIVED STATE: All Mobiles (Static + Custom) ---
  // Returns standard phone database merged with either guest or account-specific sandbox builds!
  const allMobiles = useMemo(() => {
    return [...defaultMobilesData, ...customPhones];
  }, [customPhones]);

  // --- EFFECT: Sync Users List ---
  useEffect(() => {
    localStorage.setItem('tc_users', JSON.stringify(users));
  }, [users]);

  // --- EFFECT: Load & Sync Data Vaults based on logged in user ---
  // TEXTBOOK TIP: This effect runs whenever 'currentUser' logs in or out.
  // It dynamically updates the 'history' and 'customPhones' state using account-specific keys!
  useEffect(() => {
    const userPrefix = currentUser ? `user_${currentUser.email}` : 'guest';
    
    // 1. Load History
    try {
      const savedHistory = localStorage.getItem(`tc_history_${userPrefix}`);
      setHistory(savedHistory ? JSON.parse(savedHistory) : []);
    } catch {
      setHistory([]);
    }

    // 2. Load Custom Sandbox Phones
    try {
      const savedCustom = localStorage.getItem(`tc_customPhones_${userPrefix}`);
      setCustomPhones(savedCustom ? JSON.parse(savedCustom) : []);
    } catch {
      setCustomPhones([]);
    }

    // Clear compare tray on authentication state shifts
    setCompareTray([]);
  }, [currentUser]);

  // --- EFFECT: Save History & Custom Phones when state changes ---
  useEffect(() => {
    const userPrefix = currentUser ? `user_${currentUser.email}` : 'guest';
    localStorage.setItem(`tc_history_${userPrefix}`, JSON.stringify(history));
  }, [history, currentUser]);

  useEffect(() => {
    const userPrefix = currentUser ? `user_${currentUser.email}` : 'guest';
    localStorage.setItem(`tc_customPhones_${userPrefix}`, JSON.stringify(customPhones));
  }, [customPhones, currentUser]);

  // --- EFFECT: Save and Apply Theme Class ---
  useEffect(() => {
    localStorage.setItem('tc_theme', theme);
    document.body.className = theme;
  }, [theme]);

  // ---------------------------------------------------------------------------
  // AUTHENTICATION INTERACTIONS
  // ---------------------------------------------------------------------------
  
  // Register a new user
  const registerUser = useCallback((username, email, password) => {
    const exists = users.find(u => u.email === email);
    if (exists) {
      alert("An account with this email already exists!");
      return false;
    }
    const newUser = { username, email, password };
    setUsers(prev => [...prev, newUser]);
    
    // TEXTBOOK TIP: We automatically log the user in right here inside the Context!
    // This prevents "Stale State" bugs where loginUser can't find the user because
    // the 'users' array hasn't finished updating yet.
    setCurrentUser(newUser);
    localStorage.setItem('tc_currentUser', JSON.stringify(newUser));
    
    return true;
  }, [users]);

  // Log in existing user
  const loginUser = useCallback((email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      alert("Invalid email or password!");
      return false;
    }
    setCurrentUser(user);
    localStorage.setItem('tc_currentUser', JSON.stringify(user));
    return true;
  }, [users]);

  // Log out current user
  const logoutUser = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('tc_currentUser');
  }, []);

  // ---------------------------------------------------------------------------
  // SHARING TRIGGERS
  // ---------------------------------------------------------------------------
  const addToTray = useCallback((phone) => {
    setCompareTray(prev => {
      if (prev.find((p) => p.id === phone.id)) return prev;
      if (prev.length >= 2) {
        return [prev[1], phone];
      } else {
        return [...prev, phone];
      }
    });
  }, []);

  const removeFromTray = useCallback((phoneId) => {
    setCompareTray(prev => prev.filter((p) => p.id !== phoneId));
  }, []);

  const clearTray = useCallback(() => {
    setCompareTray([]);
  }, []);

  const saveComparisonToHistory = useCallback(() => {
    if (compareTray.length === 2) {
      setHistory(prevHistory => {
        const comparison = {
          date: new Date().toISOString(),
          phones: [compareTray[0].name, compareTray[1].name]
        };
        // Don't save duplicates in a row
        if (prevHistory.length > 0 &&
            prevHistory[0].phones[0] === comparison.phones[0] &&
            prevHistory[0].phones[1] === comparison.phones[1]) {
          return prevHistory;
        }
        return [comparison, ...prevHistory].slice(0, 10);
      });
    }
  }, [compareTray]);

  const deleteHistoryItem = useCallback((indexToRemove) => {
    setHistory(prevHistory => prevHistory.filter((_, index) => index !== indexToRemove));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    const userPrefix = currentUser ? `user_${currentUser.email}` : 'guest';
    localStorage.removeItem(`tc_history_${userPrefix}`);
  }, [currentUser]);

  const addCustomPhone = useCallback((newPhone) => {
    setCustomPhones(prev => [...prev, newPhone]);
  }, []);

  const changeTheme = useCallback((newThemeClass) => {
    setTheme(newThemeClass);
  }, []);

  return (
    <UserContext.Provider value={{
      users,
      currentUser,
      compareTray,
      history,
      theme,
      customPhones,
      allMobiles,
      registerUser,
      loginUser,
      logoutUser,
      addToTray,
      removeFromTray,
      clearTray,
      saveComparisonToHistory,
      deleteHistoryItem,
      clearHistory,
      addCustomPhone,
      changeTheme
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
