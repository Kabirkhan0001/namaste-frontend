import React from 'react'

export default function Header() {
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short'
  });

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200/85 flex items-center justify-between px-8 z-10 sticky top-0 shadow-2xs">
      
      {/* Quick Search */}
      <div className="flex items-center bg-slate-100/80 border border-slate-200 px-4 py-2.5 rounded-2xl w-[420px] focus-within:bg-white focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
        <span className="text-slate-400 mr-3 text-sm">🔍</span>
        <input 
          type="text" 
          placeholder="Quick search records, patients, or codes..." 
          className="bg-transparent border-none outline-none text-sm w-full text-slate-800 font-bold placeholder-slate-400"
        />
        <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded text-slate-400 border border-slate-200 shadow-2xs">⌘K</span>
      </div>

      {/* Right Tools & Profile */}
      <div className="flex items-center space-x-5">
        <div className="hidden md:flex items-center text-xs font-bold text-slate-600 bg-slate-100 px-3 py-2 rounded-xl border border-slate-200/60">
           📅 {today}
        </div>

        <button className="relative p-2.5 bg-slate-50 border border-slate-200/80 text-slate-600 hover:text-indigo-600 hover:bg-white rounded-xl transition-all shadow-2xs">
          <span className="text-lg">🔔</span>
          <span className="absolute top-2 right-2 h-2 w-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
        </button>

        <div className="flex items-center space-x-3 bg-slate-50 border border-slate-200/80 p-1.5 pr-4 rounded-2xl cursor-pointer hover:bg-white transition-all shadow-2xs">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 text-white flex items-center justify-center text-base font-bold shadow-sm">
            👨‍⚕️
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-800 leading-tight">Dr. Ayush</div>
            <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-wide">Attending</div>
          </div>
        </div>
      </div>
    </header>
  )
}