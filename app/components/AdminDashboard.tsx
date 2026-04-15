// components/AdminDashboard.tsx
'use client';

import React, { useState } from 'react';
import { Staff, DashboardStats } from '../types';

const AdminDashboard: React.FC = () => {
  const [staff, setStaff] = useState<Staff[]>([
    { id: 1, name: 'Dr. Sarah Johnson', role: 'Doctor', specialty: 'Cardiology', email: 'sarah@hospital.com' },
    { id: 2, name: 'Dr. Michael Chen', role: 'Doctor', specialty: 'Neurology', email: 'michael@hospital.com' },
    { id: 3, name: 'Emma Wilson', role: 'Receptionist', email: 'emma@hospital.com' },
  ]);

  const [stats] = useState<DashboardStats>({
    patients: 1250,
    doctors: 45,
    appointments: 3890,
    revenue: 1250000,
  });

  const handleLogout = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-red-600">Admin Dashboard</h1>
          <button onClick={handleLogout} className="text-gray-600 hover:text-gray-800">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-2xl mb-2">👥</div>
            <div className="text-2xl font-bold">{stats.patients}</div>
            <div className="text-gray-500">Total Patients</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-2xl mb-2">👨‍⚕️</div>
            <div className="text-2xl font-bold">{stats.doctors}</div>
            <div className="text-gray-500">Doctors</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-2xl mb-2">📅</div>
            <div className="text-2xl font-bold">{stats.appointments}</div>
            <div className="text-gray-500">Total Appointments</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-2xl mb-2">💰</div>
            <div className="text-2xl font-bold">₹{stats.revenue.toLocaleString()}</div>
            <div className="text-gray-500">Total Revenue</div>
          </div>
        </div>

        {/* Staff Management */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-semibold">Staff Management</h2>
            <button className="btn-primary text-white px-4 py-2 rounded-lg">+ Add Staff</button>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Role</th>
                <th className="px-6 py-3 text-left">Specialty/Department</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((member) => (
                <tr key={member.id} className="border-t">
                  <td className="px-6 py-3">#{member.id}</td>
                  <td className="px-6 py-3">{member.name}</td>
                  <td className="px-6 py-3">{member.role}</td>
                  <td className="px-6 py-3">{member.specialty || '-'}</td>
                  <td className="px-6 py-3">{member.email}</td>
                  <td className="px-6 py-3">
                    <button className="text-blue-600 mr-2">Edit</button>
                    <button className="text-red-600">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* System Reports */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <h2 className="text-xl font-semibold p-6 border-b">System Reports</h2>
          <div className="divide-y">
            <div className="p-6 flex justify-between items-center">
              <div>
                <h3 className="font-semibold">Monthly Appointment Report</h3>
                <p className="text-gray-500 text-sm">January 2024</p>
              </div>
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg">Download PDF</button>
            </div>
            <div className="p-6 flex justify-between items-center">
              <div>
                <h3 className="font-semibold">Revenue Report</h3>
                <p className="text-gray-500 text-sm">Q1 2024</p>
              </div>
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg">Download PDF</button>
            </div>
            <div className="p-6 flex justify-between items-center">
              <div>
                <h3 className="font-semibold">Patient Registration Report</h3>
                <p className="text-gray-500 text-sm">January 2024</p>
              </div>
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg">Download PDF</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;