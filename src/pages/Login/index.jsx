import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { User, Mail, Lock, CheckCircle2, Cpu, Swords, Bot, Zap } from 'lucide-react';

// ---------------------------------------------------------------------------
// TEXTBOOK TIP: PREMIUM SPLIT-SCREEN LOGIN COMPONENT
// A login page is the first thing a user sees. To make a great first impression,
// we've designed a "Split-Screen" layout. The left side showcases the app's features
// using glassmorphism, and the right side handles the actual authentication logic.
// ---------------------------------------------------------------------------
export default function Login() {
  // We use 'useNavigate' to redirect the user after they log in.
  const navigate = useNavigate();
  // We grab our authentication functions from the global UserContext.
  const { registerUser, loginUser, currentUser } = useUser();

  // --- STATE: Form Controls ---
  // TEXTBOOK TIP: useState hooks store the data typed into the input fields.
  const [isRegister, setIsRegister] = useState(false); // Toggles between Login/Signup
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // --- EFFECT: Redirect Logged-In Users ---
  // TEXTBOOK TIP: If a user is already logged in, they shouldn't see the login page!
  // This useEffect constantly monitors 'currentUser'. If it exists, we send them to the Dashboard.
  React.useEffect(() => {
    if (currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  // --- ACTION: Handle Submit ---
  // TEXTBOOK TIP: This function runs when the user clicks the submit button.
  // We use 'e.preventDefault()' to stop the page from refreshing, which is standard in React Single Page Apps.
  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation: ensure email and password aren't empty
    if (!email || !password) {
      alert("Please fill in all required fields!");
      return;
    }

    if (isRegister) {
      // 1. Validation check for registrations
      if (!username) {
        alert("Please enter a username!");
        return;
      }
      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      // Call our global register function from UserContext
      const success = registerUser(username, email, password);
      if (success) {
        // TEXTBOOK TIP: Notify the user before instantly logging them in!
        alert("🎉 Account successfully created! Logging you in...");
        // UserContext automatically handles setting the currentUser now to prevent state bugs!
        // The useEffect above will instantly catch this state change and navigate them to the dashboard!
      }
    } else {
      // Call our global login function
      const success = loginUser(email, password);
      if (success) {
        navigate('/'); // Redirect to the dashboard upon success!
      }
    }
  };

  // ---------------------------------------------------------------------------
  // RENDER UI
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 lg:p-8">
      
      {/* 
        TEXTBOOK TIP: The Main Container 
        We use a flex-row on large screens (lg:flex-row) to create the split-screen effect. 
        On mobile, it stacks vertically (flex-col).
      */}
      <div className="w-full max-w-6xl bg-slate-900/40 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl flex flex-col lg:flex-row">
        
        {/* ==========================================
            LEFT PANEL: THE SHOWCASE (Visual Hook)
            ========================================== */}
        <div className="lg:w-1/2 p-10 lg:p-16 relative overflow-hidden flex flex-col justify-between">
          
          {/* Animated Background Gradients */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl"></div>
          </div>

          <div>
            <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-4">
              The Ultimate <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">Hardware Vault</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Create an account to save your custom assembled smartphones, track historical battle analytics, and unlock personalized AI insights.
            </p>
          </div>

          {/* Feature Highlights List */}
          <div className="space-y-6 mt-10">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center flex-shrink-0 text-emerald-400">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider">3D Sandbox Builder</h3>
                <p className="text-slate-400 text-sm mt-1">Assemble exact hardware components and view realistic manufacturing costs.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center flex-shrink-0 text-sky-400">
                <Swords className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider">Arena Analytics</h3>
                <p className="text-slate-400 text-sm mt-1">Pit custom devices against real-world flagships in a dynamic battle simulator.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center flex-shrink-0 text-purple-400">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider">Offline AI Advisor</h3>
                <p className="text-slate-400 text-sm mt-1">Ask complex technical questions and receive real-time, dynamic recommendations.</p>
              </div>
            </div>
          </div>
        </div>

        {/* ==========================================
            RIGHT PANEL: THE AUTH FORM
            ========================================== */}
        <div className="lg:w-1/2 bg-slate-950 p-10 lg:p-16 flex flex-col justify-center">
          
          <div className="max-w-sm mx-auto w-full">
            <div className="text-center mb-10">
              <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <Zap className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-100 uppercase tracking-widest mb-2">
                {isRegister ? 'Register' : 'Access Vault'}
              </h2>
              <p className="text-sm text-slate-400">
                {isRegister 
                  ? 'Join the community of hardware analysts.' 
                  : 'Enter your credentials to continue.'}
              </p>
            </div>

            {/* The Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Username Input (Only visible during Registration) */}
              {isRegister && (
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Username</label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                    <input 
                      type="text" 
                      placeholder="e.g. TechEnthusiast"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:border-emerald-500 focus:bg-slate-800 transition-all outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Email Input */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="email" 
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:border-emerald-500 focus:bg-slate-800 transition-all outline-none"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:border-emerald-500 focus:bg-slate-800 transition-all outline-none"
                  />
                </div>
              </div>

              {/* Confirm Password (Only visible during Registration) */}
              {isRegister && (
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:border-emerald-500 focus:bg-slate-800 transition-all outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full py-4 mt-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] uppercase tracking-wider text-xs"
              >
                {isRegister ? <CheckCircle2 className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                {isRegister ? 'Complete Registration' : 'Authenticate Securely'}
              </button>
            </form>

            {/* Toggle Switch */}
            <div className="text-center mt-8 pt-6 border-t border-white/5 text-sm text-slate-400">
              {isRegister ? 'Already have an account?' : "Don't have an account yet?"}{' '}
              <button 
                onClick={() => {
                  setIsRegister(!isRegister);
                  setPassword('');
                  setConfirmPassword('');
                }}
                className="text-emerald-400 font-bold hover:text-emerald-300 hover:underline transition-colors ml-1"
              >
                {isRegister ? 'Sign In Here' : 'Create Vault'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
