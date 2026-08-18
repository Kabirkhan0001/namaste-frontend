import Sidebar from "./Sidebar";

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar fixed hai, isliye w-64 di hai */}
      <Sidebar />
      
      {/* Main Content Area - Sidebar ki width (64 = 16rem) chhod kar baaki jagah lega */}
      <div className="ml-64 flex-1 flex flex-col">
        {/* Top Header/Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10">
          <h2 className="text-lg font-semibold text-slate-800">Ministry of Ayush Integration</h2>
          <div className="text-sm text-slate-500">
            System Status: <span className="text-teal-500 font-medium">● Online</span>
          </div>
        </header>

        {/* Page Content goes here */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}