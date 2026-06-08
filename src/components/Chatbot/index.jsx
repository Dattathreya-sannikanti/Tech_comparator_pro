import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { MessageSquare, X, Send, Bot, HelpCircle, Swords } from 'lucide-react';
import { processors, mobileDisplays, cameraSensor, ramTechnologies, storageStandards, ipRatings, batteryTechnologies } from '../../data/hardware';
import './index.css';

// ---------------------------------------------------------------------------
// TEXTBOOK TIP: THE AI CHATBOT ADVISOR COMPONENT (SUPERCHARGED EDITION)
// This floating assistant uses regular expressions (Regex) to parse natural
// language offline. We've upgraded its "brain" to understand typos, slang,
// complex comparisons, and conceptual questions like "What is PV Ratio?".
// ---------------------------------------------------------------------------
export default function Chatbot() {
  const navigate = useNavigate();
  // Grab our phone database and comparison tray functions from Context
  const { allMobiles, addToTray, clearTray } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  
  // State to hold the chat history
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Beep Boop! 🤖 Hello! I am your offline **AI Tech Advisor**.\n\nAsk me about our hardware, how PV Ratio works, or ask me to explain exactly **why** one phone beats another! 📱✨"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // A reference to the bottom of the chat to auto-scroll
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // --- ENGINE: Smart Local Query Parsing (NLP) ---
  const getBotResponse = (query) => {
    // TEXTBOOK TIP: We convert the query to lowercase and remove extra spaces
    // to make our regex matching much more reliable against "silly" typing.
    const q = query.toLowerCase().trim().replace(/[.,!?]/g, '');

    // =======================================================================
    // 0. ENTITY EXTRACTION (Find mentioned phones immediately)
    // =======================================================================
    // TEXTBOOK TIP: We remove all spaces to do a "fuzzy" match. This means if a user types 
    // "nord ce 5", it perfectly matches our database "Nord CE5" (nordce5).
    const normalizedQ = q.replace(/\s+/g, '');
    const foundPhones = allMobiles.filter(m => {
       const normalizedName = m.name.toLowerCase().replace(/\s+/g, '');
       return normalizedQ.includes(normalizedName);
    });

    // If exactly 1 phone is mentioned, give them the exact device file and score!
    // TEXTBOOK TIP: Doing this first prevents generic terms like "antutu" from swallowing
    // a request for a specific phone's score.
    if (foundPhones.length === 1 && !q.match(/\b(compare|versus|vs)\b/)) {
      const targetPhone = foundPhones[0];
      const pvRatio = (targetPhone.scores.antutu / targetPhone.price).toFixed(2);
      return {
        text: `📱 **DEVICE FILE: ${targetPhone.name}**\n\n• **Price**: ₹${targetPhone.price.toLocaleString()}\n• **CPU**: ${targetPhone.specs.cpu_tier}\n• **Battery**: ${targetPhone.specs.battery_mah} mAh (${targetPhone.specs.charging_w}W)\n• **Antutu Score**: ${targetPhone.scores.antutu.toLocaleString()}\n• **PV Ratio**: ${pvRatio}\n\nNeed a deep analysis? Ask me how this compares to another phone!`,
        injectedMobiles: [targetPhone]
      };
    }

    // =======================================================================
    // 1. SMART COMPARISON & DEEP ANALYSIS (Entity Extraction)
    // =======================================================================
    // If they mentioned exactly 2 phones, we automatically trigger a comparison!
    if (foundPhones.length === 2) {
      const p1 = foundPhones[0];
      const p2 = foundPhones[1];
      const winner = p1.scores.antutu > p2.scores.antutu ? p1 : p2;
      const loser = p1.scores.antutu > p2.scores.antutu ? p2 : p1;
      
      // If they asked "why" or "explain", give the deep explanation
      if (q.match(/\b(why|how|explain)\b/)) {
        const antutuDiff = winner.scores.antutu - loser.scores.antutu;
        return {
          text: `🔍 **DEEP ANALYSIS: ${winner.name} vs ${loser.name}**\n\n**${winner.name}** is mathematically superior. Here is exactly why:\n\n• **Raw Power**: Its ${winner.specs.cpu_tier} pushes an AnTuTu score *${antutuDiff.toLocaleString()} points higher* than the ${loser.name}.\n• **Camera Tech**: It features a ${winner.specs.camera_mp}MP sensor scoring ${winner.scores.dxomark} on DXOMark, compared to ${loser.scores.dxomark}.\n• **Endurance**: A ${winner.specs.battery_mah}mAh battery ensures it can sustain its high-performance processor longer.\n\nUltimately, it provides drastically superior hardware capability.`,
          injectedMobiles: [winner, loser],
          isCompareAction: true
        };
      } 
      // Otherwise, offer a standard smart verdict
      else {
        return {
          text: `🤔 **Do you want to compare these two devices?**\n\nI see you mentioned **${p1.name}** and **${p2.name}**! Based on raw benchmark data:\n\n🔥 **${winner.name}** takes the lead in overall performance!\n\nClick "Enter Arena Now" below to see their full side-by-side battle!`,
          injectedMobiles: [p1, p2],
          isCompareAction: true
        };
      }
    }
    
    // Fallback if they said "compare" but didn't specify exactly two phones
    if (q.match(/\b(compare|versus|vs)\b/) && foundPhones.length !== 2) {
      return { text: "I see you want to compare, but please give me the exact names of the two phones you want to battle! (e.g. 'Which is best between OnePlus 15 and iQOO Neo 10R')" };
    }

    // =======================================================================
    // 2. CONCEPTUAL QUESTIONS (PV Ratio, Scoring logic)
    // =======================================================================
    if (q.match(/\b(pv ratio|pv|price to value|value ratio|explain pv)\b/)) {
      return {
        text: "💡 **PV Ratio (Performance-to-Value)**\n\nThe PV Ratio is our ultimate metric for determining how much \"bang for your buck\" a phone offers.\n\nIt is calculated by taking the phone's **AnTuTu Benchmark Score** and dividing it by its **Price in INR**.\n\n• *Higher PV* = Incredible value for money (Usually Mid-Range or Custom phones).\n• *Lower PV* = You are paying a premium for luxury/brand name (Usually Flagships)."
      };
    }

    if (q.match(/\b(antutu|geekbench|dxomark|scores)\b/) && q.match(/\b(what is|explain|how)\b/)) {
      return {
        text: "📊 **Our Benchmark Metrics**:\n\n• **AnTuTu**: Measures raw overall system performance (CPU + GPU + RAM speed).\n• **Geekbench**: Measures pure CPU computing power (Multi-core).\n• **DXOMark**: A standardized score for Camera sensor quality, lens fidelity, and software processing."
      };
    }

    // =======================================================================
    // 3. WIKI DATA ENGINE (NEW: Hardware Details & Deep Tech Search)
    // =======================================================================
    // TEXTBOOK TIP: First, we run a "Deep Search" across ALL hardware tables. 
    // If the user asks about a specific term like "Snapdragon 8 Elite", "Tetra2pixel", 
    // or "UFS 5.0", we find the exact component and explain it!
    const allHardwareContext = [
      ...processors.map(p => ({ type: 'Processor', name: p.name, desc: p.whyItWins, specs: `Architecture: ${p.architecture} | GPU: ${p.gpu} | AI TOPS: ${p.npuTops}`, searchable: `${p.name} ${p.architecture} ${p.gpu} ${p.whyItWins}`.toLowerCase() })),
      ...mobileDisplays.map(d => ({ type: 'Display', name: d.panel_type, desc: `Resolution: ${d.resolution_class} at ${d.refresh_rate_hz}Hz`, specs: `Features: ${d.features.join(', ')}`, searchable: `${d.panel_type} ${d.resolution_class} ${d.features.join(' ')}`.toLowerCase() })),
      ...cameraSensor.map(c => ({ type: 'Camera Sensor', name: c.sensor_name, desc: `${c.megapixels}MP ${c.type} Sensor`, specs: `Size: ${c.sensor_size} | Features: ${c.key_features.join(', ')}`, searchable: `${c.sensor_name} ${c.megapixels}mp ${c.key_features.join(' ')}`.toLowerCase() })),
      ...ramTechnologies.map(r => ({ type: 'RAM', name: r.generation, desc: r.description, specs: `Max Speed: ${r.max_speed_mbps} Mbps | Segment: ${r.target_segment}`, searchable: `${r.generation} ${r.description}`.toLowerCase() })),
      ...storageStandards.map(s => ({ type: 'Storage', name: s.version, desc: s.description, specs: `Read Speed: ${s.max_read_speed_mbps} Mbps | Segment: ${s.target_segment}`, searchable: `${s.version} ${s.description}`.toLowerCase() })),
      ...ipRatings.map(i => ({ type: 'IP Rating', name: i.rating, desc: i.practical_meaning, specs: `Dust: ${i.dust_resistance} | Water: ${i.water_resistance}`, searchable: `${i.rating} ${i.practical_meaning}`.toLowerCase() })),
      ...batteryTechnologies.map(b => ({ type: 'Battery', name: b.name, desc: b.description, specs: `Density: ${b.density} | Charging: ${b.charging_speed}`, searchable: `${b.name} ${b.description}`.toLowerCase() }))
    ];

    // Filter out common stop words to isolate the actual technical terms
    const stopWords = ['what', 'explain', 'how', 'tell', 'about', 'this', 'does', 'mean', 'the', 'for', 'and', 'are', 'is', 'a', 'an'];
    const significantWords = q.split(' ').filter(w => w.length > 1 && !stopWords.includes(w));
    
    if (significantWords.length > 0) {
      let bestMatch = null;
      let maxMatches = 0;

      for (const item of allHardwareContext) {
        let matchCount = 0;
        for (const word of significantWords) {
          // Use regex boundaries to avoid partial word matches (e.g. "ram" inside "framerate")
          const regex = new RegExp(`\\b${word}\\b`, 'i');
          if (item.searchable.match(regex)) {
            matchCount++;
          }
        }
        if (matchCount > maxMatches) {
          maxMatches = matchCount;
          bestMatch = item;
        }
      }

      // If we found a strong specific match (e.g. they asked about "Tetra2pixel", "Solid-state", "Snapdragon")
      // We check if the match count is significant (at least 50% of the significant words match)
      if (maxMatches > 0 && (maxMatches >= significantWords.length * 0.5 || maxMatches >= 2)) {
         return {
            text: `🔍 **Technical Details Found: ${bestMatch.name} (${bestMatch.type})**\n\n• **Overview**: ${bestMatch.desc}\n• **Key Specs**: ${bestMatch.specs}\n\nOur database uses this specific component to evaluate device performance in the Arena!`
         };
      }
    }

    // =======================================================================
    // 3.5 GENERIC HARDWARE CATEGORY EXPLANATIONS
    // =======================================================================
    if (q.match(/\b(ai capacity|ai|npu|tops|artificial intelligence)\b/)) {
      const topAI = [...processors].sort((a, b) => b.npuTops - a.npuTops).slice(0, 3);
      return {
        text: `🧠 **AI Capacity (NPU TOPS)**\n\nAI Capacity is measured in TOPS (Trillions of Operations Per Second). It determines how fast a phone can process Artificial Intelligence tasks offline.\n\nTop processors by AI Capacity:\n${topAI.map(p => `• **${p.name}**: ${p.npuTops} TOPS`).join('\n')}`
      };
    }

    if (q.match(/\b(processor|cpu|chipset|soc)\b/)) {
       return { text: "⚡ **Processors (CPU/SoC)**\nThe brain of the phone! The smaller the architecture (e.g. 3nm), the more efficient it is. Check out our Wiki for top chips like the custom Snapdragon 8 Elite Gen 5 or Apple A19 Pro!" };
    }

    if (q.match(/\b(gpu|graphics|video card)\b/)) {
       return { text: "🎮 **Graphics Processing Unit (GPU)**\nThe GPU handles all visual rendering—crucial for heavy gaming, 3D apps, and smooth UI animations. A powerful GPU directly boosts your gaming framerates!" };
    }

    if (q.match(/\b(display|screen|panel|refresh rate|nits|resolution)\b/)) {
       return { text: "📱 **Displays & Screens**\nWe track everything from LTPO AMOLEDs to IPS LCDs. Higher refresh rates (120Hz+) mean smoother scrolling, and higher nits mean better outdoor visibility." };
    }

    if (q.match(/\b(sensor|megapixel)\b/)) {
       return { text: "📸 **Camera Sensors**\nMegapixels aren't everything! Sensor size (like a 1-inch type) allows more light in, vastly improving low-light photography." };
    }

    if (q.match(/\b(ram|memory)\b/)) {
       return { text: "⚡ **RAM Technologies**\nRAM dictates multitasking. Newer standards like LPDDR5X and LPDDR5T-Ultra offer insane speeds up to 9600 Mbps for massive AI and gaming loads." };
    }

    if (q.match(/\b(storage|rom)\b/)) {
       return { text: "💾 **Storage Standards (UFS)**\nUFS (Universal Flash Storage) is how fast your phone loads apps. UFS 4.0 and 5.0 are crucial for loading massive AI models and 4K videos instantly." };
    }

    if (q.match(/\b(ip rating|waterproof|dustproof)\b/)) {
       return { text: "🌊 **IP Ratings (Durability)**\nIP stands for Ingress Protection. IP68 means it can be fully submerged, while IP54 is only splash-resistant. The ultimate rugged phones go up to IP69!" };
    }

    if (q.match(/\b(battery capacity|mah|charging speed)\b/)) {
       return { text: "🔋 **Battery Tech**\nBeyond just mAh (capacity), new battery techs like Silicon-Carbon or Solid-State allow for higher density and faster charging without overheating." };
    }

    if (q.match(/\b(project|techcomparator|about|what is this|details)\b/)) {
      return {
        text: `🚀 **About TechComparator Pro**\n\nTechComparator Pro is a premium, logic-driven mobile comparison platform. We feature:\n\n• **Hardware Wiki**: A deep dive into Processors, Displays, Camera Sensors, and more.\n• **Sandbox Mode**: Build your dream custom phone.\n• **Arena**: Compare phones head-to-head based on raw hardware scores (AnTuTu, Geekbench, DXOMark).\n• **PV Ratio**: Our proprietary Performance-to-Value metric to find the best bang for your buck!`
      };
    }

    // =======================================================================
    // 4. GAMING / PERFORMANCE DETECTOR
    // =======================================================================
    // TEXTBOOK TIP: We catch typos like "gamng" or "fastst" by using flexible matching,
    // but here we stick to common synonyms for safety.
    if (q.match(/\b(game|gaming|fastest|performance|antutu|speed|pubg|bgmi)\b/)) {
      const sorted = [...allMobiles].sort((a, b) => b.scores.antutu - a.scores.antutu).slice(0, 3);
      return {
        text: `🎮 **TOP GAMING BEASTS**:\nIf you want zero lag and maximum framerates in heavy titles, these are the absolute fastest phones in our database:`,
        injectedMobiles: sorted
      };
    }

    // =======================================================================
    // 5. CAMERA DETECTOR
    // =======================================================================
    if (q.match(/\b(camera|photo|photography|megapixel|sensor|lens|video|vlog)\b/)) {
      const sorted = [...allMobiles].sort((a, b) => b.scores.dxomark - a.scores.dxomark).slice(0, 3);
      return {
        text: `📸 **SHUTTERBUG CHAMPIONS**:\nThese smartphones feature flagship-grade sensors and exceptional image processing for the best photos:`,
        injectedMobiles: sorted
      };
    }

    // =======================================================================
    // 6. CUSTOM SANDBOX PHONES DETECTOR
    // =======================================================================
    if (q.match(/\b(custom|sandbox|my phone|assembled|built|my builds)\b/)) {
      const customOnes = allMobiles.filter(m => m.id.startsWith('custom-'));
      if (customOnes.length > 0) {
        return {
          text: `🛠️ **YOUR SANDBOX CREATIONS**:\nFound **${customOnes.length}** custom assembled phone(s) secured in your vault:`,
          injectedMobiles: customOnes
        };
      } else {
        return {
          text: `🛠️ **Sandbox Mode**: You haven't assembled any custom phones yet! Go to the **Sandbox** page, pick your dream hardware components, and save it to your vault!`
        };
      }
    }

    // =======================================================================
    // 7. BUDGET FILTER (e.g. "under 30k", "under 40000")
    // =======================================================================
    const budgetMatch = q.match(/under\s*(\d+k|\d+)/) || q.match(/budget\s*(\d+k|\d+)/);
    if (budgetMatch) {
      let maxPrice = budgetMatch[1];
      // Convert "30k" to 30000
      if (maxPrice.includes('k')) {
        maxPrice = parseInt(maxPrice.replace('k', '')) * 1000;
      } else {
        maxPrice = parseInt(maxPrice);
        if (maxPrice < 1000) maxPrice = maxPrice * 1000; // if someone says "under 30", assume 30k
      }
      
      const matching = allMobiles.filter(m => m.price <= maxPrice).sort((a, b) => b.scores.antutu - a.scores.antutu).slice(0, 3);
      if (matching.length > 0) {
        return {
          text: `💸 **BEST DEALS UNDER ₹${maxPrice.toLocaleString()}**:\nThese choices offer the absolute best performance for your budget:`,
          injectedMobiles: matching
        };
      } else {
        return {
          text: `💸 Sorry, I couldn't find any phone under **₹${maxPrice.toLocaleString()}** in our inventory right now. Let's try a slightly higher budget! 🚀`
        };
      }
    }



    // =======================================================================
    // 9. GREETINGS & HELP
    // =======================================================================
    if (q.match(/\b(hi|hello|hey|greetings|hola|help|what can you do)\b/)) {
      return {
        text: "Hello! 👋 I am your AI Tech Advisor. You can ask me things like:\n\n• 🎓 *'What is PV Ratio?'*\n• 🤔 *'Why does OnePlus 15 win over Galaxy S26?'*\n• 🎮 *'Show me the best gaming phone'*\n• 💸 *'Any budget choices under 30k?'*"
      };
    }

    // =======================================================================
    // 10. SMART TECHNICAL FALLBACK
    // =======================================================================
    // TEXTBOOK TIP: If the user types gibberish or non-tech queries, we catch it
    // gracefully here instead of crashing or staying silent.
    return {
      text: "🤖 *Beep Boop!* I parsed your sentence, but I couldn't quite pinpoint the search in my database. \n\nI am strictly trained on **smartphone hardware statistics**. Try asking me about **PV Ratio**, **gaming phones**, **budgets (e.g., under 40k)**, or ask me *why* a specific phone beats another! 🔋📸"
    };
  };

  // --- ACTION: Sending Message ---
  const handleSend = () => {
    if (!input.trim()) return;

    // 1. Append user's message
    const userMsg = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // 2. Trigger animated typing dots
    setIsTyping(true);

    setTimeout(() => {
      // 3. Generate bot answer offline and append
      const botResponse = getBotResponse(userMsg.text);
      setMessages(prev => [...prev, { sender: 'bot', ...botResponse }]);
      setIsTyping(false);
    }, 1200); // 1.2s simulated "thinking" delay to feel more like a real AI
  };

  // --- ACTION: Navigate directly to Arena ---
  // TEXTBOOK TIP: This handles the new "Enter Arena" button logic seamlessly!
  const handleEnterArena = (mobiles) => {
    clearTray();
    mobiles.forEach(mob => addToTray(mob));
    setIsOpen(false);
    navigate('/arena');
  };

  return (
    <>
      {/* FLOATING ACTION BUBBLE */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:scale-105 transition-all z-50 animate-bounce"
        title="Open Tech Advisor Chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      {/* THE CHATBOARD MODULE */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[360px] md:w-[400px] h-[550px] bg-slate-900/90 border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden z-50 backdrop-blur-xl animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="bg-slate-950 px-5 py-4 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white tracking-wider uppercase">AI Advisor</h3>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span> Live & Offline
                </span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-grow p-4 overflow-y-auto space-y-4 chatbot-container">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-emerald-500 text-white rounded-tr-none shadow-md' 
                    : 'bg-slate-800 text-slate-100 rounded-tl-none border border-white/5 shadow-md'
                }`}>
                  
                  {/* Message Markdown-style rendering simulation */}
                  <p className="whitespace-pre-line">
                    {msg.text}
                  </p>

                  {/* INJECTED SMART WIDGETS [NEW GAME CHANGER] */}
                  {/* TEXTBOOK TIP: If the NLP engine found matching phones, we loop through them
                      and inject fully functional, styled components directly into the chat stream! */}
                  {msg.injectedMobiles && msg.injectedMobiles.length > 0 && (
                    <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
                      {msg.injectedMobiles.map(mob => (
                        <div key={mob.id} className="flex items-center justify-between bg-slate-950/80 p-2.5 rounded-xl border border-white/10 hover:border-emerald-500/30 transition-all">
                          <div>
                            <h4 className="font-bold text-xs text-white">{mob.name}</h4>
                            <p className="text-[10px] text-slate-400">₹{mob.price.toLocaleString()} | 🎯 {mob.scores.antutu.toLocaleString()} PTS</p>
                          </div>
                          <button 
                            onClick={() => {
                              addToTray(mob);
                              alert(`Added ${mob.name} to comparison!`);
                            }}
                            className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white border border-emerald-500/30 text-[10px] font-bold px-2 py-1.5 rounded-lg transition-all"
                          >
                            + Compare
                          </button>
                        </div>
                      ))}

                      {/* TEXTBOOK TIP: If this was a comparison search, give them a giant "Enter Arena" button! */}
                      {msg.isCompareAction && (
                        <button 
                          onClick={() => handleEnterArena(msg.injectedMobiles)}
                          className="w-full mt-2 py-2.5 bg-gradient-to-r from-emerald-500 to-sky-500 hover:from-emerald-400 hover:to-sky-400 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20 text-xs"
                        >
                          <Swords className="w-4 h-4" /> Enter Arena Now
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Dots */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-800 text-slate-100 rounded-2xl rounded-tl-none px-4 py-3 text-sm border border-white/5 shadow-md flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            )}

            {/* Invisible anchor to scroll down to */}
            <div ref={chatEndRef} />
          </div>

          {/* Form Entry */}
          <div className="p-3 border-t border-white/5 bg-slate-950 flex gap-2">
            <input 
              type="text" 
              placeholder="Ask me e.g. 'explain pv ratio'..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-grow bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-emerald-500 transition-colors"
            />
            <button 
              onClick={handleSend}
              className="w-10 h-10 bg-emerald-500 hover:bg-emerald-600 rounded-xl flex items-center justify-center text-white transition-all shadow-[0_0_10px_rgba(16,185,129,0.2)]"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </>
  );
}
