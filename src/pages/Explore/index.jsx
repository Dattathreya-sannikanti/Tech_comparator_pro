import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowRight, Info, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

// We removed the static import. We now get all phones (including custom Sandbox ones) from Context!

// ---------------------------------------------------------------------------
// THE EXPLORE PAGE COMPONENT
// This page allows users to filter through all available phones.
// ---------------------------------------------------------------------------
const Explore = () => {
  const navigate = useNavigate(); // Used to redirect the user to other pages (like the Arena)
  const { addToTray, compareTray, allMobiles } = useUser(); // Access our global Context to get phones and add to tray

  // --- STATE: Filters ---
  // We store all our active filters in one 'state' object.
  // When any of these values change, React will automatically re-render the component.
  const [filters, setFilters] = useState({
    searchQuery: '',
    brand: 'All',
    category: 'All',
    maxPrice: 200000,
  });

  // --- DERIVED STATE: The Filtered List ---
  // 'useMemo' is a React hook that remembers (caches) the result of a calculation.
  // It only re-calculates when 'filters' or 'mobilesData' changes.
  // This is great for performance, so we don't loop through 100+ phones on every tiny render!
  const filteredPhones = useMemo(() => {
    return allMobiles.filter((phone) => {
      // 1. Search Query Filter (Checks if the phone name includes what we typed)
      const matchesSearch = phone.name.toLowerCase().includes(filters.searchQuery.toLowerCase());
      
      // 2. Brand Filter
      const matchesBrand = filters.brand === 'All' || phone.brand === filters.brand;
      
      // 3. Category Filter (e.g., Flagship, Premium, Budget)
      const matchesCategory = filters.category === 'All' || phone.category === filters.category;
      
      // 4. Budget Filter
      const matchesPrice = phone.price <= filters.maxPrice;

      // Only keep the phone if it passes ALL our active filters (&& means AND)
      return matchesSearch && matchesBrand && matchesCategory && matchesPrice;
    });
  }, [filters, allMobiles]);

  // We use Set to extract unique brands and categories automatically from our data.
  const uniqueBrands = ['All', ...new Set(allMobiles.map(p => p.brand))];
  const uniqueCategories = ['All', ...new Set(allMobiles.map(p => p.category))];

  // --- HANDLER FUNCTIONS ---
  // This function updates one specific part of our filter state without destroying the rest.
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev, // Keep all existing filters
      [key]: value // Update the specific one that changed
    }));
  };

  const handleAddToCompare = (phone) => {
    addToTray(phone);
  };

  // ---------------------------------------------------------------------------
  // THE RENDERED UI (JSX)
  // ---------------------------------------------------------------------------
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      {/* HEADER SECTION */}
      <div className="mb-8 border-b border-white/10 pb-6">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Search className="w-10 h-10 text-emerald-400" />
          Phone Finder Wizard
        </h1>
        <p className="text-slate-400 text-lg">
          Filter through our comprehensive database to find exactly what you need.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* --- LEFT SIDEBAR: FILTERS --- */}
        {/* Using glassmorphism styling: bg-white/5, backdrop-blur, border-white/10 */}
        <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-3xl p-6 h-fit sticky top-24 backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-emerald-400" />
            Filters
          </h2>

          {/* Search Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-400 mb-2">Search Name</label>
            <input 
              type="text" 
              placeholder="e.g. OnePlus 15..."
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
            />
          </div>

          {/* Budget Slider */}
          <div className="mb-6">
            <div className="flex justify-between text-sm font-medium text-slate-400 mb-2">
              <label>Max Budget</label>
              <span className="text-emerald-400">₹{filters.maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <input 
              type="range" 
              min="5000" 
              max="200000" 
              step="1000"
              className="w-full accent-emerald-500"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', Number(e.target.value))}
            />
          </div>

          {/* Brand Dropdown */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-400 mb-2">Brand</label>
            <select 
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              value={filters.brand}
              onChange={(e) => handleFilterChange('brand', e.target.value)}
            >
              {uniqueBrands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>

          {/* Category Dropdown */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-400 mb-2">Category (Tier)</label>
            <select 
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              {uniqueCategories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 mt-8 flex items-start gap-3">
             <Info className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
             <p className="text-xs text-emerald-200 leading-relaxed">
               Showing {filteredPhones.length} {filteredPhones.length === 1 ? 'result' : 'results'} based on your criteria.
             </p>
          </div>
        </div>

        {/* --- RIGHT SIDE: RESULTS GRID --- */}
        <div className="lg:col-span-3">
          
          {/* If no phones match, show a friendly empty state */}
          {filteredPhones.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 bg-white/5 border border-white/10 rounded-3xl">
              <Search className="w-16 h-16 text-slate-500 mb-4" />
              <h3 className="text-xl font-semibold text-white">No phones found!</h3>
              <p className="text-slate-400 mt-2">Try increasing your budget or changing the brand.</p>
            </div>
          )}

          {/* The Grid of Phones */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* We map (loop) over our filtered array to create a Card for each phone */}
            {filteredPhones.map((phone) => {
              // Check if this specific phone is currently inside our Compare Tray
              const isSelected = compareTray.some(p => p.id === phone.id);
              
              return (
                <div key={phone.id} className="group bg-slate-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 flex flex-col">
                  
                  {/* Phone Image Container */}
                  <div className="h-48 overflow-hidden bg-slate-800 relative">
                    <img 
                      src={phone.image} 
                      alt={phone.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Category Badge (Top Right) */}
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-emerald-300 border border-white/10">
                      {phone.category}
                    </div>
                  </div>

                  {/* Phone Details */}
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-white leading-tight mb-1">{phone.name}</h3>
                    <p className="text-emerald-400 font-semibold mb-4">₹{phone.price.toLocaleString('en-IN')}</p>
                    
                    {/* Tiny Spec List */}
                    <ul className="space-y-2 mb-6 flex-grow">
                      <li className="text-xs text-slate-400 flex justify-between border-b border-white/5 pb-1">
                        <span>CPU</span>
                        <span className="text-slate-200 font-medium max-w-[100px] truncate" title={phone.specs.cpu_tier}>{phone.specs.cpu_tier}</span>
                      </li>
                      <li className="text-xs text-slate-400 flex justify-between border-b border-white/5 pb-1">
                        <span>RAM</span>
                        <span className="text-slate-200 font-medium">{phone.specs.ram_gb} GB</span>
                      </li>
                      <li className="text-xs text-slate-400 flex justify-between border-b border-white/5 pb-1">
                        <span>Battery</span>
                        <span className="text-slate-200 font-medium">{phone.specs.battery_mah} mAh</span>
                      </li>
                    </ul>

                    {/* Action Button */}
                    <button 
                      onClick={() => handleAddToCompare(phone)}
                      disabled={isSelected || (!isSelected && compareTray.length >= 2)}
                      className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                        isSelected 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' // State 1: Already selected
                          : compareTray.length >= 2 
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed' // State 2: Tray is full
                            : 'bg-white/10 text-white hover:bg-emerald-500 hover:text-white' // State 3: Normal, clickable
                      }`}
                    >
                      {isSelected ? (
                        'In Tray'
                      ) : (
                        <>
                          <Plus className="w-4 h-4" /> Compare
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>

    </div>
  );
};

export default Explore;
