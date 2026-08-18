import React, { useState } from "react";
import { 
  Building, MapPin, Phone, Shield, Server, Users, Settings, 
  CheckCircle2, CreditCard, Loader2, Plus, Key
} from "lucide-react";

export default function Hospital() {
  const [activeTab, setActiveTab] = useState("Profile");
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1000);
  };

  const tabs = [
    { id: "Profile", icon: Building, label: "Organization Profile" },
    { id: "Staff", icon: Users, label: "Staff Management" },
    { id: "Integrations", icon: Server, label: "EHR Integrations" },
    { id: "Security", icon: Shield, label: "Security & Roles" },
    { id: "Billing", icon: CreditCard, label: "Subscription Plan" },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 relative">
      
      {/* Toast Notification */}
      <div className={`fixed top-20 right-6 z-50 transition-all duration-500 transform ${showToast ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <div className="bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 border border-slate-700">
          <CheckCircle2 size={20} className="text-teal-400" />
          <div>
            <h4 className="font-bold text-sm">Settings Saved</h4>
            <p className="text-xs text-slate-400">Hospital configuration updated.</p>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Hospital Settings <Settings className="text-teal-600" size={24} />
          </h1>
          <p className="text-sm text-slate-500 mt-1">Manage organization details, integration preferences, and billing.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-all shadow-sm disabled:opacity-70"
        >
          {isSaving ? <Loader2 size={16} className="animate-spin" /> : null}
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: Interactive Navigation */}
        <div className="md:col-span-1 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-200 ${
                  isActive 
                    ? "bg-white border border-teal-500 text-teal-700 shadow-sm" 
                    : "bg-transparent text-slate-600 hover:bg-slate-100 border border-transparent"
                }`}
              >
                <Icon size={18} className={isActive ? "text-teal-600" : "text-slate-400"} /> 
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right Column: Dynamic Content based on Tab */}
        <div className="md:col-span-2 space-y-6">
          
          {/* TAB 1: Profile */}
          {activeTab === "Profile" && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100">Organization Information</h3>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 bg-teal-50 border-2 border-dashed border-teal-200 rounded-2xl flex flex-col items-center justify-center text-teal-600 cursor-pointer hover:bg-teal-100 transition-colors">
                  <Building size={32} className="mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Upload Logo</span>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Hospital / Clinic Name</label>
                  <input type="text" defaultValue="All India Institute of Ayurveda" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:border-teal-500 outline-none transition-all text-slate-800 font-medium" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1 flex items-center gap-1"><MapPin size={14} className="text-slate-400"/> Location</label>
                  <input type="text" defaultValue="New Delhi, India" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-teal-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1 flex items-center gap-1"><Phone size={14} className="text-slate-400"/> Contact</label>
                  <input type="text" defaultValue="+91 11 2685 8500" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:border-teal-500" />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Staff Management */}
          {activeTab === "Staff" && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800">Staff Management</h3>
                <button className="flex items-center gap-1 text-sm bg-teal-50 text-teal-700 px-3 py-1.5 rounded-lg font-medium hover:bg-teal-100"><Plus size={16}/> Add User</button>
              </div>
              <div className="space-y-3">
                {["Dr. Admin (CMO)", "Dr. Rajesh (Ayurveda)", "Dr. Sameer (Unani)"].map((staff, i) => (
                  <div key={i} className="flex justify-between items-center p-3 border border-slate-100 rounded-lg hover:bg-slate-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs">{staff.charAt(0)}</div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{staff}</p>
                        <p className="text-xs text-slate-500">{i === 0 ? "Admin Access" : "Practitioner Access"}</p>
                      </div>
                    </div>
                    <button className="text-xs font-semibold text-teal-600 hover:underline">Edit</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Integrations (Your System Config) */}
          {activeTab === "Integrations" && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100">NAMASTE Engine Configuration</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Auto-Approve High Confidence Mappings</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Automatically accept ICD-11 codes if AI confidence is &gt; 95%.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">FHIR Export Format</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Generate R4 compliant FHIR resources for clinical notes.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Security */}
          {activeTab === "Security" && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300">
               <h3 className="text-lg font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100">Security & Authentication</h3>
               <div className="space-y-4">
                 <div className="p-4 border border-slate-100 rounded-xl">
                   <div className="flex items-center gap-2 mb-2 text-slate-800 font-bold"><Key size={16}/> Two-Factor Authentication (2FA)</div>
                   <p className="text-sm text-slate-500 mb-3">Require all hospital staff to use 2FA when logging into the NAMASTE EHR portal.</p>
                   <button className="text-sm font-semibold bg-slate-900 text-white px-4 py-2 rounded-lg">Enable 2FA</button>
                 </div>
               </div>
            </div>
          )}

          {/* TAB 5: Billing */}
          {activeTab === "Billing" && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300 flex flex-col items-center justify-center text-center py-12">
               <CreditCard size={48} className="text-slate-300 mb-4" />
               <h3 className="text-lg font-bold text-slate-800">Enterprise Plan (Government Sponsored)</h3>
               <p className="text-sm text-slate-500 max-w-sm mt-2">Your hospital is covered under the Ministry of Ayush central licensing. No billing required.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}