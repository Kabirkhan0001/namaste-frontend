import React from "react";
import { 
  Users, Activity, FileText, CheckCircle, 
  ArrowUpRight, Clock, MoreVertical, TrendingUp 
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from "recharts";

// Dummy Data for Graph
const mappingData = [
  { name: 'Jan', mapped: 400, pending: 240 },
  { name: 'Feb', mapped: 300, pending: 139 },
  { name: 'Mar', mapped: 520, pending: 280 },
  { name: 'Apr', mapped: 750, pending: 390 },
  { name: 'May', mapped: 680, pending: 190 },
  { name: 'Jun', mapped: 850, pending: 210 },
];

// Dummy Data for Recent Patients
const recentPatients = [
  { id: "P-1042", name: "Rahul Sharma", age: 34, diagnosis: "Jwara (Fever)", status: "Active", time: "10 mins ago" },
  { id: "P-1043", name: "Priya Patel", age: 28, diagnosis: "Kasa (Cough)", status: "Discharged", time: "1 hr ago" },
  { id: "P-1044", name: "Aman Gupta", age: 46, diagnosis: "Shula (Pain)", status: "Follow-up", time: "2 hrs ago" },
  { id: "P-1045", name: "Sneha Reddy", age: 31, diagnosis: "Humma", status: "Active", time: "4 hrs ago" },
];

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* Dashboard Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Overview Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back, Dr. Admin. Here is today's summary.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
          <Clock size={16} className="text-teal-500" />
          <span>Last updated: Just now</span>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Patients" 
          value="1,248" 
          trend="+12%" 
          trendUp={true} 
          icon={<Users size={24} className="text-blue-600" />} 
          bg="bg-blue-50" 
        />
        <StatCard 
          title="Today's Visits" 
          value="42" 
          trend="+5%" 
          trendUp={true} 
          icon={<Activity size={24} className="text-emerald-600" />} 
          bg="bg-emerald-50" 
        />
        <StatCard 
          title="AYUSH Diagnoses" 
          value="315" 
          trend="-2%" 
          trendUp={false} 
          icon={<FileText size={24} className="text-indigo-600" />} 
          bg="bg-indigo-50" 
        />
        <StatCard 
          title="ICD-11 Mappings" 
          value="287" 
          trend="+18%" 
          trendUp={true} 
          icon={<CheckCircle size={24} className="text-teal-600" />} 
          bg="bg-teal-50" 
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Column: Analytics Chart (Takes 2/3 space) */}
        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-800">Terminology Mappings</h3>
              <p className="text-xs text-slate-500 mt-1">AYUSH to ICD-11 successful vs pending mappings</p>
            </div>
            <button className="flex items-center gap-1 text-sm text-teal-600 font-medium hover:bg-teal-50 px-3 py-1.5 rounded-md transition-colors">
              <TrendingUp size={16} /> View Report
            </button>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mappingData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMapped" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="pending" stroke="#94a3b8" strokeWidth={2} fillOpacity={1} fill="url(#colorPending)" />
                <Area type="monotone" dataKey="mapped" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorMapped)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Recent Patients Table (Takes 1/3 space) */}
        <div className="xl:col-span-1 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
            <h3 className="font-bold text-slate-800">Recent Patients</h3>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <MoreVertical size={18} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            <div className="divide-y divide-slate-100">
              {recentPatients.map((patient) => (
                <div key={patient.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group cursor-pointer">
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm border border-slate-200">
                      {patient.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 group-hover:text-teal-600 transition-colors">{patient.name}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">{patient.diagnosis}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mb-1
                      ${patient.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                        patient.status === 'Follow-up' ? 'bg-amber-100 text-amber-700' : 
                        'bg-slate-100 text-slate-600'}`}>
                      {patient.status}
                    </span>
                    <p className="text-[10px] text-slate-400">{patient.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50 text-center">
            <button className="text-sm text-teal-600 font-semibold hover:text-teal-700 flex items-center justify-center gap-1 w-full">
              View All Patients <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

// Reusable Sub-component for Stats Cards
function StatCard({ title, value, trend, trendUp, icon, bg }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${bg} group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
          {trendUp ? <TrendingUp size={12} /> : <Activity size={12} />}
          {trend}
        </div>
      </div>
      <div>
        <h4 className="text-slate-500 text-sm font-medium mb-1">{title}</h4>
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">{value}</h2>
      </div>
    </div>
  );
}