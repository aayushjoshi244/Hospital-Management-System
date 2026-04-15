'use client';

import React, { useState } from 'react';
import { Appointment, Prescription, Bill } from '../types';

const PatientDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'prescriptions' | 'billing'>('appointments');
  const [appointments] = useState<Appointment[]>([
    { id: 1, doctor: 'Dr. Sarah Johnson', date: '2024-01-20', time: '10:00 AM', status: 'Confirmed', specialty: 'Cardiology' },
    { id: 2, doctor: 'Dr. Michael Chen', date: '2024-01-22', time: '2:30 PM', status: 'Pending', specialty: 'Neurology' },
  ]);
  const [prescriptions] = useState<Prescription[]>([
    { id: 1, doctor: 'Dr. Sarah Johnson', date: '2024-01-15', medicines: 'Paracetamol 500mg', diagnosis: 'Fever' },
  ]);
  const [bills] = useState<Bill[]>([
    { id: 1, date: '2024-01-15', amount: 500, status: 'Paid' },
    { id: 2, date: '2024-01-20', amount: 750, status: 'Pending' },
  ]);

  const handleLogout = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-purple-600">Patient Dashboard</h1>
          <button onClick={handleLogout} className="text-gray-600 hover:text-gray-800">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white mb-8">
          <h2 className="text-2xl font-bold">Welcome back, John Doe</h2>
          <p>Manage your appointments, prescriptions, and billing information</p>
        </div>

        <div className="flex gap-4 mb-6 border-b">
          {(['appointments', 'prescriptions', 'billing'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-semibold capitalize ${
                activeTab === tab ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'appointments' && (
          <div>
            <button className="btn-primary text-white px-4 py-2 rounded-lg mb-4">
              Book New Appointment
            </button>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left">Doctor</th>
                    <th className="px-6 py-3 text-left">Specialty</th>
                    <th className="px-6 py-3 text-left">Date</th>
                    <th className="px-6 py-3 text-left">Time</th>
                    <th className="px-6 py-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="border-t">
                      <td className="px-6 py-3">{apt.doctor}</td>
                      <td className="px-6 py-3">{apt.specialty}</td>
                      <td className="px-6 py-3">{apt.date}</td>
                      <td className="px-6 py-3">{apt.time}</td>
                      <td className="px-6 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            apt.status === 'Confirmed'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div className="space-y-4">
            {prescriptions.map((pres) => (
              <div key={pres.id} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{pres.doctor}</h3>
                    <p className="text-gray-500">{pres.date}</p>
                  </div>
                  <button className="text-blue-600">Download PDF</button>
                </div>
                <div className="mb-2">
                  <span className="font-semibold">Diagnosis:</span> {pres.diagnosis}
                </div>
                <div>
                  <span className="font-semibold">Medicines:</span> {pres.medicines}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Bill ID</th>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Amount</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {bills.map((bill) => (
                  <tr key={bill.id} className="border-t">
                    <td className="px-6 py-3">#{bill.id}</td>
                    <td className="px-6 py-3">{bill.date}</td>
                    <td className="px-6 py-3">₹{bill.amount}</td>
                    <td className="px-6 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          bill.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {bill.status}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      {bill.status === 'Pending' && (
                        <button className="btn-primary text-white px-3 py-1 rounded-lg text-sm">
                          Pay Now
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;