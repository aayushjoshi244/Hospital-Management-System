'use client';

import React, { useMemo, useState } from 'react';
import { Mail, Send, Inbox, Star, FileText, Search } from 'lucide-react';

const threads = [
  {
    id: 1,
    subject: 'MRI Report Escalation',
    department: 'Neurology',
    sender: 'Dr. Sarah Johnson',
    unread: true,
    messages: [
      { by: 'Dr. Sarah Johnson', at: '09:14 AM', text: 'Please review the MRI report for Annette Black before noon rounds.' },
      { by: 'You', at: '09:25 AM', text: 'Received. I will prioritize this in the queue and update after radiology confirms.' },
      { by: 'Radiology Desk', at: '10:02 AM', text: 'Findings uploaded to patient profile. No acute bleed detected.' },
    ],
  },
  {
    id: 2,
    subject: 'Discharge Follow-up Schedule',
    department: 'General',
    sender: 'Emma Wilson',
    unread: true,
    messages: [
      { by: 'Emma Wilson', at: '08:40 AM', text: 'Need a follow-up slot for two discharge cases this Friday.' },
      { by: 'You', at: '08:50 AM', text: 'Approved. I have reserved 10:00 AM and 12:30 PM.' },
    ],
  },
  {
    id: 3,
    subject: 'Monthly Claims Summary',
    department: 'Billing',
    sender: 'Finance Team',
    unread: false,
    messages: [
      { by: 'Finance Team', at: 'Yesterday', text: 'Please validate pending claim IDs before EOD.' },
      { by: 'You', at: 'Yesterday', text: 'Validation complete. Two claims require attachment corrections.' },
    ],
  },
];

export default function MessagesPage() {
  const [activeThreadId, setActiveThreadId] = useState<number>(threads[0].id);
  const activeThread = useMemo(
    () => threads.find((thread) => thread.id === activeThreadId) ?? threads[0],
    [activeThreadId]
  );

  return (
    <div className="px-8 lg:px-12 pb-12 flex flex-col h-[calc(100vh-140px)]">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-sm font-medium text-gray-500">Internal communication & patient inquiries.</p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-blue-500/30 flex items-center gap-2 hover:bg-blue-700 transition">
          <Mail className="w-4 h-4" /> Compose
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 flex-1 flex overflow-hidden">
        {/* Messages Sidebar */}
        <div className="w-64 border-r border-gray-50 flex flex-col">
           <div className="p-4 border-b border-gray-50">
             <div className="relative">
               <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
               <input type="text" placeholder="Search mail..." className="pl-9 pr-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs w-full focus:outline-none focus:border-blue-500" />
             </div>
           </div>
           <div className="p-4 space-y-1 flex-1">
              <div className="flex items-center justify-between px-3 py-2 bg-blue-50 text-blue-600 rounded-lg font-bold text-sm cursor-pointer">
                <span className="flex items-center gap-2"><Inbox className="w-4 h-4" /> Inbox</span>
                <span className="bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full">3</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-bold text-sm cursor-pointer transition">
                <Send className="w-4 h-4" /> Sent
              </div>
              <div className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-bold text-sm cursor-pointer transition">
                <Star className="w-4 h-4" /> Starred
              </div>
              <div className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-bold text-sm cursor-pointer transition">
                <FileText className="w-4 h-4" /> Drafts
              </div>
           </div>

           <div className="px-3 pb-3 overflow-y-auto no-scrollbar">
             {threads.map((thread) => {
               const active = thread.id === activeThreadId;
               return (
                 <button
                   key={thread.id}
                   onClick={() => setActiveThreadId(thread.id)}
                   className={`w-full text-left p-3 rounded-xl mb-2 border transition ${
                     active ? 'bg-blue-50 border-blue-100' : 'border-transparent hover:bg-gray-50'
                   }`}
                 >
                   <p className="text-xs font-black text-gray-900 truncate">{thread.subject}</p>
                   <p className="text-[11px] font-semibold text-gray-500 mt-1 truncate">{thread.sender}</p>
                   <div className="mt-2 flex items-center justify-between">
                     <span className="text-[10px] font-bold text-blue-600">{thread.department}</span>
                     {thread.unread && <span className="w-2 h-2 rounded-full bg-blue-500" />}
                   </div>
                 </button>
               );
             })}
           </div>
        </div>

        <div className="flex-1 flex flex-col p-6 bg-[#fafbfe]">
          <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4 flex items-start justify-between mb-4">
            <div>
              <h2 className="text-lg font-black text-gray-900">{activeThread.subject}</h2>
              <p className="text-xs font-semibold text-gray-500 mt-1">From {activeThread.sender} · {activeThread.department}</p>
            </div>
            <span className="text-[11px] font-bold text-gray-400">Thread #{activeThread.id.toString().padStart(3, '0')}</span>
          </div>

          <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-5 overflow-y-auto no-scrollbar space-y-3">
            {activeThread.messages.map((message, idx) => {
              const mine = message.by === 'You';
              return (
                <div key={`${activeThread.id}-${idx}`} className={`max-w-[85%] rounded-2xl px-4 py-3 ${mine ? 'ml-auto bg-blue-600 text-white' : 'bg-gray-50 text-gray-800'}`}>
                  <div className="flex justify-between items-center gap-4 mb-1">
                    <p className={`text-xs font-black ${mine ? 'text-blue-100' : 'text-gray-700'}`}>{message.by}</p>
                    <p className={`text-[10px] font-semibold ${mine ? 'text-blue-100' : 'text-gray-400'}`}>{message.at}</p>
                  </div>
                  <p className={`text-sm font-medium ${mine ? 'text-white' : 'text-gray-700'}`}>{message.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 bg-white rounded-2xl border border-gray-100 p-3 flex items-center gap-3">
            <input
              type="text"
              placeholder="Write a quick response to this thread..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-100 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition">Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
