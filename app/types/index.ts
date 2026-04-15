// types/index.ts
export type UserRole = 'patient' | 'doctor' | 'receptionist' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Appointment {
  id: number;
  doctor?: string;  // Made optional - for patient view
  patient?: string; // Made optional - for doctor view
  doctorId?: number;
  patientId?: number;
  date: string;
  time: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  specialty?: string;
  age?: number;
  complaint?: string;
  doctorName?: string;
  patientName?: string;
}

export interface Prescription {
  id: number;
  doctor: string;
  doctorId?: number;
  patientId?: number;
  patientName?: string;
  date: string;
  medicines: string;
  diagnosis: string;
  remarks?: string;
}

export interface Bill {
  id: number;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending';
  patientId?: number;
  patientName?: string;
  appointmentId?: number;
  consultationFee?: number;
  medicineCharge?: number;
}

export interface Patient {
  id: number;
  name: string;
  phone: string;
  age: number;
  lastVisit: string;
  gender?: string;
  address?: string;
  email?: string;
  password?: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  phone: string;
  email: string;
  password?: string;
}

export interface Receptionist {
  id: number;
  name: string;
  phone: string;
  email: string;
  password?: string;
}

export interface Staff {
  id: number;
  name: string;
  role: string;
  specialty?: string;
  email: string;
  phone?: string;
}

export interface DashboardStats {
  patients: number;
  doctors: number;
  appointments: number;
  revenue: number;
}

export interface Role {
  id: UserRole;
  name: string;
  icon: string;
  color: string;
}