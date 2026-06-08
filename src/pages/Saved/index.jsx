import React from 'react';
import { Bookmark, Clock, Trash2, ArrowRight, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import mobilesData from '../../data/mobiles.json';

// ---------------------------------------------------------------------------
// THE SAVED / HISTORY PAGE COMPONENT
// This page shows a user all their previously saved phone comparisons.
// It relies entirely on 'localStorage' via our UserContext, meaning no backend is needed!
// ---------------------------------------------------------------------------
const Saved = () => {
  const navigate = useNavigate(); // Hook to change pages programmatically
  
  // We extract the variables and functions we need from our global Context
  const { history, deleteHistoryItem, clearHistory, clearTray, addToTray } = useUser();

  // --- HELPER FUNCTION: Formatting Dates ---
  // When we save a comparison, we save the date as an ugly ISO string (e.g. "2024-05-18T12:00:00Z").
  // This function makes it look pretty (e.g., "May 18, 2024").
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  // --- ACTION: Re-Compare ---
  // If the user wants to see an old comparison again, we need to load those phones back into the tray.
  const handleReCompare = (phoneName1, phoneName2) => {
    // 1. Find the actual phone objects in our fake database using their names
    const phone1 = mobilesData.find(p => p.name === phoneName1);
    const phone2 = mobilesData.find(p => p.name === phoneName2);

    if (phone1 && phone2) {
      // 2. Empty whatever is currently in the tray
      clearTray();
      // 3. Add both phones from the saved history into the tray
      addToTray(phone1);
      addToTray(phone2);
      // 4. Instantly teleport the user to the Arena page to see the battle!
      navigate('/arena');
    } else {
      alert("Oops! One of these phones was removed from our database.");
    }
  };

  // ---------------------------------------------------------------------------
  // THE RENDERED UI (JSX)
  // ---------------------------------------------------------------------------
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-white/10 pb-6 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Bookmark className="w-10 h-10 text-emerald-400" />
            Saved Comparisons
          </h1>
          <p className="text-slate-400 text-lg">
            Your recently saved battles and analysis history.
          </p>
        </div>
        
        {/* Only show the "Clear All" button if there is actually history to clear */}
        {history.length > 0 && (
          <button 
            onClick={clearHistory}
            className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500 hover:text-white transition-all flex items-center gap-2 text-sm font-medium"
          >
            <Trash2 className="w-4 h-4" /> Clear All History
          </button>
        )}
      </div>

      {/* --- CONDITIONAL RENDERING --- */}
      {/* If the history array is empty (length is 0), show a friendly empty state. */}
      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl">
          <Clock className="w-20 h-20 text-slate-600 mb-6" />
          <h2 className="text-2xl font-bold text-white mb-2">No History Yet</h2>
          <p className="text-slate-400 mb-6 text-center max-w-md">
            You haven't saved any comparisons. Go to the Explore page, add some phones to your tray, and battle them in the Arena!
          </p>
          <button 
            onClick={() => navigate('/explore')}
            className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/25 flex items-center gap-2"
          >
            Find Phones <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      ) : (
        /* If there IS history, map over the array and render a card for each saved comparison. */
        <div className="grid grid-cols-1 gap-4">
          {history.map((item, index) => (
            // A Glassmorphism Card for each history item
            <div 
              key={index} // React needs a unique key when looping. (Index is okay here because we don't re-order the list).
              className="bg-slate-900/40 border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 hover:border-emerald-500/30 transition-all group"
            >
              
              {/* Left Side: The Phones being compared */}
              <div className="flex-grow w-full">
                <div className="flex items-center gap-4 mb-2">
                  <span className="flex items-center gap-2 text-lg font-bold text-white bg-white/5 px-4 py-2 rounded-xl border border-white/10 w-full md:w-auto">
                    <Smartphone className="w-5 h-5 text-slate-400" />
                    {item.phones[0]}
                  </span>
                  
                  <span className="text-emerald-400 font-black italic text-xl">VS</span>
                  
                  <span className="flex items-center gap-2 text-lg font-bold text-white bg-white/5 px-4 py-2 rounded-xl border border-white/10 w-full md:w-auto">
                    <Smartphone className="w-5 h-5 text-slate-400" />
                    {item.phones[1]}
                  </span>
                </div>
                
                {/* The Date the comparison was saved */}
                <p className="text-slate-400 text-sm flex items-center gap-2 mt-3 pl-1">
                  <Clock className="w-4 h-4" /> Saved on {formatDate(item.date)}
                </p>
              </div>

              {/* Right Side: Action Buttons */}
              <div className="flex items-center gap-3 w-full md:w-auto">
                <button 
                  onClick={() => handleReCompare(item.phones[0], item.phones[1])}
                  className="flex-1 md:flex-none px-6 py-3 bg-white/10 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-all border border-white/5 flex items-center justify-center gap-2"
                >
                  Re-Compare <ArrowRight className="w-4 h-4" />
                </button>
                
                <button 
                  onClick={() => deleteHistoryItem(index)}
                  className="p-3 bg-red-500/10 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                  title="Delete this record"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Saved;
