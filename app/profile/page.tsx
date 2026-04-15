'use client';

import React from 'react';
import { User, Shield, Key, Bell, CreditCard } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="px-8 lg:px-12 pb-12 flex flex-col h-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Administrator Profile</h1>
        <p className="text-sm font-medium text-gray-500">Manage your system credentials and preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Profile Card */}
        <div className="w-full lg:w-1/3 bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 flex flex-col items-center p-8 text-center">
            <div className="relative mb-6">
              <img 
                src="https://randomuser.me/api/portraits/women/44.jpg" 
                alt="Annette Administrator Profile" 
                className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white"
              />
              <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full shadow-md hover:bg-blue-700 transition">
                 <User className="w-4 h-4" />
              </button>
            </div>
            
            <h2 className="text-2xl font-black text-gray-900 mb-1">Annette Black</h2>
            <span className="bg-blue-50 text-blue-600 font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full mb-6">Head Administrator</span>
            
            <div className="w-full border-t border-gray-50 pt-6 flex flex-col gap-3 text-left">
               <div className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded-xl">
                 <span className="text-sm font-bold text-gray-500">Employee ID</span>
                 <span className="text-sm font-black text-gray-900">#ADM-0042</span>
               </div>
               <div className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded-xl">
                 <span className="text-sm font-bold text-gray-500">Department</span>
                 <span className="text-sm font-black text-gray-900">Executive</span>
               </div>
            </div>
        </div>

        {/* Settings Form */}
        <div className="w-full lg:w-2/3 flex flex-col gap-6">
           <div className="bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="flex flex-col gap-2">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">First Name</label>
                   <input type="text" defaultValue="Annette" className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-900 focus:outline-blue-500" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Last Name</label>
                   <input type="text" defaultValue="Black" className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-900 focus:outline-blue-500" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Email Address</label>
                   <input type="email" defaultValue="annette.b@krlhealthcare.com" className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-900 focus:outline-blue-500" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Phone Number</label>
                   <input type="tel" defaultValue="+1 (555) 123-4567" className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-900 focus:outline-blue-500" />
                 </div>
              </div>
              <div className="mt-8 flex justify-end">
                <button className="bg-blue-600 text-white font-bold py-3 px-8 rounded-xl shadow-md shadow-blue-500/30 hover:bg-blue-700 transition">Save Changes</button>
              </div>
           </div>

           {/* Security Toggles */}
           <div className="bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 p-6">
              <div className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl cursor-pointer transition">
                 <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center shrink-0">
                    <Shield className="w-6 h-6" />
                 </div>
                 <div className="flex-1">
                    <h4 className="font-bold text-gray-900">Two-Factor Authentication</h4>
                    <p className="text-xs font-semibold text-gray-500 mt-1">Enhance account security by requiring a mobile token.</p>
                 </div>
                 <div className="w-12 h-6 bg-blue-500 rounded-full relative shadow-inner">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm"></div>
                 </div>
              </div>
           </div>

        </div>

      </div>
    </div>
  );
}
