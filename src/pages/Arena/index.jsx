import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { getDepartmentWinner, getBrandColor, getBrandBorderColor } from '../../utils/scoring';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowLeft, Trophy, AlertTriangle, Smartphone } from 'lucide-react';
import './index.css';

export default function Arena() {
  const { compareTray, saveComparisonToHistory, clearTray } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (compareTray.length === 2) {
      saveComparisonToHistory();
    }
  }, [compareTray, saveComparisonToHistory]);

  if (compareTray.length < 2) {
    return (
      <div className="p-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[60vh] arena-container">
        <AlertTriangle className="w-16 h-16 text-slate-600 mb-4" />
        <h2 className="text-2xl font-bold text-slate-100 mb-2">Not Enough Contenders</h2>
        <p className="text-slate-400 mb-6">You need exactly 2 devices to enter the Arena.</p>
        <button 
          onClick={() => navigate('/')}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-6 py-2 rounded-lg transition-colors font-medium"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const [phoneA, phoneB] = compareTray;
  const winners = getDepartmentWinner(phoneA, phoneB);

  // Normalize data for Radar Chart (0 to 100)
  const chartData = [
    {
      subject: 'Antutu',
      A: Math.min((phoneA.scores.antutu / 3000000) * 100, 100),
      B: Math.min((phoneB.scores.antutu / 3000000) * 100, 100),
      fullMark: 100,
    },
    {
      subject: 'Geekbench',
      A: Math.min((phoneA.scores.geekbench_multi / 10000) * 100, 100),
      B: Math.min((phoneB.scores.geekbench_multi / 10000) * 100, 100),
      fullMark: 100,
    },
    {
      subject: 'DxOMark',
      A: Math.min((phoneA.scores.dxomark / 160) * 100, 100),
      B: Math.min((phoneB.scores.dxomark / 160) * 100, 100),
      fullMark: 100,
    },
    {
      subject: 'Battery',
      A: Math.min((phoneA.specs.battery_mah / 6000) * 100, 100),
      B: Math.min((phoneB.specs.battery_mah / 6000) * 100, 100),
      fullMark: 100,
    },
    {
      subject: 'AI (NPU)',
      A: Math.min((phoneA.specs.npu_tops / 80) * 100, 100),
      B: Math.min((phoneB.specs.npu_tops / 80) * 100, 100),
      fullMark: 100,
    },
  ];

  const pointsA = [
    winners.cpu === phoneA.id ? 1 : 0,
    winners.npu === phoneA.id ? 1 : 0,
    winners.camera === phoneA.id ? 1 : 0,
    winners.battery === phoneA.id ? 1 : 0,
    winners.display === phoneA.id ? 1 : 0,
    phoneA.specs.camera_mp > phoneB.specs.camera_mp ? 1 : 0,
    phoneA.specs.charging_w > phoneB.specs.charging_w ? 1 : 0,
    phoneA.scores.antutu > phoneB.scores.antutu ? 1 : 0
  ].reduce((a, b) => a + b, 0);

  const pointsB = [
    winners.cpu === phoneB.id ? 1 : 0,
    winners.npu === phoneB.id ? 1 : 0,
    winners.camera === phoneB.id ? 1 : 0,
    winners.battery === phoneB.id ? 1 : 0,
    winners.display === phoneB.id ? 1 : 0,
    phoneB.specs.camera_mp > phoneA.specs.camera_mp ? 1 : 0,
    phoneB.specs.charging_w > phoneA.specs.charging_w ? 1 : 0,
    phoneB.scores.antutu > phoneA.scores.antutu ? 1 : 0
  ].reduce((a, b) => a + b, 0);

  let verdict = "It's a Tie!";
  let winnerPhone = null;
  if (pointsA > pointsB) {
    verdict = `${phoneA.name} is the Overall Winner`;
    winnerPhone = phoneA;
  } else if (pointsB > pointsA) {
    verdict = `${phoneB.name} is the Overall Winner`;
    winnerPhone = phoneB;
  }

  // ---------------------------------------------------------------------------
  // SMART AI-STYLE ANALYST LOGIC
  // This analyzes the specs using pure JavaScript logic to generate human-readable text!
  // ---------------------------------------------------------------------------
  const generateAIReport = (pA, pB) => {
    const report = [];
    
    // Performance Check (10% difference threshold)
    if (pA.scores.antutu > pB.scores.antutu * 1.1) {
      report.push(`🎮 For Gaming & Heavy Tasks: ${pA.name} is the clear choice with a significantly higher AnTuTu score.`);
    } else if (pB.scores.antutu > pA.scores.antutu * 1.1) {
      report.push(`🎮 For Gaming & Heavy Tasks: ${pB.name} is the clear choice with a significantly higher AnTuTu score.`);
    } else {
      report.push(`⚖️ For Gaming: Both devices offer very similar raw CPU performance.`);
    }

    // Battery Check
    if (pA.specs.battery_mah > pB.specs.battery_mah + 400) {
      report.push(`🔋 For Battery Life: ${pA.name} will last noticeably longer with its massive ${pA.specs.battery_mah}mAh capacity.`);
    } else if (pB.specs.battery_mah > pA.specs.battery_mah + 400) {
      report.push(`🔋 For Battery Life: ${pB.name} will last noticeably longer with its massive ${pB.specs.battery_mah}mAh capacity.`);
    }

    // Camera Check
    if (pA.scores.dxomark > pB.scores.dxomark + 5) {
      report.push(`📸 For Photography: ${pA.name} has a superior camera system (DxOMark: ${pA.scores.dxomark}).`);
    } else if (pB.scores.dxomark > pA.scores.dxomark + 5) {
      report.push(`📸 For Photography: ${pB.name} has a superior camera system (DxOMark: ${pB.scores.dxomark}).`);
    }

    // Value Check (Performance per Rupee)
    const valA = pA.scores.antutu / pA.price;
    const valB = pB.scores.antutu / pB.price;
    if (valA > valB * 1.15) {
      report.push(`💰 Value for Money: ${pA.name} provides significantly better performance per rupee spent.`);
    } else if (valB > valA * 1.15) {
      report.push(`💰 Value for Money: ${pB.name} provides significantly better performance per rupee spent.`);
    }

    return report;
  };

  const aiReport = generateAIReport(phoneA, phoneB);

  const SpecRow = ({ label, propA, propB, winnerId, idA, idB, format = String }) => {
    const isWinnerA = winnerId === idA;
    const isWinnerB = winnerId === idB;

    return (
      <div className="grid grid-cols-3 py-4 border-b border-slate-800 items-center">
        <div className={`text-center font-semibold ${isWinnerA ? 'text-emerald-500 bg-emerald-950/20 py-1 rounded' : 'text-slate-300'}`}>
          {format(propA)}
          {isWinnerA && <Trophy className="inline w-3 h-3 ml-1 mb-1 text-emerald-500" />}
        </div>
        <div className="text-center text-sm font-medium text-slate-500 uppercase tracking-wider">{label}</div>
        <div className={`text-center font-semibold ${isWinnerB ? 'text-emerald-500 bg-emerald-950/20 py-1 rounded' : 'text-slate-300'}`}>
          {format(propB)}
          {isWinnerB && <Trophy className="inline w-3 h-3 ml-1 mb-1 text-emerald-500" />}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 max-w-7xl mx-auto arena-container">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-slate-100 uppercase tracking-widest text-center flex-1">The Arena</h1>
        <button 
          onClick={() => { clearTray(); navigate('/'); }}
          className="text-sm text-red-400 hover:text-red-300 transition-colors px-4 py-2 border border-red-900/30 rounded bg-red-950/10"
        >
          Clear Arena
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Phone A Header */}
        <div className={`bento-box bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-t-4 flex flex-col items-center text-center ${getBrandBorderColor(phoneA.brand)}`}>
          <div className={`text-xs font-bold px-3 py-1 rounded-full bg-slate-900 mb-4 ${getBrandColor(phoneA.brand)}`}>
            {phoneA.brand}
          </div>
          
          <div className="arena-image-wrapper mb-6 flex justify-center">
            <div className="arena-image-placeholder relative group">
              <img 
                src={phoneA.image || ''} 
                alt={phoneA.name} 
                className="arena-image object-contain"
              />
              {!phoneA.image && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-600/50">
                  <Smartphone className="w-16 h-16" />
                </div>
              )}
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-100 mb-2">{phoneA.name}</h2>
          <p className="text-slate-400 font-medium mb-4">₹{phoneA.price.toLocaleString()}</p>
          <div className="mt-auto pt-4 w-full border-t border-slate-800">
            <p className="text-sm text-slate-500">Total Antutu</p>
            <p className="text-xl font-bold text-slate-300">{phoneA.scores.antutu.toLocaleString()}</p>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bento-box bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col items-center justify-center min-h-[300px] lg:min-h-0 bg-slate-950 border-slate-800 shadow-inner">
          <h3 className="text-slate-500 text-sm font-semibold mb-2 uppercase tracking-widest">Performance Matrix</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#e2e8f0' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Radar name={phoneA.name} dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              <Radar name={phoneB.name} dataKey="B" stroke="#f97316" fill="#f97316" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Phone B Header */}
        <div className={`bento-box bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-t-4 flex flex-col items-center text-center ${getBrandBorderColor(phoneB.brand)}`}>
          <div className={`text-xs font-bold px-3 py-1 rounded-full bg-slate-900 mb-4 ${getBrandColor(phoneB.brand)}`}>
            {phoneB.brand}
          </div>
          
          <div className="arena-image-wrapper mb-6 flex justify-center">
            <div className="arena-image-placeholder relative group">
              <img 
                src={phoneB.image || ''} 
                alt={phoneB.name} 
                className="arena-image object-contain"
              />
              {!phoneB.image && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-600/50">
                  <Smartphone className="w-16 h-16" />
                </div>
              )}
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-100 mb-2">{phoneB.name}</h2>
          <p className="text-slate-400 font-medium mb-4">₹{phoneB.price.toLocaleString()}</p>
          <div className="mt-auto pt-4 w-full border-t border-slate-800">
            <p className="text-sm text-slate-500">Total Antutu</p>
            <p className="text-xl font-bold text-slate-300">{phoneB.scores.antutu.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Head to Head Specs */}
      <div className="bento-box bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative p-0 overflow-hidden">
        <div className="bg-slate-800/50 p-4 border-b border-slate-800">
          <h3 className="text-lg font-bold text-slate-200 text-center uppercase tracking-widest">Head to Head Comparison</h3>
        </div>
        <div className="px-6 py-2">
          <SpecRow 
            label="Processor" 
            propA={phoneA.specs.cpu_tier} 
            propB={phoneB.specs.cpu_tier} 
            winnerId={winners.cpu} idA={phoneA.id} idB={phoneB.id} 
          />
          <SpecRow 
            label="Display" 
            propA={phoneA.specs.display_type || 'Standard Display'} 
            propB={phoneB.specs.display_type || 'Standard Display'} 
            winnerId={winners.display} idA={phoneA.id} idB={phoneB.id} 
          />
          <SpecRow 
            label="Geekbench Multi" 
            propA={phoneA.scores.geekbench_multi} 
            propB={phoneB.scores.geekbench_multi} 
            winnerId={winners.cpu} idA={phoneA.id} idB={phoneB.id} 
          />
          <SpecRow 
            label="NPU TOPS" 
            propA={phoneA.specs.npu_tops} 
            propB={phoneB.specs.npu_tops} 
            winnerId={winners.npu} idA={phoneA.id} idB={phoneB.id} 
          />
          <SpecRow 
            label="Camera (MP)" 
            propA={phoneA.specs.camera_mp} 
            propB={phoneB.specs.camera_mp} 
            winnerId={phoneA.specs.camera_mp > phoneB.specs.camera_mp ? phoneA.id : phoneB.id} idA={phoneA.id} idB={phoneB.id} 
          />
          <SpecRow 
            label="Camera Sensors" 
            propA={phoneA.specs.camera_setup || "Standard Setup"} 
            propB={phoneB.specs.camera_setup || "Standard Setup"} 
            winnerId={"none"} idA={phoneA.id} idB={phoneB.id} 
          />
          <SpecRow 
            label="DxOMark Score" 
            propA={phoneA.scores.dxomark} 
            propB={phoneB.scores.dxomark} 
            winnerId={winners.camera} idA={phoneA.id} idB={phoneB.id} 
          />
          <SpecRow 
            label="Battery (mAh)" 
            propA={phoneA.specs.battery_mah} 
            propB={phoneB.specs.battery_mah} 
            winnerId={winners.battery} idA={phoneA.id} idB={phoneB.id} 
          />
          <SpecRow 
            label="Charging (W)" 
            propA={phoneA.specs.charging_w} 
            propB={phoneB.specs.charging_w} 
            winnerId={phoneA.specs.charging_w > phoneB.specs.charging_w ? phoneA.id : phoneB.id} idA={phoneA.id} idB={phoneB.id} 
            format={(val) => `${val}W`}
          />
        </div>
      </div>

      {/* Final Verdict */}
      <div className={`mt-12 bento-box bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden relative border-2 ${winnerPhone ? getBrandBorderColor(winnerPhone.brand) : 'border-slate-600'} bg-slate-900 flex flex-col items-center py-10 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none" />
        <Trophy className={`w-16 h-16 mb-4 ${winnerPhone ? 'text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]' : 'text-slate-400'}`} />
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-2 z-10">Final Verdict</h3>
        <h2 className={`text-4xl font-extrabold z-10 text-center ${winnerPhone ? getBrandColor(winnerPhone.brand) : 'text-slate-200'}`}>
          {verdict}
        </h2>
        <div className="flex gap-8 mt-6 z-10">
          <div className="text-center">
            <p className="text-3xl font-bold text-slate-100">{pointsA}</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest">Points</p>
            <p className="text-sm font-medium text-slate-400 mt-1">{phoneA.name}</p>
          </div>
          <div className="w-px bg-slate-700 mx-2"></div>
          <div className="text-center">
            <p className="text-3xl font-bold text-slate-100">{pointsB}</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest">Points</p>
            <p className="text-sm font-medium text-slate-400 mt-1">{phoneB.name}</p>
          </div>
        </div>
      </div>

      {/* AI Analyst Report */}
      <div className="mt-8 bento-box bg-slate-900/40 border border-emerald-900/50 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden">
        <h3 className="text-lg font-bold text-emerald-400 mb-4 flex items-center gap-2 border-b border-emerald-900/50 pb-2">
          🧠 Smart Analyst Report
        </h3>
        <div className="space-y-4">
          {aiReport.map((point, index) => (
            <div key={index} className="bg-slate-950/50 p-4 rounded-xl border border-white/5 text-slate-300">
              {point}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
