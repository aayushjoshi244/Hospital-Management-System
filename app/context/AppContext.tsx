'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';

// === MOCK DATA LAYER === //
const initialActivities = [
  { id: 1, name: 'Annette Black', time: '10 Oct, 11:23 pm', dept: 'Neurology', img: 'https://randomuser.me/api/portraits/women/10.jpg', dateString: '2020-07-24' },
  { id: 2, name: 'Darrell Steward', time: '10 Oct, 11:23 pm', dept: 'Cardiology', img: 'https://randomuser.me/api/portraits/men/11.jpg', dateString: '2020-07-24' },
  { id: 3, name: 'Bessie Cooper', time: '10 Oct, 11:23 pm', dept: 'Neurology', img: 'https://randomuser.me/api/portraits/women/12.jpg', dateString: '2020-07-25' },
  { id: 4, name: 'Cody Fisher', time: '09 Oct, 4:10 pm', dept: 'Dermatology', img: 'https://randomuser.me/api/portraits/men/32.jpg', dateString: '2020-07-12' },
  { id: 5, name: 'Jane Doe', time: '08 Oct, 9:00 am', dept: 'Neurology', img: 'https://randomuser.me/api/portraits/women/40.jpg', dateString: '2020-07-12' },
];

const pieDataMonthly = [
  { name: 'Overall', value: 70, color: '#6366f1' },       
  { name: 'Cardiology', value: 40, color: '#facc15' },    
  { name: 'Neurology', value: 20, color: '#60a5fa' },     
  { name: 'Dermatology', value: 30, color: '#c084fc' },   
];

const pieDataWeekly = [
  { name: 'Overall', value: 85, color: '#6366f1' },       
  { name: 'Cardiology', value: 25, color: '#facc15' },    
  { name: 'Neurology', value: 35, color: '#60a5fa' },     
  { name: 'Dermatology', value: 25, color: '#c084fc' },   
];

const reportedCasesDataNeurology = [
  { name: 'W1', positive: 10000, negative: 15000 },
  { name: 'W2', positive: 12000, negative: 18000 },
  { name: 'W3', positive: 15000, negative: 25500 }, 
  { name: 'W4', positive: 54500, negative: 30000 }, 
  { name: 'W5', positive: 35000, negative: 20000 },
];

const reportedCasesDataCardiology = [
  { name: 'W1', positive: 5000, negative: 8000 },
  { name: 'W2', positive: 7000, negative: 9000 },
  { name: 'W3', positive: 21000, negative: 12500 }, 
  { name: 'W4', positive: 14500, negative: 10000 }, 
  { name: 'W5', positive: 8000, negative: 9000 },
];

// Context Type definition
type AppContextType = {
  activeDate: Date | null;
  setActiveDate: (date: Date | null) => void;
  activities: typeof initialActivities;
  addActivity: (activity: any) => void;
  deleteActivity: (id: number) => void;
  notificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;
  profileOpen: boolean;
  setProfileOpen: (open: boolean) => void;
  deptFilter: 'Weekly' | 'Monthly';
  setDeptFilter: (filter: 'Weekly' | 'Monthly') => void;
  casesTarget: 'Neurology' | 'Cardiology';
  setCasesTarget: (target: 'Neurology' | 'Cardiology') => void;
  activePatientModal: any | null;
  setActivePatientModal: (patient: any | null) => void;
  
  // Computed Data exposing
  currentPieData: any[];
  currentCasesData: any[];
  filteredActivities: any[];
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeDate, setActiveDate] = useState<Date | null>(null);
  const [activities, setActivities] = useState(initialActivities);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [deptFilter, setDeptFilter] = useState<'Weekly' | 'Monthly'>('Weekly');
  const [casesTarget, setCasesTarget] = useState<'Neurology' | 'Cardiology'>('Neurology');
  const [activePatientModal, setActivePatientModal] = useState<any | null>(null);

  const addActivity = (activity: any) => {
    setActivities(prev => [{ ...activity, id: prev.length + 1 }, ...prev]);
  };

  const deleteActivity = (id: number) => {
    setActivities(prev => prev.filter(a => a.id !== id));
  };

  const currentPieData = deptFilter === 'Weekly' ? pieDataWeekly : pieDataMonthly;
  const currentCasesData = casesTarget === 'Neurology' ? reportedCasesDataNeurology : reportedCasesDataCardiology;
  
  // Filter activities based on the selected specific calendar date
  const filteredActivities = useMemo(() => {
    if (!activeDate) return activities;
    
    // Format activeDate into 'YYYY-MM-DD'
    const year = activeDate.getFullYear();
    const month = String(activeDate.getMonth() + 1).padStart(2, '0');
    const day = String(activeDate.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    
    return activities.filter(a => a.dateString === dateStr);
  }, [activeDate, activities]);

  return (
    <AppContext.Provider value={{
      activeDate, setActiveDate,
      activities, addActivity, deleteActivity,
      notificationsOpen, setNotificationsOpen,
      profileOpen, setProfileOpen,
      deptFilter, setDeptFilter,
      casesTarget, setCasesTarget,
      activePatientModal, setActivePatientModal,
      currentPieData, currentCasesData, filteredActivities
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
