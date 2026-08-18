import React, { useState } from "react";
import { User, Bell, Monitor, Save, CheckCircle2, Loader2 } from "lucide-react";

export default function Settings() {
  // 1. Form States (Making fields working & editable)
  const [formData, setFormData] = useState({
    fullName: "Dr. Admin",
    email: "dr.admin@namaste.gov.in"
  });

  // 2. Theme State (Toggle between Light/Dark)
  const [theme, setTheme] = useState("light");

  // 3. Checkbox States
  const [alerts, setAlerts] = useState({
    emailPending: true,
    dailySummary: true
  });

  // 4. UI Feedback States
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Handle Input Typing
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Checkbox Toggles
  const handleCheckboxChange = (name) => {
    setAlerts({
      ...alerts,
      [name]: !alerts[name]
    });
  };

  // Handle Save with Fake Loading Delay
  const handleSave = () => {
    setIsSaving(true);
    
    // Simulate Backend API Call (1.5 seconds)
    setTimeout(() => {
      setIsSaving(false);
      setShowToast(true);
      
      // Hide toast after 3 seconds
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 relative">
      
      {/* Toast Notification (Success) */}
      <div className={`fixed top-20 right-6 z-50 transition-all duration-500 transform ${showToast ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <div className="bg-teal-600 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 border border-teal-500">
          <CheckCircle2 size={20} />
          <div>
            <h4 className="font-bold text-sm">Preferences Saved</h4>
            <p className="text-xs text-teal-100">Your profile settings have been updated.</p>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            My Account Settings <User className="text-teal-600" size={24} />
          </h1>
          <p className="text-sm text-slate-500 mt-1">Manage your personal preferences and account security.</p>
        </div>
        
        {/* Working Save Button */}
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-2 bg-teal-600 text-white rounded-lg text-sm font-bold hover:bg-teal-700 transition-all shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {isSaving ? "Saving..." : "Save Preferences"}
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-0 overflow-hidden">
        
        {/* 1. Personal Details (Working Inputs) */}
        <div className="p-6 border-b border-slate-100 flex items-start gap-6">
          <div className="p-3 bg-slate-100 text-slate-500 rounded-xl"><User size={20} /></div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-slate-800 mb-4">Personal Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  value={formData.fullName} 
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email} 
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2. Display & Theme (Working Toggle Buttons) */}
        <div className="p-6 border-b border-slate-100 flex items-start gap-6">
          <div className="p-3 bg-slate-100 text-slate-500 rounded-xl"><Monitor size={20} /></div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-slate-800 mb-4">Display & Theme</h3>
            <div className="flex gap-4">
              <button 
                onClick={() => setTheme('light')}
                className={`px-6 py-3 font-semibold rounded-xl text-sm flex-1 text-center transition-all ${
                  theme === 'light' 
                    ? 'border-2 border-teal-500 bg-teal-50 text-teal-800 shadow-sm' 
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Light Theme
              </button>
              <button 
                onClick={() => setTheme('dark')}
                className={`px-6 py-3 font-semibold rounded-xl text-sm flex-1 text-center transition-all ${
                  theme === 'dark' 
                    ? 'border-2 border-teal-500 bg-teal-50 text-teal-800 shadow-sm' 
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Dark Theme
              </button>
            </div>
            {theme === 'dark' && (
              <p className="text-xs text-amber-600 mt-2 italic">* Dark mode preview active. Full app dark mode requires backend sync.</p>
            )}
          </div>
        </div>

        {/* 3. Notifications Setup (Working Checkboxes) */}
        <div className="p-6 flex items-start gap-6">
          <div className="p-3 bg-slate-100 text-slate-500 rounded-xl"><Bell size={20} /></div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-slate-800 mb-4">Alert Preferences</h3>
            <div className="space-y-4">
              
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5">
                  <input 
                    type="checkbox" 
                    checked={alerts.emailPending}
                    onChange={() => handleCheckboxChange('emailPending')}
                    className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-2 focus:ring-teal-500/20 checked:border-teal-600 checked:bg-teal-600 transition-all cursor-pointer" 
                  />
                  <CheckCircle2 size={14} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" strokeWidth={4} />
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">Email notifications for pending reviews</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5">
                  <input 
                    type="checkbox" 
                    checked={alerts.dailySummary}
                    onChange={() => handleCheckboxChange('dailySummary')}
                    className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-2 focus:ring-teal-500/20 checked:border-teal-600 checked:bg-teal-600 transition-all cursor-pointer" 
                  />
                  <CheckCircle2 size={14} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" strokeWidth={4} />
                </div>
                <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">Daily mapping summary reports</span>
              </label>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}