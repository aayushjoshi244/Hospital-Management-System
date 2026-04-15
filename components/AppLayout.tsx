'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Search, Bell, User, Mail, Calendar as CalendarIcon, List, 
  PieChart as PieChartIcon, ChevronDown, MoveRight, X
} from 'lucide-react';
import { useAppContext } from '../app/context/AppContext';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { 
    notificationsOpen, setNotificationsOpen, 
    profileOpen, setProfileOpen,
    activePatientModal, setActivePatientModal
  } = useAppContext();

  // Navigation Items
  const navItems = [
    { path: '/', icon: PieChartIcon },
    { path: '/profile', icon: User },
    { path: '/messages', icon: Mail },
    { path: '/calendar', icon: CalendarIcon },
    { path: '/patients', icon: List },
  ];

  return (
    <div className="min-h-screen bg-[#f2f5fa] flex items-center justify-center p-2 sm:p-6 lg:p-8">
      {/* OVERLAYS & MODALS */}
      {notificationsOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm transition-opacity">
          <div className="w-80 h-full bg-white shadow-2xl p-6 relative">
            <button onClick={() => setNotificationsOpen(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100">
              <X className="w-5 h-5 text-gray-500" />
            </button>
            <h2 className="text-xl font-bold mb-6">Notifications</h2>
            <div className="flex flex-col gap-4">
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                 <p className="text-sm font-bold text-gray-900 mb-1">New Appointment Request</p>
                 <p className="text-xs text-gray-500 mb-2">Annette Black requested a Cardiology consult.</p>
                 <span className="text-[10px] font-bold text-blue-500">2 mins ago</span>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                 <p className="text-sm font-bold text-gray-900 mb-1">System Update</p>
                 <p className="text-xs text-gray-500 mb-2">Database synced successfully.</p>
                 <span className="text-[10px] font-bold text-gray-400">1 hour ago</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activePatientModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
           <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full relative">
             <button onClick={() => setActivePatientModal(null)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100">
                <X className="w-5 h-5 text-gray-500" />
              </button>
              <div className="flex flex-col items-center">
                 <img src={activePatientModal.img} alt={activePatientModal.name} className="w-24 h-24 rounded-full shadow-md border-4 border-white mb-4" />
                 <h2 className="text-xl font-black text-gray-900">{activePatientModal.name}</h2>
                 <p className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mt-2 mb-6">{activePatientModal.dept}</p>
                 
                 <div className="w-full space-y-3">
                   <div className="flex justify-between border-b border-gray-100 pb-2">
                     <span className="text-xs font-bold text-gray-400">Last Visit Length</span>
                     <span className="text-xs font-bold text-gray-900">45 mins</span>
                   </div>
                   <div className="flex justify-between border-b border-gray-100 pb-2">
                     <span className="text-xs font-bold text-gray-400">Status</span>
                     <span className="text-xs font-bold text-green-500">Cleared</span>
                   </div>
                   <div className="flex justify-between border-b border-gray-100 pb-2">
                     <span className="text-xs font-bold text-gray-400">Contact</span>
                     <span className="text-xs font-bold text-gray-900 hidden sm:block">patient@example.com</span>
                   </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* MAIN APP CONTAINER */}
      <div className="w-full h-full max-w-[1600px] bg-white rounded-[40px] shadow-[0_8px_40px_rgba(0,0,0,0.04)] flex overflow-hidden border border-gray-100 relative">
        
        {/* SIDEBAR */}
        <aside className="w-20 lg:w-24 bg-white border-r border-gray-50 flex flex-col items-center py-8 z-10 shrink-0 relative shadow-[4px_0_24px_rgba(0,0,0,0.01)]">
          <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center mb-12 shadow-sm relative overflow-hidden">
             <div className="absolute w-2 h-4 bg-orange-400 top-2 left-4 rounded-full"></div>
             <div className="absolute w-4 h-2 bg-blue-500 top-4 left-2 rounded-full"></div>
             <div className="absolute w-5 h-5 bg-yellow-400 -bottom-2 -right-2 rounded-full opacity-50 blur-[2px]"></div>
          </div>

          <nav className="flex flex-col gap-8 w-full items-center relative">
            {navItems.map((item, idx) => {
              const active = pathname === item.path;
              return (
                <Link key={idx} href={item.path} className="w-full flex justify-center relative cursor-pointer group">
                  <item.icon className={`w-6 h-6 transition-colors ${active ? 'text-blue-600 fill-blue-600' : 'text-gray-400 group-hover:text-gray-800'}`} />
                  {active && <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-l-md"></div>}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto cursor-pointer p-3 rounded-xl hover:bg-gray-50 transition-colors">
            <MoveRight className="w-6 h-6 text-gray-400" />
          </div>
        </aside>

        {/* MAIN BODY WRAPPER */}
        <main className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-[#fafbfe] relative">
          
          {/* TOP HEADER */}
          <header className="flex items-center justify-between px-8 lg:px-12 py-8 bg-[#fafbfe] sticky top-0 z-20">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search Database..." 
                className="pl-12 pr-6 py-3 bg-white w-72 lg:w-96 rounded-2xl text-sm font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-sm border border-gray-100 placeholder-gray-400 transition-shadow"
              />
            </div>

            <div className="flex items-center gap-6">
              <button 
                onClick={() => setNotificationsOpen(true)}
                className="relative bg-white p-3 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-2.5 right-3 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full animate-pulse"></span>
              </button>

              <div className="relative">
                <button 
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-4 bg-white py-2 px-4 rounded-full shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <img 
                    src="https://randomuser.me/api/portraits/women/44.jpg" 
                    alt="Annette" 
                    className="w-10 h-10 rounded-full border border-gray-100 object-cover"
                  />
                  <span className="text-sm font-bold text-gray-700 hidden sm:block">Annette</span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Profile Details Dropdown */}
                {profileOpen && (
                   <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                     <div className="px-4 py-3 border-b border-gray-50">
                       <p className="text-sm font-bold text-gray-900 mb-0.5">Annette Black</p>
                       <p className="text-xs font-semibold text-gray-400">Head Administrator</p>
                     </div>
                     <div className="p-2 flex flex-col gap-1">
                       <button className="text-left px-3 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl transition-colors">Settings</button>
                       <button className="text-left px-3 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl transition-colors">Help Center</button>
                       <button className="text-left px-3 py-2 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-colors mt-2">Log Out</button>
                     </div>
                   </div>
                )}
              </div>
            </div>
          </header>

          {/* DYNAMIC PAGE INJECTION */}
          {children}

        </main>
      </div>
    </div>
  );
}
