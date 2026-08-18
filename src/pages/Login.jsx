import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, Activity, ShieldCheck, ArrowRight } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      // Browser ki memory mein save kar rahe hain ki user logged in hai
      localStorage.setItem("namaste_auth", "true");
      setIsLoading(false);
      navigate("/"); // Dashboard pe bhejenge
    }, 1200);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      
      {/* Left Side - Branding */}
      <div className="hidden lg:flex w-1/2 bg-[#0A0F1C] text-white flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#14b8a6 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="p-12 relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Activity size={24} className="text-white" />
            </div>
            <h1 className="text-2xl flex items-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300 font-extrabold tracking-tight">NAMASTE</span>
              <span className="text-white font-light tracking-[0.2em] ml-2 text-sm mt-0.5">EHR</span>
            </h1>
          </div>
          <div className="space-y-6 max-w-md">
            <h2 className="text-4xl font-bold leading-tight">
              Standardizing <br/> <span className="text-teal-400">AYUSH</span> Healthcare.
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Bridge the gap between traditional medicine and modern healthcare systems using our intelligent ICD-11 mapping engine.
            </p>
          </div>
        </div>
        <div className="p-12 relative z-10 border-t border-slate-800/60 bg-slate-900/50">
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <ShieldCheck size={20} className="text-teal-500" />
            <span>Ministry of Ayush Integration Platform • v2.0.4</span>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back</h2>
            <p className="text-slate-500 mt-2">Please sign in to your clinical dashboard.</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6 mt-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input 
                    type="email" 
                    required 
                    defaultValue="dr.admin@namaste.gov.in" 
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-sm" 
                    placeholder="Enter your email" 
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-semibold text-slate-700">Password</label>
                  <a href="#" className="text-xs font-semibold text-teal-600 hover:text-teal-700">Forgot password?</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input 
                    type="password" 
                    required 
                    defaultValue="password123" 
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-sm" 
                    placeholder="••••••••" 
                  />
                </div>
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={isLoading} 
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-slate-900/20 disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>
          
        </div>
      </div>
      
    </div>
  );
}