export const getDisplayScore = (displayString) => {
  if (!displayString) return 0;
  const str = displayString.toLowerCase();
  
  // Base score from refresh rate
  const match = str.match(/(\d+)hz/);
  let score = match ? parseInt(match[1], 10) * 10 : 600; // default 60Hz

  // Technology
  if (str.includes('ltpo')) score += 150;
  if (str.includes('amoled') || str.includes('oled')) score += 100;
  else if (str.includes('lcd') || str.includes('ips')) score -= 50;

  // Resolution / Foldable
  if (str.includes('fold') || str.includes('inner')) score += 300;
  if (str.includes('2k') || str.includes('wqhd') || str.includes('qhd')) score += 80;
  if (str.includes('1.5k')) score += 40;
  
  return score;
};

export const getDepartmentWinner = (phoneA, phoneB) => {
  if (!phoneA || !phoneB) return {};
  
  const displayScoreA = getDisplayScore(phoneA.specs.display_type);
  const displayScoreB = getDisplayScore(phoneB.specs.display_type);

  const winners = {
    cpu: phoneA.scores.geekbench_multi > phoneB.scores.geekbench_multi ? phoneA.id : phoneB.id,
    npu: phoneA.specs.npu_tops > phoneB.specs.npu_tops ? phoneA.id : phoneB.id,
    camera: phoneA.scores.dxomark > phoneB.scores.dxomark ? phoneA.id : phoneB.id,
    battery: phoneA.specs.battery_mah > phoneB.specs.battery_mah ? phoneA.id : phoneB.id,
    display: displayScoreA > displayScoreB ? phoneA.id : (displayScoreB > displayScoreA ? phoneB.id : 'tie')
  };

  // Handle ties
  if (phoneA.scores.geekbench_multi === phoneB.scores.geekbench_multi) winners.cpu = 'tie';
  if (phoneA.specs.npu_tops === phoneB.specs.npu_tops) winners.npu = 'tie';
  if (phoneA.scores.dxomark === phoneB.scores.dxomark) winners.camera = 'tie';
  if (phoneA.specs.battery_mah === phoneB.specs.battery_mah) winners.battery = 'tie';

  return winners;
};

export const calculatePVRatio = (phone) => {
  if (!phone || !phone.specs || !phone.scores || !phone.price) return 0;
  
  // Create a simplified specs_sum for a logical PV score
  // We normalize some values to keep the ratio balanced
  const specs_sum = 
    (phone.scores.geekbench_multi || 0) + 
    (phone.scores.dxomark || 0) * 10 + 
    (phone.specs.battery_mah || 0) / 10 + 
    (phone.specs.charging_w || 0) + 
    (phone.specs.camera_mp || 0) + 
    (phone.specs.npu_tops || 0) * 10;
    
  // Since price is now in INR (approx 95x larger), we multiply the score by 100 to keep it readable
  const ratio = (specs_sum / phone.price) * 100 * 95;
  return isNaN(ratio) ? 0 : Number(ratio.toFixed(2));
};

export const getBrandColor = (brand) => {
  const colors = {
    "Samsung": "text-blue-500",
    "iQOO": "text-orange-500",
    "Apple": "text-slate-400",
    "Vivo": "text-indigo-500",
    "OnePlus": "text-red-500",
    "Razer": "text-green-500",
    "Xiaomi": "text-orange-400",
    "Realme": "text-yellow-500",
    "Motorola": "text-sky-500",
    "Nothing": "text-slate-200",
    "POCO": "text-yellow-400"
  };
  return colors[brand] || "text-slate-500";
};

export const getBrandBgColor = (brand) => {
  const colors = {
    "Samsung": "bg-blue-500",
    "iQOO": "bg-orange-500",
    "Apple": "bg-slate-400",
    "Vivo": "bg-indigo-500",
    "OnePlus": "bg-red-500",
    "Razer": "bg-green-500",
    "Xiaomi": "bg-orange-400",
    "Realme": "bg-yellow-500",
    "Motorola": "bg-sky-500",
    "Nothing": "bg-slate-200",
    "POCO": "bg-yellow-400"
  };
  return colors[brand] || "bg-slate-500";
};

export const getBrandBorderColor = (brand) => {
  const colors = {
    "Samsung": "border-blue-500",
    "iQOO": "border-orange-500",
    "Apple": "border-slate-400",
    "Vivo": "border-indigo-500",
    "OnePlus": "border-red-500",
    "Razer": "border-green-500",
    "Xiaomi": "border-orange-400",
    "Realme": "border-yellow-500",
    "Motorola": "border-sky-500",
    "Nothing": "border-slate-200",
    "POCO": "border-yellow-400"
  };
  return colors[brand] || "border-slate-500";
};
