import React, { useState } from "react";
import { 
  Stethoscope, User, Activity, CheckCircle2, 
  Wand2, Save, FileText, Loader2
} from "lucide-react";

export default function Clinical() {
  const initialForm = {
    patientId: "P-1042",
    patientName: "Rahul Sharma",
    symptoms: "Patient complains of continuous body heat, weakness, and mild headache for 2 days.",
    ayushTerm: "",
    notes: ""
  };
  
  const [formData, setFormData] = useState(initialForm);
  const [mappingStatus, setMappingStatus] = useState("idle");
  const [mappedResult, setMappedResult] = useState(null);
  
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleMapDiagnosis = (e) => {
    e.preventDefault();
    if (!formData.ayushTerm) return;
    setMappingStatus("loading");
    
    setTimeout(() => {
      setMappedResult({
        namasteCode: "NAM-001",
        system: "Ayurveda",
        icd11Code: "MG26",
        icd11Concept: "Fever of other or unknown origin",
        confidence: "98%"
      });
      setMappingStatus("success");
    }, 1500);
  };

  const handleSaveRecord = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowToast(true);
      setFormData({...initialForm, ayushTerm: '', symptoms: '', notes: ''});
      setMappingStatus("idle");
      setMappedResult(null);
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      
      {/* Toast Notification */}
      <div className={`fixed top-20 right-6 z-50 transition-all duration-500 transform ${showToast ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <div className="bg-emerald-600 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 border border-emerald-500">
          <CheckCircle2 size={20} />
          <div>
            <h4 className="font-bold text-sm">Clinical Record Saved</h4>
            <p className="text-xs text-emerald-100">Patient EHR successfully updated.</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">New Clinical Encounter</h1>
          <p className="text-sm text-slate-500 mt-1">Record patient visit and map AYUSH diagnosis to standard ICD-11.</p>
        </div>
        <button 
          onClick={handleSaveRecord}
          disabled={isSaving || mappingStatus === 'loading'}
          className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {isSaving ? "Saving EHR..." : "Save Record"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
            <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-4 border-b border-slate-100 pb-3">
              <User size={18} className="text-teal-600" /> Patient Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Patient ID</label>
                <input type="text" value={formData.patientId} readOnly className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 font-mono" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
                <input type="text" value={formData.patientName} readOnly className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-medium" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
            <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-4 border-b border-slate-100 pb-3">
              <Activity size={18} className="text-teal-600" /> Clinical Assessment
            </h3>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Chief Complaints / Symptoms</label>
                <textarea 
                  rows="3" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all placeholder:text-slate-400"
                  value={formData.symptoms} onChange={(e) => setFormData({...formData, symptoms: e.target.value})}
                  placeholder="Describe patient's symptoms..."
                ></textarea>
              </div>
              <div className="p-5 bg-teal-50/50 border border-teal-100 rounded-xl space-y-3">
                <div>
                  <label className="block text-sm font-bold text-teal-900 mb-1 flex items-center justify-between">
                    <span>AYUSH Primary Diagnosis</span>
                    <span className="text-[10px] uppercase tracking-widest text-teal-600 bg-teal-100 px-2 py-0.5 rounded-full font-bold">Required</span>
                  </label>
                  <p className="text-xs text-teal-700/70 mb-2">Enter traditional terminology (e.g., Jwara, Kasa).</p>
                  <div className="flex gap-3">
                    <input 
                      type="text" className="flex-1 px-4 py-3 bg-white border border-teal-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 outline-none transition-all text-slate-800 font-medium shadow-sm"
                      placeholder="e.g., Jwara" value={formData.ayushTerm} onChange={(e) => setFormData({...formData, ayushTerm: e.target.value})}
                    />
                    <button 
                      onClick={handleMapDiagnosis} disabled={!formData.ayushTerm || mappingStatus === 'loading'}
                      className="px-6 py-3 bg-teal-600 text-white rounded-lg text-sm font-bold hover:bg-teal-700 transition-all shadow-md shadow-teal-500/20 flex items-center gap-2 disabled:opacity-50"
                    >
                      {mappingStatus === 'loading' ? <Loader2 size={18} className="animate-spin" /> : <Wand2 size={18} />}
                      Run Mapping
                    </button>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Prescription & Notes</label>
                <textarea 
                  rows="3" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none"
                  placeholder="Enter medicines, regimen..." value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})}
                ></textarea>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Engine View */}
        <div className="lg:col-span-1">
          <div className="bg-[#0A0F1C] border border-slate-800 rounded-2xl shadow-xl overflow-hidden sticky top-24">
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-[#111827]">
              <div className="flex items-center gap-2">
                <Stethoscope size={18} className="text-teal-400" />
                <h3 className="font-bold text-white">NAMASTE Engine</h3>
              </div>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
            <div className="p-5 space-y-6 min-h-[350px]">
              {mappingStatus === 'idle' && (
                <div className="flex flex-col items-center justify-center h-full text-center mt-16 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700"><FileText size={20} className="text-slate-500" /></div>
                  <p className="text-sm text-slate-400 font-medium">Waiting for diagnosis input...</p>
                </div>
              )}
              {mappingStatus === 'loading' && (
                <div className="flex flex-col items-center justify-center h-full text-center mt-12 space-y-4">
                  <Loader2 size={32} className="text-teal-400 animate-spin" />
                  <div className="space-y-1"><p className="text-sm font-semibold text-slate-200">Analyzing Terminology</p></div>
                </div>
              )}
              {mappingStatus === 'success' && mappedResult && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold uppercase tracking-wider mb-4 border-b border-slate-800 pb-2"><CheckCircle2 size={16} /> Match Found</div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Source Term</p>
                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                      <p className="text-slate-200 font-medium">{formData.ayushTerm}</p>
                      <p className="text-xs text-slate-400 mt-1 font-mono">{mappedResult.namasteCode} • {mappedResult.system}</p>
                    </div>
                  </div>
                  <div className="flex justify-center text-slate-600 py-1">↓</div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-teal-500 uppercase font-bold">ICD-11</p>
                    <div className="bg-teal-500/10 p-3 rounded-lg border border-teal-500/30">
                      <p className="text-teal-100 font-bold text-lg mb-1">{mappedResult.icd11Code}</p>
                      <p className="text-sm text-teal-200/80">{mappedResult.icd11Concept}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}