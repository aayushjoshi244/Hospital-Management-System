// components/ReceptionistDashboard.tsx
'use client';

import React, { useState } from 'react';
import { Patient } from '../types';

const ReceptionistDashboard: React.FC = () => {
  const [showRegisterPatient, setShowRegisterPatient] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([
    { id: 1, name: 'John Doe', phone: '9876543210', age: 35, lastVisit: '2024-01-15' },
    { id: 2, name: 'Jane Smith', phone: '9876543211', age: 28, lastVisit: '2024-01-18' },
  ]);
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    gender: 'Male',
    phone: '',
    address: '',
  });

  const handleLogout = () => {
    window.location.href = '/';
  };

  const handleRegisterPatient = (e: React.FormEvent) => {
    e.preventDefault();
    const patient: Patient = {
      id: patients.length + 1,
      name: newPatient.name,
      age: parseInt(newPatient.age),
      phone: newPatient.phone,
      lastVisit: new Date().toISOString().split('T')[0],
    };
    setPatients([...patients, patient]);
    setShowRegisterPatient(false);
    setNewPatient({ name: '', age: '', gender: 'Male', phone: '', address: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-purple-600">Receptionist Dashboard</h1>
          <button onClick={handleLogout} className="text-gray-600 hover:text-gray-800">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setShowRegisterPatient(true)}
            className="btn-primary text-white px-6 py-2 rounded-lg"
          >
            + Register New Patient
          </button>
          <button className="bg-green-500 text-white px-6 py-2 rounded-lg">
            Manage Appointments
          </button>
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg">
            Generate Bill
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <h2 className="text-xl font-semibold p-6 border-b">Registered Patients</h2>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Phone</th>
                <th className="px-6 py-3 text-left">Age</th>
                <th className="px-6 py-3 text-left">Last Visit</th>
                <th className="px-6 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id} className="border-t">
                  <td className="px-6 py-3">#{patient.id}</td>
                  <td className="px-6 py-3">{patient.name}</td>
                  <td className="px-6 py-3">{patient.phone}</td>
                  <td className="px-6 py-3">{patient.age}</td>
                  <td className="px-6 py-3">{patient.lastVisit}</td>
                  <td className="px-6 py-3">
                    <button className="text-blue-600 mr-2">Book Appointment</button>
                    <button className="text-green-600">View Bill</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showRegisterPatient && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold mb-4">Register New Patient</h2>
              <form onSubmit={handleRegisterPatient} className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newPatient.name}
                  onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <input
                  type="number"
                  placeholder="Age"
                  value={newPatient.age}
                  onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <select
                  value={newPatient.gender}
                  onChange={(e) => setNewPatient({ ...newPatient, gender: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={newPatient.phone}
                  onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
                <input
                  type="text"
                  placeholder="Address"
                  value={newPatient.address}
                  onChange={(e) => setNewPatient({ ...newPatient, address: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
                <div className="flex gap-4">
                  <button type="submit" className="btn-primary text-white px-6 py-2 rounded-lg flex-1">
                    Register
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRegisterPatient(false)}
                    className="bg-gray-300 px-6 py-2 rounded-lg flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReceptionistDashboard;