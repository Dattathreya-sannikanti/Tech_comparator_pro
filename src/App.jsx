import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Arena from './pages/Arena';
import Library from './pages/Library';
import Explore from './pages/Explore';
import Saved from './pages/Saved';
import Sandbox from './pages/Sandbox';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import Chatbot from './components/Chatbot';

// ---------------------------------------------------------------------------
// TEXTBOOK TIP: PROTECTED ROUTE WRAPPER
// This is a "Guard Component". It wraps around secure pages. If a user tries
// to access a page but isn't logged in, it intercepts them and forces a redirect
// to the login page! This ensures the app is 100% "locked" for guests.
// ---------------------------------------------------------------------------
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useUser();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// ---------------------------------------------------------------------------
// THE APP CONTENT
// We extract the routing into this component so we can use the 'useUser' hook!
// ---------------------------------------------------------------------------
const AppContent = () => {
  const { currentUser } = useUser();

  return (
    <BrowserRouter>
      {/* Main Wrapper Div for global styling (Dark slate background, custom text selection color) */}
      <div className="min-h-screen text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-200">
        
        {/* TEXTBOOK TIP: We only render the Navbar and Chatbot if the user is authenticated! */}
        {/* This makes the /login page look like a true, clean landing page vault. */}
        {currentUser && <Navbar />}
        {currentUser && <Chatbot />}

        <main className={currentUser ? "pb-12" : ""}>
          
          {/* Routes: This is the "Switchboard". It looks at the URL and decides which Page to show. */}
          <Routes>
            {/* PUBLIC ROUTE */}
            <Route path="/login" element={<Login />} />
            
            {/* SECURE PROTECTED ROUTES */}
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/arena" element={<ProtectedRoute><Arena /></ProtectedRoute>} />
            <Route path="/library" element={<ProtectedRoute><Library /></ProtectedRoute>} />
            <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
            <Route path="/sandbox" element={<ProtectedRoute><Sandbox /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/saved" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
            
            {/* Fallback Catch-All Route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
      </div>
    </BrowserRouter>
  );
};

// ---------------------------------------------------------------------------
// THE ROOT APP COMPONENT
// ---------------------------------------------------------------------------
function App() {
  return (
    // UserProvider: Wraps the app so ANY component can access our global state!
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;
