import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, Users, Stethoscope, Search, 
  CheckCircle, BarChart2, Code, Building, Bell, Settings, LogOut
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("namaste_auth"); // Clear login state
    navigate("/login"); // Redirect to login page
  };

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={18} strokeWidth={2.5} /> },
    { name: "Patients", path: "/patients", icon: <Users size={18} strokeWidth={2.5} /> },
    { name: "Clinical", path: "/clinical", icon: <Stethoscope size={18} strokeWidth={2.5} /> },
    { name: "NAMASTE Terminology", path: "/terminology", icon: <Search size={18} strokeWidth={2.5} /> },
    { name: "Verification", path: "/verification", icon: <CheckCircle size={18} strokeWidth={2.5} /> },
    { name: "Analytics", path: "/analytics", icon: <BarChart2 size={18} strokeWidth={2.5} /> },
    { name: "Developer / API", path: "/developer", icon: <Code size={18} strokeWidth={2.5} /> },
    { name: "Hospital", path: "/hospital", icon: <Building size={18} strokeWidth={2.5} /> },
    { name: "Notifications", path: "/notifications", icon: <Bell size={18} strokeWidth={2.5} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={18} strokeWidth={2.5} /> },
  ];

  return (
    <div className="w-64 h-screen bg-[#0A0F1C] text-slate-400 flex flex-col fixed border-r border-slate-800/60 z-20">
      
      <div className="h-16 flex items-center px-6 border-b border-slate-800/60">
        <h1 className="text-xl flex items-center">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300 font-extrabold tracking-tight">NAMASTE</span>
          <span className="text-white font-light tracking-[0.2em] ml-2 text-sm mt-0.5">EHR</span>
        </h1>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 scrollbar-hide">
        <div className="px-3 mb-2 text-[10px] uppercase tracking-wider font-semibold text-slate-500">Main Menu</div>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path));
          return (
            <Link 
              key={item.name} 
              to={item.path} 
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group ${
                isActive ? "bg-teal-500/10 text-teal-400 font-medium" : "hover:bg-slate-800/50 hover:text-slate-100 font-medium"
              }`}
            >
              <div className={`${isActive ? "text-teal-400" : "text-slate-500 group-hover:text-slate-300"}`}>
                {item.icon}
              </div>
              <span className="text-[13px] tracking-wide">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800/60 bg-[#0d1324]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-teal-500/20">
              DR
            </div>
            <div className="flex flex-col">
              <span className="text-[13px] text-white font-semibold tracking-wide">Dr. Admin</span>
              <span className="text-[10px] text-emerald-400 font-medium">Online</span>
            </div>
          </div>
          
          {/* Logout Button */}
          <button 
            onClick={handleLogout} 
            className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" 
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
      
    </div>
  );
}