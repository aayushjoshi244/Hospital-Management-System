'use client';

import React from 'react';
import { CalendarIcon, Clock, Plus } from 'lucide-react';

export default function CalendarPage() {
  return (
    <div className="px-8 lg:px-12 pb-12 flex flex-col h-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Schedule</h1>
          <p className="text-sm font-medium text-gray-500">View upcoming surgeries and appointments.</p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-blue-500/30 flex items-center gap-2 hover:bg-blue-700 transition">
          <Plus className="w-4 h-4" /> New Appointment
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 flex-1">
        
        {/* Upcoming List */}
        <div className="col-span-1 flex flex-col gap-4">
           <h3 className="font-bold text-gray-900 text-lg mb-2">Upcoming Today</h3>
           
           <div className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-l-blue-500 flex flex-col gap-3 hover:-translate-y-1 transition-transform cursor-pointer">
              <div className="flex justify-between items-center">
                 <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded">Neurology</span>
                 <span className="flex items-center gap-1 text-xs font-bold text-gray-400"><Clock className="w-3 h-3" /> 09:00 AM</span>
              </div>
              <div>
                 <h4 className="font-black text-gray-900">Routine Checkup</h4>
                 <p className="text-sm font-semibold text-gray-500 mt-1">Patient: Annette Black</p>
              </div>
           </div>

           <div className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-l-orange-400 flex flex-col gap-3 hover:-translate-y-1 transition-transform cursor-pointer mt-2">
              <div className="flex justify-between items-center">
                 <span className="bg-orange-50 text-orange-500 text-[10px] font-bold px-2 py-1 rounded">Cardiology</span>
                 <span className="flex items-center gap-1 text-xs font-bold text-gray-400"><Clock className="w-3 h-3" /> 11:30 AM</span>
              </div>
              <div>
                 <h4 className="font-black text-gray-900">ECG Evaluation</h4>
                 <p className="text-sm font-semibold text-gray-500 mt-1">Patient: Darrell Steward</p>
              </div>
           </div>
        </div>

        {/* Master Calendar Block Base */}
        <div className="col-span-2 bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 flex items-center justify-center p-8">
           <div className="flex flex-col items-center text-center">
              <CalendarIcon className="w-20 h-20 text-gray-100 mb-6" />
              <h2 className="text-2xl font-bold text-gray-800">Master Pipeline</h2>
              <p className="text-gray-500 mt-2 max-w-md font-medium text-sm">
                 The detailed weekly pipeline view syncs with the Dashboard mini-widget. Expand this panel to inject new dynamic appointments visually.
              </p>
           </div>
        </div>

      </div>
    </div>
  );
}
