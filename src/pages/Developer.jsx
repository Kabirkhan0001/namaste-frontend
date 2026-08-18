import React, { useState } from "react";
import { 
  Terminal, Key, Copy, CheckCircle2, 
  BookOpen, Code2, Play, ExternalLink
} from "lucide-react";

const apiEndpoints = [
  {
    id: "search",
    method: "GET",
    path: "/api/v1/terminology/search",
    description: "Search for AYUSH terminologies and their ICD-11 mappings.",
    params: "?query=jwara&system=ayurveda",
    response: `{
  "status": "success",
  "data": [
    {
      "namaste_code": "NAM-001",
      "term": "Jwara",
      "system": "Ayurveda",
      "icd11_mapping": {
        "code": "MG26",
        "title": "Fever of other or unknown origin",
        "confidence_score": 0.98
      }
    }
  ]
}`
  },
  {
    id: "mapping",
    method: "POST",
    path: "/api/v1/clinical-records/map",
    description: "Submit a clinical record with AYUSH terms to get standardized FHIR/ICD-11 output.",
    params: "",
    response: `{
  "status": "success",
  "message": "Record mapped successfully",
  "fhir_resource": {
    "resourceType": "Condition",
    "code": {
      "coding": [
        {
          "system": "http://id.who.int/icd/release/11/mms",
          "code": "MD41",
          "display": "Cough"
        }
      ]
    }
  }
}`
  }
];

export default function Developer() {
  const [activeEndpoint, setActiveEndpoint] = useState(apiEndpoints[0]);
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const apiKey = "sk_live_namaste_8f92a3b1c4d5e6f7g8h9i0j";

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Developer & API Portal</h1>
          <p className="text-sm text-slate-500 mt-1">Integrate NAMASTE terminology mappings directly into external EHR systems.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all shadow-sm">
            <BookOpen size={16} /> Read Docs
          </button>
        </div>
      </div>

      {/* API Key Section */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center text-teal-600">
            <Key size={24} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Production API Key</h3>
            <div className="flex items-center gap-2 mt-1">
              <code className="px-3 py-1 bg-slate-100 text-slate-600 rounded-md font-mono text-sm tracking-wider">
                {showKey ? apiKey : "sk_live_namaste_•••••••••••••••••••••"}
              </code>
              <button 
                onClick={() => setShowKey(!showKey)}
                className="text-xs text-teal-600 font-semibold hover:underline"
              >
                {showKey ? "Hide" : "Reveal"}
              </button>
            </div>
          </div>
        </div>
        <button 
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-700 transition-all shadow-sm"
        >
          {copied ? <CheckCircle2 size={16} className="text-teal-400" /> : <Copy size={16} />}
          {copied ? "Copied!" : "Copy Key"}
        </button>
      </div>

      {/* API Explorer Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Endpoints List */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
            <Code2 size={18} className="text-slate-500" />
            <h3 className="font-bold text-slate-800">Endpoints</h3>
          </div>
          <div className="p-2 flex-1">
            {apiEndpoints.map((ep) => (
              <button
                key={ep.id}
                onClick={() => setActiveEndpoint(ep)}
                className={`w-full text-left p-3 rounded-lg mb-1 transition-all flex flex-col gap-1.5 ${
                  activeEndpoint.id === ep.id 
                    ? "bg-teal-50 border border-teal-100" 
                    : "hover:bg-slate-50 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                    ep.method === 'GET' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {ep.method}
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-700 truncate">
                    {ep.path}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-1">{ep.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Code Playground (Dark Theme) */}
        <div className="lg:col-span-2 bg-[#0A0F1C] rounded-2xl shadow-lg border border-slate-800 overflow-hidden flex flex-col font-mono text-sm">
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#111827] border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Terminal size={16} className="text-slate-400" />
              <span className="text-slate-300 text-xs font-semibold">API Request Simulator</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-600 hover:bg-red-400 transition-colors"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-slate-600 hover:bg-amber-400 transition-colors"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-slate-600 hover:bg-emerald-400 transition-colors"></div>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 flex-1 text-slate-300 overflow-y-auto space-y-6">
            
            {/* Request */}
            <div>
              <div className="flex items-center gap-2 mb-2 text-xs text-slate-500 uppercase tracking-widest font-sans font-bold">
                <Play size={12} className="text-teal-400" /> Request
              </div>
              <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/50 break-all">
                <span className={activeEndpoint.method === 'GET' ? 'text-blue-400' : 'text-emerald-400 font-bold'}>
                  {activeEndpoint.method}
                </span>
                <span className="text-white ml-2">https://api.namaste-ehr.gov.in{activeEndpoint.path}</span>
                <span className="text-amber-300">{activeEndpoint.params}</span>
                <br/>
                <span className="text-slate-500 mt-2 block">
                  Authorization: Bearer sk_live_namaste_...
                </span>
              </div>
            </div>

            {/* Response */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-widest font-sans font-bold">
                  <CheckCircle2 size={12} className="text-emerald-400" /> Response
                </div>
                <span className="text-[10px] font-sans bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded">200 OK</span>
              </div>
              <pre className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/50 overflow-x-auto text-emerald-300/90 leading-relaxed">
                {activeEndpoint.response}
              </pre>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}