import React, { useState } from "react";
import { Bell, CheckCircle2, AlertTriangle, FileText, Check } from "lucide-react";

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    { id: 1, title: "New Patient Assigned", desc: "Patient P-1045 has been assigned to your queue.", time: "10 mins ago", type: "info", isRead: false },
    { id: 2, title: "Mapping Engine Update", desc: "NAMASTE Engine v2.0.4 has been successfully deployed.", time: "1 hour ago", type: "success", isRead: false },
    { id: 3, title: "Review Required", desc: "3 mappings flagged by AI need human validation.", time: "2 hours ago", type: "warning", isRead: true },
    { id: 4, title: "API Usage Limit", desc: "You have consumed 80% of your daily API limit.", time: "1 day ago", type: "warning", isRead: true },
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Notifications <Bell className="text-teal-600" size={24} />
          </h1>
          <p className="text-sm text-slate-500 mt-1">Stay updated with system alerts and patient activities.</p>
        </div>
        <button 
          onClick={markAllRead}
          className="text-sm font-medium text-teal-600 hover:text-teal-700 bg-teal-50 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          <Check size={16} /> Mark all as read
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {notifications.map((note) => (
            <div 
              key={note.id} 
              onClick={() => markAsRead(note.id)}
              className={`p-5 flex gap-4 transition-colors cursor-pointer hover:bg-slate-50 ${note.isRead ? 'bg-white opacity-70' : 'bg-teal-50/30'}`}
            >
              {/* Icons */}
              <div className="shrink-0 mt-1">
                {note.type === 'success' ? <CheckCircle2 className="text-emerald-500" size={20} /> :
                 note.type === 'warning' ? <AlertTriangle className="text-amber-500" size={20} /> :
                 <FileText className="text-blue-500" size={20} />}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className={`text-sm ${note.isRead ? 'font-medium text-slate-700' : 'font-bold text-slate-900'}`}>
                    {note.title}
                  </h4>
                  <span className="text-xs text-slate-400 whitespace-nowrap ml-4">{note.time}</span>
                </div>
                <p className="text-sm text-slate-500">{note.desc}</p>
              </div>

              {/* Unread dot */}
              {!note.isRead && (
                <div className="w-2.5 h-2.5 bg-teal-500 rounded-full mt-2 shrink-0"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}