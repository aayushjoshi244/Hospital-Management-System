'use client';

import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { UserPlus, Search as SearchIcon, Filter, Trash2, X } from 'lucide-react';

export default function PatientsPage() {
  const { activities, addActivity, deleteActivity } = useAppContext();
  const [search, setSearch] = useState('');
  
  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    dept: 'General',
    img: 'https://randomuser.me/api/portraits/men/99.jpg',
    dateString: new Date().toISOString().split('T')[0]
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.name) return;
    
    // Add logic
    addActivity({
      name: newPatient.name,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      dept: newPatient.dept,
      img: newPatient.img,
      dateString: newPatient.dateString
    });
    
    // Reset and close
    setNewPatient({ ...newPatient, name: '' });
    setIsAddModalOpen(false);
  };

  const patients = activities;

  return (
    <div className="px-8 lg:px-12 pb-12 flex flex-col h-full relative">
      
      {/* ADD PATIENT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative">
            <button onClick={() => setIsAddModalOpen(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </button>
            <h2 className="text-xl font-black text-gray-900 mb-6">Register New Patient</h2>
            
            <form onSubmit={handleAddSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. John Doe"
                  value={newPatient.name}
                  onChange={e => setNewPatient({...newPatient, name: e.target.value})}
                  className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-900 focus:outline-blue-500" 
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Department</label>
                <select 
                  value={newPatient.dept}
                  onChange={e => setNewPatient({...newPatient, dept: e.target.value})}
                  className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-900 focus:outline-blue-500"
                >
                  <option value="General">General</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Dermatology">Dermatology</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Date</label>
                <input 
                  type="date" 
                  value={newPatient.dateString}
                  onChange={e => setNewPatient({...newPatient, dateString: e.target.value})}
                  className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-900 focus:outline-blue-500" 
                />
              </div>

              <button type="submit" className="mt-4 w-full bg-blue-600 text-white font-bold py-3 rounded-xl shadow-md shadow-blue-500/30 hover:bg-blue-700 transition-colors">
                Register Patient
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patient Database</h1>
          <p className="text-sm font-medium text-gray-500">Manage and view all registered patients.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-blue-500/30 flex items-center gap-2 hover:bg-blue-700 transition"
        >
          <UserPlus className="w-4 h-4" /> Add Patient
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 flex-1 flex flex-col overflow-hidden">
        
        {/* Table Toolbar */}
        <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
          <div className="relative">
            <SearchIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search patients..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm w-64 focus:outline-none focus:ring-1 focus:ring-blue-500" 
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>

        {/* Table Content */}
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#fafbfe] text-xs font-bold text-gray-400 uppercase tracking-wider">
                <th className="px-6 py-4">Patient Name</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Last Visit</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {patients
                .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.dept.toLowerCase().includes(search.toLowerCase()))
                .map((patient, idx) => (
                <tr key={patient.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={patient.img} className="w-10 h-10 rounded-full object-cover" alt="" />
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-900">{patient.name}</span>
                        <span className="text-xs text-gray-500">ID: #P{(patient.id + 1000).toString()}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-700">{patient.dept}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-gray-700">{patient.dateString}</span>
                      <span className="text-xs text-gray-500">{patient.time}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-600 text-xs font-bold px-3 py-1 rounded-full">
                      Cleared
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => deleteActivity(patient.id)}
                      className="p-2 text-rose-300 hover:text-white rounded-lg hover:bg-rose-500 transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete Patient Record"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {patients.length === 0 && (
            <div className="p-12 flex flex-col items-center justify-center text-gray-400 text-sm font-medium h-64">
              <span>No patients found in the database.</span>
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="mt-4 text-blue-500 font-bold hover:underline"
              >
                Register your first patient
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
