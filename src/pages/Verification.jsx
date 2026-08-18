import React, { useState } from "react";
import { CheckCircle, XCircle, AlertTriangle, ArrowRight, ShieldCheck, Search } from "lucide-react";

const initialPendingMappings = [
  {
    id: "MAP-8092",
    ayushTerm: "Siddha-Vatha",
    system: "Siddha",
    description: "Rheumatic or neurological disorders.",
    suggestedIcdCode: "MB44.Z",
    suggestedIcdConcept: "Disorders of the nervous system, unspecified",
    confidence: "65%",
    flagReason: "Low confidence score. Multiple matches."
  },
  {
    id: "MAP-8093",
    ayushTerm: "Visham Jwara",
    system: "Ayurveda",
    description: "Irregular fever, often correlated with Malaria.",
    suggestedIcdCode: "1F4Z",
    suggestedIcdConcept: "Malaria, unspecified",
    confidence: "82%",
    flagReason: "Semantic match found, needs validation."
  },
  {
    id: "MAP-8094",
    ayushTerm: "Nazla",
    system: "Unani",
    description: "Catarrh or cold.",
    suggestedIcdCode: "CA00",
    suggestedIcdConcept: "Acute nasopharyngitis",
    confidence: "78%",
    flagReason: "Needs disambiguation from allergic rhinitis."
  }
];

export default function Verification() {
  const [activeTab, setActiveTab] = useState("Pending");
  const [pendingItems, setPendingItems] = useState(initialPendingMappings);
  const [toastMsg, setToastMsg] = useState(null);

  const handleAction = (id, actionType) => {
    // Remove from UI list
    setPendingItems(pendingItems.filter(item => item.id !== id));
    
    // Show Toast
    setToastMsg(actionType);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      
      {/* Dynamic Toast Notification */}
      <div className={`fixed top-20 right-6 z-50 transition-all duration-500 transform ${toastMsg ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <div className={`text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 border ${toastMsg === 'Approve' ? 'bg-emerald-600 border-emerald-500' : 'bg-red-600 border-red-500'}`}>
          {toastMsg === 'Approve' ? <CheckCircle size={20} /> : <XCircle size={20} />}
          <div>
            <h4 className="font-bold text-sm">Mapping {toastMsg}d</h4>
            <p className="text-xs opacity-90">The record has been updated successfully.</p>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            Mapping Verification <ShieldCheck className="text-teal-600" size={24} />
          </h1>
          <p className="text-sm text-slate-500 mt-1">Human-in-the-loop review for AI-generated terminology mappings.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-amber-50 border border-amber-200 px-4 py-2 rounded-lg text-center">
            <span className="block text-xl font-bold text-amber-700">{pendingItems.length}</span>
            <span className="text-[10px] uppercase font-bold text-amber-600 tracking-wider">Pending</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex bg-slate-100 p-1 rounded-lg w-full md:w-auto">
          {["Pending", "Verified", "Rejected"].map((tab) => (
            <button
              key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 md:w-32 py-2 rounded-md text-sm font-semibold transition-all ${activeTab === tab ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Search className="h-4 w-4 text-slate-400" /></div>
          <input type="text" className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 outline-none focus:ring-2 focus:border-teal-500" placeholder="Search mappings..." />
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-4">
        {activeTab === "Pending" ? (
          pendingItems.length > 0 ? (
            pendingItems.map((item) => (
              <div key={item.id} className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col lg:flex-row gap-6 items-start lg:items-center hover:border-teal-200 transition-colors">
                
                {/* Source */}
                <div className="flex-1 w-full border border-slate-100 bg-slate-50 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Source: NAMASTE</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700">{item.system}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{item.ayushTerm}</h3>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>

                <div className="flex flex-col items-center justify-center px-4 w-full lg:w-auto">
                  <div className="bg-amber-100 text-amber-700 p-2 rounded-full mb-2"><AlertTriangle size={20} /></div>
                  <ArrowRight className="text-slate-300 hidden lg:block" size={24} />
                </div>

                {/* Target */}
                <div className="flex-1 w-full border border-teal-100 bg-teal-50/30 rounded-xl p-4 relative">
                  <div className="absolute top-4 right-4 bg-white border border-slate-200 shadow-sm px-2.5 py-1 rounded-md flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">AI Confidence</span>
                    <span className="text-sm font-extrabold text-amber-600">{item.confidence}</span>
                  </div>
                  <div className="mb-2"><span className="text-[10px] font-bold uppercase tracking-wider text-teal-600">Suggested Target: ICD-11</span></div>
                  <h3 className="text-lg font-mono font-bold text-slate-800 mb-1">{item.suggestedIcdCode}</h3>
                  <p className="text-sm text-slate-700 font-medium mb-3">{item.suggestedIcdConcept}</p>
                  <div className="text-xs text-amber-700 bg-amber-50 p-2 rounded border border-amber-100/50 flex gap-2">
                    <AlertTriangle size={14} className="shrink-0 mt-0.5" /><span>{item.flagReason}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-row lg:flex-col gap-2 w-full lg:w-32">
                  <button onClick={() => handleAction(item.id, 'Approve')} className="w-full py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-1 hover:bg-emerald-700 shadow-sm"><CheckCircle size={16}/> Approve</button>
                  <button onClick={() => handleAction(item.id, 'Reject')} className="w-full py-2 bg-white border border-red-200 text-red-600 rounded-lg text-sm font-bold flex items-center justify-center gap-1 hover:bg-red-50 shadow-sm"><XCircle size={16}/> Reject</button>
                </div>

              </div>
            ))
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-12 text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4"><ShieldCheck size={32} /></div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">All Caught Up!</h3>
              <p className="text-slate-500">There are no terminology mappings pending your review.</p>
            </div>
          )
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-12 text-center text-slate-500">
            The {activeTab} mapping history will be displayed here.
          </div>
        )}
      </div>

    </div>
  );
}