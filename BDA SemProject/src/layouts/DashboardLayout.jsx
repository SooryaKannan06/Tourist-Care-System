import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Map, Navigation, BellRing, FileText, 
  Users, AlertTriangle, ShieldCheck, FileSearch, HelpCircle, 
  Settings, LogOut
} from 'lucide-react';

const DashboardLayout = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Live Map', href: '/quick-actions/heat-map', icon: Map },
    { name: 'Tourist Tracking', href: '/quick-actions/tourist-search', icon: Navigation },
    { name: 'Alerts & Incidents', href: '/alerts', icon: BellRing },
    { name: 'AI Insights', href: '/insights', icon: ShieldCheck },
    { name: 'Digital IDs', href: '/quick-actions/issue-id', icon: ShieldCheck },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0B1A3A] text-white flex flex-col">
        <div className="p-4 flex items-center gap-2 border-b border-slate-700/50">
          <ShieldCheck className="text-blue-400 w-8 h-8" />
          <div>
            <h1 className="font-bold text-lg leading-tight">SmartTourist</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">Safety Monitoring System</p>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-2">
            {navigation.map((item) => {
              const isActive = location.pathname.startsWith(item.href) && item.href !== '#';
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive || (location.pathname === '/' && item.name === 'Dashboard')
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {item.name}
                </Link>
              );
            })}

            <div className="mt-6 mb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Management
            </div>
            <Link to="/policies" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${location.pathname.includes('/policies') ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
              <FileText className="w-5 h-5 text-slate-400" />
              Policies
            </Link>

            <div className="mt-6 mb-2 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Reports & Complaints
            </div>
            <Link to="/view-fir" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${location.pathname.includes('/view-fir') ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
              <FileSearch className="w-5 h-5 text-slate-400" />
              View FIR
            </Link>
            <Link to="/e-fir/create" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${location.pathname.includes('/e-fir') ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
              <FileSearch className="w-5 h-5 text-slate-400" />
              e-FIR
            </Link>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-700/50">
          <div className="bg-red-950/40 border border-red-900/50 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-red-900/40 transition-colors">
            <div className="bg-red-500 rounded-full p-2">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-red-400 font-bold text-sm">Emergency SOS</p>
              <p className="text-slate-400 text-xs">Panic Button</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            {/* Context aware header title managed by pages */}
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
              <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px]">EN</span>
              English
            </div>
            
            <button className="relative p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
              <BellRing className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>

            <div className="flex items-center gap-3 border-l pl-6 border-slate-200">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                A
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold text-slate-700">Admin User</p>
                <p className="text-xs text-slate-500">Tourism Department</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto bg-slate-50/50 p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
