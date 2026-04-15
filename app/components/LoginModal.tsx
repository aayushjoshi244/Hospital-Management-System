'use client';

import React, { useState } from 'react';
import { UserRole, Role } from '../types';

interface LoginModalProps {
  selectedRole: UserRole;
  roles: Role[];
  onBack: () => void;
  onLogin: (email: string, password: string) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ selectedRole, roles, onBack, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const role = roles.find(r => r.id === selectedRole);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card max-w-md w-full p-8">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-700 mb-4 flex items-center gap-2"
        >
          ← Back
        </button>
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">{role?.icon}</div>
          <h2 className="text-2xl font-bold text-gray-800 capitalize">{selectedRole} Login</h2>
          <p className="text-gray-500">Login to access your dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your password"
              required
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full text-white py-2 rounded-lg font-semibold"
          >
            Login
          </button>
        </form>
        <div className="mt-4 text-center text-sm text-gray-500">
          <p>Demo Credentials:</p>
          <p className="text-xs">Any email / password works for demo</p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;