import React, { useState } from "react";
import { 
  Search, Plus, Filter, MoreHorizontal, 
  User, Calendar, FileText, ArrowRight, X, CheckCircle2, Loader2
} from "lucide-react";

// Dummy Patient Data
const initialPatients = [
  { id: "P-1042", name: "Rahul Sharma", age: 34, gender: "M", lastVisit: "2026-08-17", diagnosis: "Jwara (Fever)", status: "Active" },
  { id: "P-1043", name: "Priya Patel", age: 28, gender: "F", lastVisit: "2026-08-16", diagnosis: "Kasa (Cough)", status: "Discharged" },
  { id: "P-1044", name: "Aman Gupta", age: 46, gender: "M", lastVisit: "2026-08-15", diagnosis: "Shula (Pain)", status: "Follow-up" },
  { id: "P-1045", name: "Sneha Reddy", age: 31, gender: "F", lastVisit: "2026-08-17", diagnosis: "Humma", status: "Active" },
];

export default function Patients() {
  const [patients, setPatients] = useState(initialPatients);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  
  // States for our new interactive UI
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const filters = ["All", "Active", "Follow-up", "Discharged"];

  // Filter Logic
  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          patient.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "All" || patient.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  // Fake Save Function to show UI Magic
  const handleRegisterPatient = (e) => {
    e.preventDefault();
    setIsSaving(true);

    // Simulate backend loading for 1.5s
    setTimeout(() => {
      setIsSaving(false);
      setIsDrawerOpen(false);
      setShowToast(true);
      
      // Add a dummy new patient to the top of the list
      const newPatient = {
        id: `P-${Math.floor(1000 + Math.random() * 9000)}`,
        name: e.target.patientName.value || "New Patient",
        age: e.target.age.value || 30,
        gender: e.target.gender.value || "M",
        lastVisit: "Just now",
        diagnosis: "Pending Assessment",
        status: "Active"
      };
      setPatients([newPatient, ...patients]);

      // Hide toast after 3 seconds
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative overflow-hidden">
      
      {/* --- TOAST NOTIFICATION (Appears on top right) --- */}
      <div className={`fixed top-20 right-6 z-50 transition-all duration-500 transform ${showToast ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <div className="bg-emerald-600 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 border border-emerald-500">
          <CheckCircle2 size={20} />
          <div>
            <h4 className="font-bold text-sm">Success</h4>
            <p className="text-xs text-emerald-100">Patient registered successfully.</p>
          </div>
        </div>
      </div>

      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Patient Directory</h1>
          <p className="text-sm text-slate-500 mt-1">Manage patient records, clinical encounters, and EHRs.</p>
        </div>
        <button 
          onClick={() => setIsDrawerOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 transition-all shadow-sm shadow-teal-500/20 active:scale-95"
        >
          <Plus size={18} />
          Register Patient
        </button>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all placeholder:text-slate-400 bg-slate-50"
            placeholder="Search by patient name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <div className="flex items-center gap-1 text-slate-400 mr-2">
            <Filter size={16} />
            <span className="text-xs font-semibold uppercase tracking-wider">Filter</span>
          </div>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeFilter === filter 
                  ? "bg-slate-800 text-white shadow-sm" 
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Patients Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="px-6 py-4">Patient Info</th>
                <th className="px-6 py-4">ID & Demographics</th>
                <th className="px-6 py-4">Primary Diagnosis</th>
                <th className="px-6 py-4">Last Visit</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-50 to-emerald-50 flex items-center justify-center text-teal-600 font-bold border border-teal-100 shadow-sm">
                        {patient.name.charAt(0)}
                      </div>
                      <div className="font-bold text-slate-800 group-hover:text-teal-600 transition-colors">
                        {patient.name}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-mono text-slate-600 font-medium">{patient.id}</div>
                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <User size={12} /> {patient.age} yrs • {patient.gender}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                      <FileText size={14} className="text-slate-400" /> {patient.diagnosis}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Calendar size={14} className="text-slate-400" /> {patient.lastVisit}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                      ${patient.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                        patient.status === 'Follow-up' ? 'bg-amber-100 text-amber-700' : 
                        'bg-slate-100 text-slate-600'}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors" title="View EHR">
                      <ArrowRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- SLIDE OUT DRAWER (New Patient Registration) --- */}
      {/* Background Overlay */}
      {isDrawerOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsDrawerOpen(false)}
        ></div>
      )}

      {/* Drawer Panel */}
      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Register New Patient</h2>
            <p className="text-xs text-slate-500">Enter demographic and initial details.</p>
          </div>
          <button 
            onClick={() => setIsDrawerOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Body (Form) */}
        <div className="flex-1 overflow-y-auto p-6">
          <form id="registerForm" onSubmit={handleRegisterPatient} className="space-y-5">
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name *</label>
              <input type="text" name="patientName" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none text-sm" placeholder="e.g. Ramesh Kumar" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Age *</label>
                <input type="number" name="age" required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none text-sm" placeholder="Years" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Gender *</label>
                <select name="gender" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none text-sm bg-white">
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                  <option value="O">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Contact Number</label>
              <input type="tel" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none text-sm" placeholder="+91" />
            </div>

            <div className="pt-4 border-t border-slate-100">
              <label className="block text-sm font-semibold text-slate-700 mb-1">Initial Observations (Optional)</label>
              <textarea rows="3" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none text-sm" placeholder="Any known allergies or immediate symptoms..."></textarea>
            </div>
          </form>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3">
          <button 
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            className="flex-1 px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 transition-all"
          >
            Cancel
          </button>
          <button 
            type="submit"
            form="registerForm"
            disabled={isSaving}
            className="flex-1 px-4 py-2.5 bg-teal-600 text-white rounded-lg text-sm font-bold hover:bg-teal-700 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : "Save Patient"}
          </button>
        </div>

      </div>

    </div>
  );
}