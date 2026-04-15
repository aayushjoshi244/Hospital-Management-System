// components/DoctorDashboard.tsx
'use client';

import React, { useState } from 'react';
import { Appointment } from '../types';

const DoctorDashboard: React.FC = () => {
  const [appointments] = useState<Appointment[]>([
    { id: 1, patient: 'John Doe', time: '09:00 AM', date: '2024-01-20', status: 'Pending', age: 35, complaint: 'Chest pain' },
    { id: 2, patient: 'Jane Smith', time: '10:30 AM', date: '2024-01-20', status: 'Completed', age: 28, complaint: 'Headache' },
    { id: 3, patient: 'Bob Wilson', time: '02:00 PM', date: '2024-01-20', status: 'Pending', age: 45, complaint: 'Back pain' },
  ]);

  const handleLogout = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-green-600">Doctor Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Dr. Sarah Johnson</span>
            <button onClick={handleLogout} className="text-gray-600 hover:text-gray-800">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-2xl mb-2">📋</div>
            <div className="text-2xl font-bold">{appointments.length}</div>
            <div className="text-gray-500">Today's Appointments</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-2xl mb-2">✅</div>
            <div className="text-2xl font-bold">
              {appointments.filter(a => a.status === 'Completed').length}
            </div>
            <div className="text-gray-500">Completed</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-2xl mb-2">⏳</div>
            <div className="text-2xl font-bold">
              {appointments.filter(a => a.status === 'Pending').length}
            </div>
            <div className="text-gray-500">Pending</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <h2 className="text-xl font-semibold p-6 border-b">Today's Appointments</h2>
          <div className="divide-y">
            {appointments.map((apt) => (
              <div key={apt.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{apt.patient}</h3>
                    <p className="text-gray-500">
                      Age: {apt.age} | Time: {apt.time}
                    </p>
                    <p className="text-gray-600 mt-2">Complaint: {apt.complaint}</p>
                  </div>
                  <div className="flex gap-2">
                    {apt.status === 'Pending' && (
                      <>
                        <button className="bg-green-500 text-white px-4 py-2 rounded-lg">
                          Add Prescription
                        </button>
                        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
                          Mark Completed
                        </button>
                      </>
                    )}
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        apt.status === 'Completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;