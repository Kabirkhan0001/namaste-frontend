import React, { useState } from "react";
import { Search, BookOpen, CheckCircle2, AlertCircle, ArrowRight, ChevronRight, Settings2, X, Loader2 } from "lucide-react";

const initialTerms = [
  { id: "NAM-001", term: "Jwara", system: "Ayurveda", description: "Elevated body temperature, similar to fever.", icd11Code: "MG26", status: "Mapped" },
  { id: "NAM-002", term: "Kasa", system: "Ayurveda", description: "Cough issues related to respiratory system.", icd11Code: "MD41", status: "Mapped" },
  { id: "NAM-003", term: "Humma", system: "Unani", description: "Feverish conditions in Unani medicine.", icd11Code: "MG26", status: "Review" },
  { id: "NAM-004", term: "Shula", system: "Ayurveda", description: "Pain or colic, especially in the abdomen.", icd11Code: "ME05", status: "Mapped" },
];

export default function Terminology() {
  const [terminologies, setTerminologies] = useState(initialTerms);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const filteredData = terminologies.filter(item => 
    item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddTerm = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      const newTerm = {
        id: `NAM-00${terminologies.length + 1}`,
        term: e.target.termName.value,
        system: e.target.system.value,
        description: e.target.desc.value,
        icd11Code: "Pending",
        status: "Unmapped"
      };
      setTerminologies([newTerm, ...terminologies]);
      setIsSaving(false);
      setIsDrawerOpen(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 relative overflow-hidden">
      
      {/* Toast Notification */}
      <div className={`fixed top-20 right-6 z-50 transition-all duration-500 transform ${showToast ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <div className="bg-emerald-600 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3">
          <CheckCircle2 size={20} />
          <div>
            <h4 className="font-bold text-sm">Term Added</h4>
            <p className="text-xs text-emerald-100">Successfully added to NAMASTE database.</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">NAMASTE Terminology Engine</h1>
          <p className="text-sm text-slate-500 mt-1">Search, map, and standardize AYUSH terminologies to ICD-11 codes.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 shadow-sm">
            <Settings2 size={16} /> Mapping Settings
          </button>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 shadow-sm"
          >
            <BookOpen size={16} /> Add New Term
          </button>
        </div>
      </div>

      {/* Search Input Box */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center"><Search className="h-6 w-6 text-slate-400" /></div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-lg focus:ring-2 focus:border-teal-500 outline-none"
            placeholder="Search by AYUSH term (e.g., 'Jwara')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Table / List */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <div key={item.id} className="p-6 hover:bg-slate-50 transition-colors group flex items-center justify-between cursor-pointer">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-lg font-bold text-slate-900">{item.term}</h4>
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold tracking-wider uppercase bg-blue-50 text-blue-700 border border-blue-100">{item.system}</span>
                  </div>
                  <p className="text-sm text-slate-500 pr-8">{item.description}</p>
                </div>
                <div className="px-8 text-slate-300 flex flex-col items-center">
                  <span className="text-[10px] font-semibold uppercase text-slate-400 mb-1">Maps To</span>
                  <ArrowRight size={24} />
                </div>
                <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-center group-hover:bg-teal-50/30 transition-all">
                  <div>
                    <h4 className="font-bold text-slate-800 font-mono text-sm mb-1">{item.icd11Code}</h4>
                    {item.status === "Mapped" ? (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full inline-flex"><CheckCircle2 size={12} /> Mapped</span>
                    ) : item.status === "Review" ? (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full inline-flex"><AlertCircle size={12} /> Review</span>
                    ) : (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded-full inline-flex">Unmapped</span>
                    )}
                  </div>
                  <ChevronRight className="text-slate-400 group-hover:text-teal-600" size={20} />
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-slate-500 font-medium">No terminologies found matching "{searchQuery}"</div>
          )}
        </div>
      </div>

      {/* Drawer for Add Term */}
      {isDrawerOpen && <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40" onClick={() => setIsDrawerOpen(false)}></div>}
      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 flex flex-col ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800">Add Terminology</h2>
          <button onClick={() => setIsDrawerOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full"><X size={20}/></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <form id="termForm" onSubmit={handleAddTerm} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-1 text-slate-700">Term Name *</label>
              <input name="termName" required type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:border-teal-500 focus:bg-white outline-none" placeholder="e.g. Vata" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-slate-700">System *</label>
              <select name="system" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:border-teal-500 focus:bg-white outline-none">
                <option>Ayurveda</option><option>Unani</option><option>Siddha</option><option>Homoeopathy</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-slate-700">Description</label>
              <textarea name="desc" rows="4" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:border-teal-500 focus:bg-white outline-none" placeholder="Clinical definition..."></textarea>
            </div>
          </form>
        </div>
        <div className="p-4 border-t flex gap-3 bg-slate-50">
          <button onClick={() => setIsDrawerOpen(false)} type="button" className="flex-1 px-4 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-50">Cancel</button>
          <button type="submit" form="termForm" disabled={isSaving} className="flex-1 px-4 py-2.5 bg-teal-600 text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-teal-700 disabled:opacity-70">
            {isSaving ? <Loader2 size={16} className="animate-spin" /> : "Save Term"}
          </button>
        </div>
      </div>

    </div>
  );
}