import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { LayoutGrid, Swords, Library as LibraryIcon, Clock, Search, Bookmark, BarChart3, Wrench, Palette, User, LogOut } from 'lucide-react';
import './index.css';

// ---------------------------------------------------------------------------
// THE NAVBAR COMPONENT
// This component appears at the top of every page.
// It helps the user navigate between different sections of our app.
// ---------------------------------------------------------------------------
export default function Navbar() {
  // 'useLocation' is a hook from React Router that tells us what the current URL is.
  // We use this to highlight the "active" tab in the navbar.
  const location = useLocation();
  
  // We grab the 'history' array from our global Context.
  // We also grab 'theme' and 'changeTheme' to power our new theme switcher!
  // And we grab 'currentUser' and 'logoutUser' for authentications!
  const { history, theme, changeTheme, currentUser, logoutUser } = useUser();
  
  // --- SUB-COMPONENT: NavLink ---
  // Instead of writing the same messy HTML for every button in the navbar,
  // we create a tiny reusable "Component inside a Component".
  const NavLink = ({ to, icon: Icon, label }) => {
    // Check if the current URL matches where this link goes
    const isActive = location.pathname === to;
    
    return (
      <Link 
        to={to} 
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          isActive 
            ? 'bg-slate-800 text-emerald-400' // Styling if this is the active page
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50' // Styling for inactive pages
        }`}
      >
        {/* We dynamically render the icon passed in as a prop */}
        <Icon className="w-5 h-5" />
        <span className="hidden sm:inline">{label}</span>
      </Link>
    );
  };

  // ---------------------------------------------------------------------------
  // THE RENDERED UI (JSX)
  // ---------------------------------------------------------------------------
  return (
    <nav className="border-b border-white/10 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50 navbar-container">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* LOGO SECTION */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center text-slate-950 font-black">
            TC
          </div>
          <span className="text-xl font-bold text-slate-100 tracking-tight">TechComparator <span className="text-emerald-500">Pro</span></span>
        </div>
        
        {/* NAVIGATION LINKS SECTION */}
        <div className="flex items-center gap-2">
          {/* We use our custom NavLink component for each page */}
          <NavLink to="/" icon={LayoutGrid} label="Dashboard" />
          <NavLink to="/explore" icon={Search} label="Explore" />
          <NavLink to="/sandbox" icon={Wrench} label="Sandbox" />
          <NavLink to="/arena" icon={Swords} label="Arena" />
          <NavLink to="/analytics" icon={BarChart3} label="Analytics" />
          <NavLink to="/library" icon={LibraryIcon} label="Wiki" />
          
          {/* RECENT COMPARISONS DROPDOWN (Hover Effect) */}
          <div className="relative group ml-4 pl-4 border-l border-slate-800 hidden md:block">
            {/* The trigger icon (Clicking it takes you to the full Saved page) */}
            <Link to="/saved" className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors">
              <Clock className="w-5 h-5" />
            </Link>
            
            {/* The Dropdown Menu (Hidden by default, shown on hover using group-hover) */}
            <div className="absolute right-0 top-full mt-2 w-64 bg-slate-900 border border-slate-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none group-hover:pointer-events-auto">
              <div className="p-3 border-b border-slate-800 font-medium text-sm text-slate-300 flex justify-between items-center">
                <span>Recent Battles</span>
                <Link to="/saved" className="text-xs text-emerald-400 hover:underline">View All</Link>
              </div>
              
              <div className="max-h-60 overflow-y-auto p-2">
                {/* Loop through the history array. If empty, show a fallback message. */}
                {history.length > 0 ? history.slice(0, 5).map((item, i) => (
                  <div key={i} className="p-2 text-sm text-slate-400 bg-slate-900/50 rounded mb-1 border border-white/5">
                    <span className="text-slate-300 font-semibold">{item.phones[0]}</span> 
                    <span className="text-emerald-400 italic mx-1">vs</span> 
                    <span className="text-slate-300 font-semibold">{item.phones[1]}</span>
                  </div>
                )) : (
                  <div className="p-2 text-sm text-slate-500 text-center">No history yet</div>
                )}
              </div>
            </div>
            {/* End of Dropdown */}
          </div>

          {/* THEME SWITCHER DROPDOWN [NEW FEATURE] */}
          {/* TEXTBOOK TIP: We added 'pb-2' to the container to ensure the user's mouse never leaves the hover area when moving down to the menu! */}
          <div className="relative group ml-2 pb-2 mt-2">
            <button className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors px-2">
              <Palette className="w-5 h-5" />
            </button>
            {/* The Dropdown Menu */}
            {/* Removed mt-2 to prevent a gap. Used top-full to push it down below the button. */}
            <div className="absolute right-0 top-full w-48 bg-slate-900 border border-slate-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none group-hover:pointer-events-auto overflow-hidden">
              <div className="p-2 border-b border-slate-800 font-medium text-xs text-slate-400">Select Theme</div>
              <button 
                onClick={() => changeTheme('theme-emerald')} 
                className={`w-full text-left px-4 py-3 text-sm flex items-center gap-2 hover:bg-slate-800 transition-colors ${theme === 'theme-emerald' ? 'text-emerald-400 bg-slate-800/50' : 'text-slate-300'}`}
              >
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div> 
                Emerald Glass
              </button>
              <button 
                onClick={() => changeTheme('theme-cyberpunk')} 
                className={`w-full text-left px-4 py-3 text-sm flex items-center gap-2 hover:bg-slate-800 transition-colors ${theme === 'theme-cyberpunk' ? 'text-pink-400 bg-slate-800/50' : 'text-slate-300'}`}
              >
                <div className="w-3 h-3 rounded-full bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.8)]"></div> 
                Cyberpunk
              </button>
              <button 
                onClick={() => changeTheme('theme-obsidian')} 
                className={`w-full text-left px-4 py-3 text-sm flex items-center gap-2 hover:bg-slate-800 transition-colors ${theme === 'theme-obsidian' ? 'text-slate-100 bg-slate-800/50' : 'text-slate-300'}`}
              >
                <div className="w-3 h-3 rounded-full bg-slate-900 border border-slate-500"></div> 
                Obsidian Dark
              </button>
            </div>
          </div>

          {/* USER ACCOUNT DROPDOWN [NEW FEATURE] */}
          {/* TEXTBOOK TIP: We dynamically toggle between a sleek 'Sign In' button and a personalized */}
          {/* profile dropdown depending on whether 'currentUser' exists in our global context! */}
          <div className="relative group ml-4 pb-2 mt-2">
            {currentUser ? (
              <>
                <button className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors px-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-[10px] text-emerald-400 font-bold uppercase">
                    {currentUser.username[0]}
                  </div>
                  <span className="hidden lg:inline text-sm font-semibold max-w-[80px] truncate">{currentUser.username}</span>
                </button>
                {/* User Dropdown */}
                <div className="absolute right-0 top-full w-48 bg-slate-900 border border-slate-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none group-hover:pointer-events-auto overflow-hidden">
                  <div className="p-3 border-b border-slate-800">
                    <p className="text-xs text-slate-400">Signed in as</p>
                    <p className="text-sm font-bold text-slate-100 truncate">{currentUser.username}</p>
                    <p className="text-[10px] text-slate-500 truncate">{currentUser.email}</p>
                  </div>
                  <button 
                    onClick={logoutUser}
                    className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-slate-800 transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </>
            ) : (
              <Link 
                to="/login" 
                className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors px-3 py-1.5 rounded-lg border border-white/10 hover:border-emerald-500 bg-slate-900/50 text-sm font-semibold"
              >
                <User className="w-4 h-4" /> Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
