'use client';

import React, { useMemo, useState } from 'react';
import { CalendarIcon, Clock, Plus } from 'lucide-react';

const weekSlots = [
   {
      day: 'Mon',
      date: '18 Apr',
      load: 12,
      appointments: [
         { time: '09:00 AM', patient: 'Annette Black', dept: 'Neurology', type: 'Routine Checkup' },
         { time: '11:30 AM', patient: 'Darrell Steward', dept: 'Cardiology', type: 'ECG Evaluation' },
         { time: '04:10 PM', patient: 'Cody Fisher', dept: 'Dermatology', type: 'Medication Review' },
      ],
   },
   {
      day: 'Tue',
      date: '19 Apr',
      load: 9,
      appointments: [
         { time: '10:15 AM', patient: 'Jane Doe', dept: 'Neurology', type: 'MRI Follow-up' },
         { time: '02:45 PM', patient: 'Ava Bennett', dept: 'Cardiology', type: 'Post-op Evaluation' },
      ],
   },
   {
      day: 'Wed',
      date: '20 Apr',
      load: 14,
      appointments: [
         { time: '08:30 AM', patient: 'Liam Patel', dept: 'Orthopedics', type: 'Surgery Prep' },
         { time: '01:00 PM', patient: 'Noah Smith', dept: 'General', type: 'Discharge Review' },
         { time: '05:30 PM', patient: 'Grace Cooper', dept: 'Neurology', type: 'EEG Session' },
      ],
   },
   {
      day: 'Thu',
      date: '21 Apr',
      load: 7,
      appointments: [
         { time: '09:20 AM', patient: 'Aria Evans', dept: 'Pediatrics', type: 'Vaccination' },
         { time: '03:40 PM', patient: 'Oliver Cruz', dept: 'Cardiology', type: 'Stress Test' },
      ],
   },
   {
      day: 'Fri',
      date: '22 Apr',
      load: 11,
      appointments: [
         { time: '10:00 AM', patient: 'Mason Hill', dept: 'General', type: 'Annual Physical' },
         { time: '12:30 PM', patient: 'Evelyn Reed', dept: 'Neurology', type: 'Consultation' },
         { time: '06:00 PM', patient: 'Lucas Ward', dept: 'Emergency', type: 'Observation Review' },
      ],
   },
];

export default function CalendarPage() {
   const [selectedDay, setSelectedDay] = useState(weekSlots[0].day);
   const selectedSchedule = useMemo(
      () => weekSlots.find((slot) => slot.day === selectedDay) ?? weekSlots[0],
      [selectedDay]
   );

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

        <div className="col-span-1 flex flex-col gap-4">
               <h3 className="font-bold text-gray-900 text-lg mb-2">Weekly Throughput</h3>

               <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
                  <div className="grid grid-cols-5 gap-2">
                     {weekSlots.map((slot) => {
                        const active = selectedDay === slot.day;
                        return (
                           <button
                              key={slot.day}
                              onClick={() => setSelectedDay(slot.day)}
                              className={`rounded-xl p-3 text-left transition ${
                                 active ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30' : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                              }`}
                           >
                              <p className={`text-[11px] font-bold ${active ? 'text-blue-100' : 'text-gray-400'}`}>{slot.day}</p>
                              <p className="text-sm font-black leading-tight mt-1">{slot.load}</p>
                              <p className={`text-[10px] font-semibold mt-1 ${active ? 'text-blue-100' : 'text-gray-400'}`}>slots</p>
                           </button>
                        );
                     })}
                  </div>
               </div>

               <div className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-l-blue-500 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                     <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded">Today Capacity</span>
                     <span className="text-xs font-bold text-gray-400">{selectedSchedule.date}</span>
                  </div>
                  <h4 className="font-black text-gray-900 text-xl">{selectedSchedule.load} active slots</h4>
                  <p className="text-sm font-semibold text-gray-500">
                     {selectedSchedule.appointments.length} booked appointments with balanced cross-department load.
                  </p>
               </div>

               <div className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-l-orange-400 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                     <span className="bg-orange-50 text-orange-500 text-[10px] font-bold px-2 py-1 rounded">Priority Queue</span>
                     <span className="flex items-center gap-1 text-xs font-bold text-gray-400"><Clock className="w-3 h-3" /> Response &lt; 15m</span>
                  </div>
                  <div className="space-y-2">
                     <p className="text-sm font-semibold text-gray-700">1. Emergency triage follow-ups</p>
                     <p className="text-sm font-semibold text-gray-700">2. Pre-op clearance approvals</p>
                     <p className="text-sm font-semibold text-gray-700">3. ICU transfer scheduling</p>
                  </div>
               </div>
        </div>

            <div className="col-span-2 bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 p-8 flex flex-col">
               <div className="flex justify-between items-start mb-6">
                  <div>
                     <h2 className="text-2xl font-bold text-gray-800">Daily Agenda</h2>
                     <p className="text-gray-500 mt-1 font-medium text-sm">Live schedule for {selectedSchedule.day}, {selectedSchedule.date}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2">
                     <CalendarIcon className="w-4 h-4 text-gray-400" />
                     <span className="text-xs font-bold text-gray-600">Updated 2 mins ago</span>
                  </div>
               </div>

               <div className="space-y-4">
                  {selectedSchedule.appointments.map((appt) => (
                     <div key={`${selectedSchedule.day}-${appt.time}-${appt.patient}`} className="rounded-2xl border border-gray-100 p-4 bg-[#fafbfe] flex items-center justify-between">
                        <div>
                           <p className="text-sm font-black text-gray-900">{appt.type}</p>
                           <p className="text-xs font-semibold text-gray-500 mt-1">Patient: {appt.patient}</p>
                        </div>
                        <div className="text-right">
                           <p className="text-xs font-bold text-gray-400">{appt.dept}</p>
                           <p className="text-sm font-bold text-blue-600 mt-1">{appt.time}</p>
                        </div>
                     </div>
                  ))}
               </div>

               <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
                     <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide">Completed</p>
                     <p className="text-2xl font-black text-emerald-900 mt-2">18</p>
                  </div>
                  <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4">
                     <p className="text-[11px] font-bold text-amber-700 uppercase tracking-wide">In Progress</p>
                     <p className="text-2xl font-black text-amber-900 mt-2">6</p>
                  </div>
                  <div className="rounded-2xl bg-rose-50 border border-rose-100 p-4">
                     <p className="text-[11px] font-bold text-rose-700 uppercase tracking-wide">Delayed</p>
                     <p className="text-2xl font-black text-rose-900 mt-2">2</p>
                  </div>
               </div>
        </div>

      </div>
    </div>
  );
}
