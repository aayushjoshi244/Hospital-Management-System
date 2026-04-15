'use client';

import React from 'react';
import { Mail, Send, Inbox, Star, FileText, Search } from 'lucide-react';

export default function MessagesPage() {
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
        </div>

        {/* Messages Body */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#fafbfe] text-center">
           <Mail className="w-16 h-16 text-gray-200 mb-4" />
           <h2 className="text-xl font-bold text-gray-800">No message selected</h2>
           <p className="text-sm font-medium text-gray-500 mt-2 max-w-sm">Select an email from your inbox area on the left to read it, or click Compose to start a new thread.</p>
        </div>
      </div>
    </div>
  );
}
