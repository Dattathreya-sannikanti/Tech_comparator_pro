import React from 'react';
import { useUser } from '../../context/UserContext';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart3, Info } from 'lucide-react';

// ---------------------------------------------------------------------------
// THE ANALYTICS COMPONENT
// This page uses 'recharts' to draw a Scatter Plot, comparing Price vs Performance.
// ---------------------------------------------------------------------------
const Analytics = () => {
  // Get ALL phones (including our custom-built ones) from the global context!
  const { allMobiles } = useUser();

  // --- DATA PREPARATION ---
  // Recharts needs a simple array of objects. We map over our phones and extract just what we need.
  const chartData = allMobiles.map(phone => ({
    name: phone.name,
    brand: phone.brand,
    price: phone.price,
    // TEXTBOOK TIP: We use optional chaining (?.) and a fallback (|| 0) 
    // to prevent the app from crashing if a phone in the database is missing its 'scores' object!
    antutu: phone.scores?.antutu || 0,
    category: phone.category
  }));

  // --- CUSTOM TOOLTIP ---
  // When the user hovers over a dot, we want to show a nice little card with details.
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 border border-white/10 p-4 rounded-xl shadow-xl backdrop-blur-md">
          <p className="font-bold text-white mb-2">{data.name}</p>
          <p className="text-sm text-slate-300">Brand: <span className="text-emerald-400 font-semibold">{data.brand}</span></p>
          <p className="text-sm text-slate-300">Price: <span className="text-emerald-400 font-semibold">₹{data.price.toLocaleString()}</span></p>
          <p className="text-sm text-slate-300">Antutu: <span className="text-emerald-400 font-semibold">{data.antutu.toLocaleString()}</span></p>
        </div>
      );
    }
    return null;
  };

  // ---------------------------------------------------------------------------
  // RENDER UI
  // ---------------------------------------------------------------------------
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      {/* HEADER SECTION */}
      <div className="mb-8 border-b border-white/10 pb-6">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <BarChart3 className="w-10 h-10 text-emerald-400" />
          Value-for-Money Analytics
        </h1>
        <p className="text-slate-400 text-lg">
          Discover which phones give you the most performance per rupee. 
          <br/>Top-Left = Insane Value. Bottom-Right = Overpriced.
        </p>
      </div>

      <div className="bg-slate-900/40 border border-white/10 p-6 rounded-3xl backdrop-blur-md relative">
        <div className="absolute top-6 right-6 flex items-center gap-2 text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-full border border-white/5">
          <Info className="w-4 h-4 text-emerald-400" /> Hover over a dot to see details
        </div>
        
        <h2 className="text-xl font-semibold text-white mb-8 border-b border-white/5 pb-4">
          Price vs. AnTuTu Score
        </h2>

        {/* RECHARTS SCATTER PLOT */}
        <div className="w-full h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 40 }}>
              {/* The Grid lines */}
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              
              {/* X-Axis (Price) */}
              <XAxis 
                type="number" 
                dataKey="price" 
                name="Price (₹)" 
                stroke="#94a3b8" 
                tickFormatter={(value) => `₹${(value/1000).toFixed(0)}k`}
                domain={['auto', 'auto']}
              />
              
              {/* Y-Axis (Performance) */}
              <YAxis 
                type="number" 
                dataKey="antutu" 
                name="AnTuTu Score" 
                stroke="#94a3b8"
                tickFormatter={(value) => `${(value/100000).toFixed(1)}M`}
                domain={['auto', 'auto']}
              />
              
              {/* The Hover Popup */}
              <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
              
              {/* The Dots */}
              <Scatter name="Phones" data={chartData} fill="#10b981">
                {
                  chartData.map((entry, index) => {
                    // Give custom phones a special purple color so they stand out!
                    const color = entry.brand === "Custom Built" ? "#d946ef" : "#10b981";
                    return <Cell key={`cell-${index}`} fill={color} />
                  })
                }
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Analytics;
