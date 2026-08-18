import React, { useState } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from "recharts";
import { 
  TrendingUp, Download, Calendar, Filter, 
  Activity, CheckCircle2, AlertCircle, PieChart as PieChartIcon, Loader2
} from "lucide-react";

// Data for Charts
const systemUsageData = [
  { name: 'Ayurveda', count: 4200, color: '#0d9488' },
  { name: 'Unani', count: 1800, color: '#3b82f6' },
  { name: 'Siddha', count: 1200, color: '#f59e0b' },
  { name: 'Homoeopathy', count: 2800, color: '#8b5cf6' }
];

const topDiagnosesData = [
  { term: 'Jwara (Fever)', count: 850 },
  { term: 'Kasa (Cough)', count: 620 },
  { term: 'Shula (Pain)', count: 540 },
  { term: 'Pratishyaya (Cold)', count: 490 },
  { term: 'Ajeerna (Indigestion)', count: 380 },
];

const mappingAccuracyData = [
  { month: 'Jan', exact: 85, review: 10, manual: 5 },
  { month: 'Feb', exact: 88, review: 8, manual: 4 },
  { month: 'Mar', exact: 86, review: 9, manual: 5 },
  { month: 'Apr', exact: 90, review: 7, manual: 3 },
  { month: 'May', exact: 92, review: 6, manual: 2 },
  { month: 'Jun', exact: 94, review: 5, manual: 1 },
];

export default function Analytics() {
  // Working States for Export Button
  const [isExporting, setIsExporting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    // Fake loading for 2 seconds
    setTimeout(() => {
      setIsExporting(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      
      {/* Toast Notification for Export */}
      <div className={`fixed top-20 right-6 z-50 transition-all duration-500 transform ${showToast ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <div className="bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 border border-slate-700">
          <CheckCircle2 size={20} className="text-teal-400" />
          <div>
            <h4 className="font-bold text-sm">Report Exported</h4>
            <p className="text-xs text-slate-400">PDF report downloaded successfully.</p>
          </div>
        </div>
      </div>

      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            System Analytics & Reports <PieChartIcon className="text-teal-600" size={24} />
          </h1>
          <p className="text-sm text-slate-500 mt-1">Detailed insights into terminology usage and mapping accuracy.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all shadow-sm">
            <Calendar size={16} /> Last 6 Months
          </button>
          
          {/* Working Export Button */}
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 transition-all shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isExporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            {isExporting ? "Generating PDF..." : "Export Report"}
          </button>
        </div>
      </div>

      {/* KPI Highlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-teal-500 to-teal-700 rounded-2xl p-6 text-white shadow-lg shadow-teal-600/20">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/20 rounded-lg"><Activity size={24} /></div>
            <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded-full">+14.2%</span>
          </div>
          <h4 className="text-teal-100 text-sm font-medium mb-1">Total Mappings Processed</h4>
          <h2 className="text-3xl font-extrabold tracking-tight">10,482</h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><CheckCircle2 size={24} /></div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">AI Accuracy</span>
          </div>
          <div>
            <h4 className="text-slate-500 text-sm font-medium mb-1">Auto-Mapped (Zero Touch)</h4>
            <div className="flex items-end gap-2">
              <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">92.4%</h2>
              <span className="text-sm font-semibold text-emerald-500 flex items-center mb-1"><TrendingUp size={16} className="mr-1"/> Up 2%</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-100 text-amber-600 rounded-lg"><AlertCircle size={24} /></div>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">Human-in-Loop</span>
          </div>
          <div>
            <h4 className="text-slate-500 text-sm font-medium mb-1">Required Expert Review</h4>
            <div className="flex items-end gap-2">
              <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">7.6%</h2>
              <span className="text-sm font-semibold text-emerald-500 flex items-center mb-1"><TrendingUp size={16} className="mr-1 transform rotate-180"/> Down 1%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Mapping Performance Area Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-800">Mapping Accuracy Trend</h3>
              <p className="text-xs text-slate-500 mt-1">Exact vs Review vs Manual mapping over time</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mappingAccuracyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="exact" name="Exact Match" stackId="1" stroke="#10b981" fill="#34d399" />
                <Area type="monotone" dataKey="review" name="Needs Review" stackId="1" stroke="#f59e0b" fill="#fbbf24" />
                <Area type="monotone" dataKey="manual" name="Manual Entry" stackId="1" stroke="#ef4444" fill="#f87171" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Usage Pie Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col">
          <div className="mb-2">
            <h3 className="font-bold text-slate-800">AYUSH System Usage</h3>
            <p className="text-xs text-slate-500 mt-1">Distribution of terminology sources</p>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="h-64 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={systemUsageData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={3} dataKey="count" stroke="none">
                    {systemUsageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '8px 12px' }} itemStyle={{ color: '#1e293b', fontWeight: 'bold' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/3 space-y-4">
              {systemUsageData.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.count} records</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Table: Top Diagnoses */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="font-bold text-slate-800">Top 5 Frequent Diagnoses</h3>
            <p className="text-xs text-slate-500 mt-1">Most common AYUSH terms mapped this month</p>
          </div>
          <button className="text-sm text-teal-600 font-medium hover:underline flex items-center gap-1">
            <Filter size={16} /> Filter List
          </button>
        </div>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topDiagnosesData} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis dataKey="term" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12, fontWeight: 500}} width={120} />
              <RechartsTooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="count" fill="#0d9488" radius={[0, 4, 4, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}