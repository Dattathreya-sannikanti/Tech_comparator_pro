import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Swords, Library, Smartphone } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Layout = () => {
  const { selectedDevices, user } = useAppContext();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Arena', path: '/arena', icon: <Swords size={20} /> },
    { name: 'Hardware Wiki', path: '/library', icon: <Library size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-surface flex flex-col justify-between">
        <div>
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Smartphone className="text-blue-500" />
              TechComp <span className="text-blue-500">Pro</span>
            </h1>
          </div>
          
          <nav className="px-4 space-y-2 mt-4">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                    isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`
                }
              >
                {item.icon}
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Selection Tray Widget */}
        <div className="p-4 border-t border-border">
          <div className="bg-slate-900 rounded-lg p-4 border border-border">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Selection Tray ({selectedDevices.length}/2)
            </h3>
            <div className="space-y-2 mb-4">
              {selectedDevices.length === 0 ? (
                <p className="text-sm text-slate-500 italic">No devices selected</p>
              ) : (
                selectedDevices.map(d => (
                  <div key={d.id} className="text-sm truncate flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.brandColor || '#fff' }}></div>
                    {d.name}
                  </div>
                ))
              )}
            </div>
            <button 
              onClick={() => navigate('/arena')}
              disabled={selectedDevices.length < 2}
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Enter Arena
            </button>
          </div>
          
          <div className="mt-4 flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="text-xs text-slate-400">{user.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
