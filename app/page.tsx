'use client';

import React, { useState } from 'react';
import { 
  User, Users, ChevronLeft, ChevronRight, Activity, Syringe, FileText, ChevronDown, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, CartesianGrid, PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { useAppContext } from './context/AppContext';

// Local Mock Data that doesn't need global sync
const monthlyAvgVisitorData = [
  { name: 'Jan', value: 300 }, { name: 'Feb', value: 400 },
  { name: 'Mar', value: 200 }, { name: 'Apr', value: 500 },
  { name: 'May', value: 800 }, { name: 'Jun', value: 1100 }, 
  { name: 'Jul', value: 400 }, { name: 'Aug', value: 600 },
  { name: 'Sep', value: 400 }, { name: 'Oct', value: 200 },
];
const weeklyAvgVisitorData = [
  { name: 'W1', value: 600 }, { name: 'W2', value: 700 },
  { name: 'W3', value: 500 }, { name: 'W4', value: 1100 }, 
];
const genderDataMonthly = [
  { name: 'Jan', male: 4000, female: 2000 },
  { name: 'Feb', male: 3000, female: 1500 },
  { name: 'Mar', male: 2000, female: 3500 },
  { name: 'Apr', male: 5000, female: 2514 }, 
  { name: 'May', male: 6000, female: 3000 },
  { name: 'Jun', male: 4000, female: 5000 },
];
const genderDataWeekly = [
  { name: 'W1', male: 1000, female: 500 },
  { name: 'W2', male: 800, female: 1200 },
  { name: 'W3', male: 2000, female: 1800 },
  { name: 'W4', male: 1500, female: 900 }, 
];

const TinyLine = ({ color, dataKey, data }: { color: string, dataKey: string, data: any[] }) => (
  <ResponsiveContainer width="100%" height={40}>
    <LineChart data={data}>
      <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} />
    </LineChart>
  </ResponsiveContainer>
);

export default function Dashboard() {
  const { 
    activeDate, setActiveDate, 
    deptFilter, setDeptFilter,
    casesTarget, setCasesTarget,
    currentPieData, currentCasesData,
    filteredActivities, setActivePatientModal
  } = useAppContext();

  const [avgVisitFilter, setAvgVisitFilter] = useState<'Monthly' | 'Weekly'>('Monthly');
  const [genderFilter, setGenderFilter] = useState<'Monthly' | 'Weekly'>('Monthly');
  
  // Calendar Local Engine
  const [currentDisplayDate, setCurrentDisplayDate] = useState(new Date("2020-07-12"));
  
  const handlePrevMonth = () => setCurrentDisplayDate(new Date(currentDisplayDate.getFullYear(), currentDisplayDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDisplayDate(new Date(currentDisplayDate.getFullYear(), currentDisplayDate.getMonth() + 1, 1));

  const daysInMonth = new Date(currentDisplayDate.getFullYear(), currentDisplayDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDisplayDate.getFullYear(), currentDisplayDate.getMonth(), 1).getDay();
  
  const getDaysArray = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return days;
  };

  const calendarDays = getDaysArray();
  const monthName = currentDisplayDate.toLocaleString('default', { month: 'long' });
  const year = currentDisplayDate.getFullYear();

  // Handling Date Selection globally
  const handleDateClick = (dayStr: number) => {
    // Generate ISO Date
    const d = new Date(currentDisplayDate.getFullYear(), currentDisplayDate.getMonth(), dayStr);
    
    // Toggle off if clicking the already active date
    if (activeDate && activeDate.getTime() === d.getTime()) {
       setActiveDate(null);
    } else {
       setActiveDate(d);
    }
  };

  const currentAvgData = avgVisitFilter === 'Monthly' ? monthlyAvgVisitorData : weeklyAvgVisitorData;
  const currentGenderData = genderFilter === 'Monthly' ? genderDataMonthly : genderDataWeekly;

  return (
    <div className="px-8 lg:px-12 pb-12 grid grid-cols-1 xl:grid-cols-12 gap-8">
      
      {/* === LEFT COLUMN CONTENT === */}
      <div className="xl:col-span-7 space-y-8 flex flex-col">
        
        {/* Top Row: Calendar & Tiny Stats */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-6">
          
          <div className="md:col-span-5 bg-white rounded-3xl p-6 shadow-sm border border-gray-50 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <button onClick={handlePrevMonth} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <h3 className="font-bold tracking-wide text-gray-800 text-[15px]">{monthName} {year}</h3>
              <button onClick={handleNextMonth} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-7 text-center mb-4 text-xs font-bold text-gray-800">
              <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
            </div>
            
            <div className="grid grid-cols-7 text-center text-[13px] font-medium text-gray-500 gap-y-4">
              {calendarDays.map((day, idx) => {
                if (!day) return <div key={idx} />;

                const isGlobalActive = activeDate && activeDate.getDate() === day && activeDate.getMonth() === currentDisplayDate.getMonth();
                const isEventMock = monthName === 'July' && year === 2020 && (day === 12 || day === 24 || day === 25);

                return (
                  <div 
                    key={idx} 
                    onClick={() => handleDateClick(day)}
                    className="relative flex justify-center items-center h-7 cursor-pointer hover:text-gray-900 group"
                  >
                    <span className="z-10">{day}</span>
                    
                    {isGlobalActive && (
                      <span className="absolute inset-0 bg-blue-500 text-white rounded-full flex items-center justify-center w-7 h-7 mx-auto shadow-lg shadow-blue-500/30 z-0"></span>
                    )}

                    {!isGlobalActive && isEventMock && (
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-400 rounded-full"></span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-4">
             {/* Note: I'm keeping the original styling classes from the plan perfectly intact exactly */}
             <div className="bg-white rounded-[20px] p-5 shadow-sm border border-gray-50 relative overflow-hidden flex flex-col justify-between">
              <div className="absolute right-0 top-0 w-24 h-24 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTIgMmMwIDExLjEgOSAyMCAyMCAyMHM0MC05IDQwLTIwLTIwLTQwLTQwLTQwUzIgLTkgMiAyIiBmaWxsPSJub25lIiBzdHJva2U9IiNhODU1ZjciIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9Ijc0Ii8+PC9zdmc+')] opacity-50 turn-right bg-no-repeat bg-right-top rounded-tr-[20px]"></div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-purple-50 rounded-xl text-purple-600"><User className="w-4 h-4" /></div>
                <span className="text-sm font-bold text-gray-700">Patient</span>
              </div>
              <div>
                <h4 className="text-2xl font-black text-gray-900 leading-none">1,863</h4>
                <p className="text-xs font-semibold text-gray-400 mt-2 flex items-center gap-1">Last 7 days <span className="text-purple-500 font-bold ml-1">↗ 2.1%</span></p>
              </div>
            </div>

            <div className="bg-white rounded-[20px] p-5 shadow-sm border border-gray-50 relative overflow-hidden flex flex-col justify-between">
               <div className="absolute right-0 top-0 w-24 h-24 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTIgMmMwIDExLjEgOSAyMCAyMCAyMHM0MC05IDQwLTIwLTIwLTQwLTQwLTQwUzIgLTkgMiAyIiBmaWxsPSJub25lIiBzdHJva2U9IiNmOTczMTYiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9Ijc0Ii8+PC9zdmc+')] opacity-50 turn-right bg-no-repeat bg-right-top rounded-tr-[20px]"></div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-orange-50 rounded-xl text-orange-500"><FileText className="w-4 h-4" /></div>
                <span className="text-sm font-bold text-gray-700">Report</span>
              </div>
              <div>
                <h4 className="text-2xl font-black text-gray-900 leading-none">863</h4>
                <p className="text-xs font-semibold text-gray-400 mt-2 flex items-center gap-1">Last 7 days <span className="text-orange-400 font-bold ml-1">↗ 2.1%</span></p>
              </div>
            </div>

            <div className="bg-white rounded-[20px] p-5 shadow-sm border border-gray-50 relative overflow-hidden flex flex-col justify-between">
               <div className="absolute right-0 top-0 w-24 h-24 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTIgMmMwIDExLjEgOSAyMCAyMCAyMHM0MC05IDQwLTIwLTIwLTQwLTQwLTQwUzIgLTkgMiAyIiBmaWxsPSJub25lIiBzdHJva2U9IiMyMmM1NWUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9Ijc0Ii8+PC9zdmc+')] opacity-50 turn-right bg-no-repeat bg-right-top rounded-tr-[20px]"></div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-green-50 rounded-xl text-green-500"><Syringe className="w-4 h-4" /></div>
                <span className="text-sm font-bold text-gray-700">Inject</span>
              </div>
              <div>
                <h4 className="text-2xl font-black text-gray-900 leading-none">363</h4>
                <p className="text-xs font-semibold text-gray-400 mt-2 flex items-center gap-1">Last 7 days <span className="text-green-500 font-bold ml-1">↘ -2.1%</span></p>
              </div>
            </div>

            <div className="bg-white rounded-[20px] p-5 shadow-sm border border-gray-50 relative overflow-hidden flex flex-col justify-between">
              <div className="absolute right-0 top-0 w-24 h-24 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTIgMmMwIDExLjEgOSAyMCAyMCAyMHM0MC05IDQwLTIwLTIwLTQwLTQwLTQwUzIgLTkgMiAyIiBmaWxsPSJub25lIiBzdHJva2U9IiMzYjgyZjYiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9Ijc0Ii8+PC9zdmc+')] opacity-50 turn-right bg-no-repeat bg-right-top rounded-tr-[20px]"></div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-blue-50 rounded-xl text-blue-500"><Activity className="w-4 h-4" /></div>
                <span className="text-sm font-bold text-gray-700">Surgery</span>
              </div>
              <div>
                <h4 className="text-2xl font-black text-gray-900 leading-none">163</h4>
                <p className="text-xs font-semibold text-gray-400 mt-2 flex items-center gap-1">Last 7 days <span className="text-blue-500 font-bold ml-1">↗ 2.1%</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Average Patient Visit */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 relative transition-all">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-bold text-gray-900 text-lg">Average Patient Visit</h3>
            <button 
              onClick={() => setAvgVisitFilter(prev => prev === 'Monthly' ? 'Weekly' : 'Monthly')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50/50 text-blue-600 font-semibold text-xs border border-blue-100 hover:bg-blue-100"
            >
              {avgVisitFilter} <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-11 gap-6 h-52 items-end">
            <div className="md:col-span-8 h-full relative">
              <ResponsiveContainer key={avgVisitFilter} width="100%" height="100%" className="-ml-6">
                <BarChart data={currentAvgData} barSize={10} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 'bold' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 'bold' }} dx={-10} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }} />
                  <Bar dataKey="value" fill="#dbeafe" radius={[6, 6, 6, 6]} activeBar={{ fill: '#3b82f6', radius: [6,6,6,6] }}>
                    {currentAvgData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.name === 'Jun' || entry.name === 'W4' ? '#3b82f6' : '#bfdbfe'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="md:col-span-3 h-full flex flex-col justify-end gap-4 pb-6">
              <div className="flex gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-gray-50 flex-1 relative transform -translate-y-4">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 shadow-sm border border-white">
                    <User className="w-5 h-5 fill-current" />
                  </div>
                  <p className="text-gray-400 text-xs font-bold text-center mt-3 mb-1">This {avgVisitFilter.slice(0, -2)}</p>
                  <h4 className="text-xl font-black text-center text-gray-900">$12.9k</h4>
                  <p className="text-[#a5b4fc] text-[10px] font-bold text-center mt-1 flex items-center justify-center"><ArrowDownRight className="w-3 h-3 mr-0.5" /> -3.1%</p>
                </div>
                <div className="flex-1 p-2 flex flex-col items-center justify-end">
                  <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center text-orange-400 mb-2"><Users className="w-5 h-5 fill-current" /></div>
                  <p className="text-gray-400 text-[11px] font-bold text-center mb-0.5">Prior</p>
                  <h4 className="text-lg font-black text-center text-gray-900">$10.2k</h4>
                  <p className="text-orange-400 text-[10px] font-bold text-center flex items-center justify-center"><ArrowUpRight className="w-3 h-3 mr-0.5" /> +2.6%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 rounded-3xl p-6">
             <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-900 text-[15px]">Patient Visit By Gender</h3>
              <button onClick={() => setGenderFilter(prev => prev === 'Monthly' ? 'Weekly' : 'Monthly')} className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-blue-600 font-bold text-[11px] bg-blue-50/50">
                {genderFilter} <ChevronDown className="w-3 h-3" />
              </button>
            </div>
            
            <div className="h-40 w-full relative">
              <ResponsiveContainer key={genderFilter} width="100%" height="100%" className="-ml-4 -mb-2">
                <AreaChart data={currentGenderData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#cdd5df', fontSize: 10, fontWeight: 'bold'}} dy={8} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#cdd5df', fontSize: 10, fontWeight: 'bold'}} dx={-5} tickCount={5} />
                  <Tooltip contentStyle={{borderRadius: '10px'}} cursor={false} />
                  <Area type="monotone" dataKey="male" stroke="#3b82f6" strokeWidth={3} fill="transparent" activeDot={{ r: 4 }} />
                  <Area type="monotone" dataKey="female" stroke="#fbbf24" strokeWidth={3} fill="transparent" activeDot={{ r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex flex-col gap-4">
             <div className="bg-white shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 rounded-3xl p-5 flex flex-row items-center flex-1">
               <div className="flex flex-col flex-1 pl-2">
                 <span className="text-gray-900 font-bold text-sm mb-1">Total Male</span>
                 <span className="text-blue-400 text-[10px] font-bold mb-1 flex items-center gap-1"><ArrowUpRight className="w-3 h-3" /> 2.21%</span>
                 <h4 className="text-2xl font-black text-gray-900">60.02 %</h4>
               </div>
               <div className="flex-1 min-w-[100px]"><TinyLine key={genderFilter} color="#3b82f6" dataKey="male" data={currentGenderData} /></div>
             </div>

             <div className="bg-white shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 rounded-3xl p-5 flex flex-row items-center flex-1">
               <div className="flex flex-col flex-1 pl-2">
                 <span className="text-gray-900 font-bold text-sm mb-1">Total Female</span>
                 <span className="text-orange-300 text-[10px] font-bold mb-1 flex items-center gap-1"><ArrowDownRight className="w-3 h-3" /> -2.10%</span>
                 <h4 className="text-2xl font-black text-gray-900">30.00 %</h4>
               </div>
               <div className="flex-1 min-w-[100px]"><TinyLine key={genderFilter} color="#fbbf24" dataKey="female" data={currentGenderData} /></div>
             </div>
          </div>
        </div>

      </div>

      {/* === RIGHT COLUMN CONTENT === */}
      <div className="xl:col-span-5 flex flex-col space-y-6">
        
        {/* Donut Chart */}
        <div className="bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 p-6 relative flex flex-col items-center">
           <div className="flex justify-between w-full mb-2">
             <h3 className="font-bold text-gray-900 text-[15px]">Patient Visit By Department</h3>
             <button 
               onClick={() => setDeptFilter(deptFilter === 'Monthly' ? 'Weekly' : 'Monthly')}
               className="flex items-center gap-1 text-blue-500 hover:text-blue-700 bg-blue-50 px-2 py-1 rounded-lg font-bold text-[10px] transition-colors"
             >
               {deptFilter} <ChevronDown className="w-3 h-3" />
             </button>
           </div>
           
           <div className="flex flex-row items-center justify-between w-full mt-4 pr-4">
             <div className="relative w-[50%] h-[160px] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform duration-300">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={currentPieData} innerRadius={45} outerRadius={65} paddingAngle={5} dataKey="value" stroke="none" cornerRadius={8}>
                      {currentPieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[10px] font-bold text-gray-400">Overall</span>
                  <span className="text-lg font-black text-gray-900 leading-none mt-1">{currentPieData[0].value}%</span>
                </div>
             </div>

             <div className="flex flex-col gap-3 w-[45%]">
               {currentPieData.slice(1).map((item, idx) => (
                 <div key={idx} className="flex justify-between items-start w-full group cursor-pointer">
                   <div className="flex items-center gap-2">
                     <span className="w-2.5 h-2.5 rounded-full shadow-sm group-hover:scale-125 transition-transform" style={{ backgroundColor: item.color }}></span>
                     <span className="text-xs font-bold text-gray-400 group-hover:text-gray-800 transition-colors">{item.name}</span>
                   </div>
                   <span className="text-sm font-bold text-gray-900">{item.value}%</span>
                 </div>
               ))}
             </div>
           </div>
        </div>

        {/* Reported Cases */}
        <div className="bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 p-6 flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-gray-900 text-[15px]">Reported Cases</h3>
             <button 
               onClick={() => setCasesTarget(casesTarget === 'Neurology' ? 'Cardiology' : 'Neurology')}
               className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-blue-600 font-bold text-[11px] bg-blue-50/50 hover:bg-blue-100 transition-colors"
             >
               {casesTarget} <ChevronDown className="w-3 h-3" />
             </button>
           </div>

           <div className="relative flex-1 min-h-[220px]">
             <div className="absolute inset-0 z-0 flex justify-between ml-10 mb-8 border-b border-gray-100">
               {[1,2,3,4,5,6,7].map(i => <div key={i} className="h-full border-r border-gray-100"></div>)}
             </div>
             <ResponsiveContainer key={casesTarget} width="100%" height="100%" className="-ml-6 relative z-10 pt-10 hover:cursor-crosshair">
                <LineChart data={currentCasesData}>
                  <Line type="monotone" dataKey="positive" stroke="#3b82f6" strokeWidth={3} dot={false} activeDot={{r: 6, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2}} />
                  <Line type="monotone" dataKey="negative" stroke="#fbbf24" strokeWidth={3} dot={false} activeDot={{r: 6, fill: '#fbbf24', stroke: '#fff', strokeWidth: 2}} />
                  <Tooltip contentStyle={{borderRadius: '10px'}} />
                </LineChart>
             </ResponsiveContainer>
           </div>

           <div className="flex justify-between items-center mt-2 border-t border-gray-50 pt-4">
             <div className="flex gap-4">
               <span className="flex items-center gap-2 text-[10px] font-bold text-gray-500"><span className="w-2.5 h-1 rounded-full bg-blue-500"></span> Positive</span>
               <span className="flex items-center gap-2 text-[10px] font-bold text-gray-500"><span className="w-2.5 h-1 rounded-full bg-orange-400"></span> Negative</span>
             </div>
             <span className="text-[10px] font-bold text-orange-400 hover:underline cursor-pointer">Updated Last Week</span>
           </div>
        </div>

        {/* Activity List via Context filtering */}
        <div className="bg-white rounded-3xl shadow-[0_2px_18px_rgba(0,0,0,0.02)] border border-gray-50 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-4">
             <h3 className="font-bold text-gray-900 text-[15px]">
               Recent Activity {activeDate && <span className="text-blue-500">({activeDate.getDate()} {activeDate.toLocaleString('default', { month: 'short' })})</span>}
             </h3>
             {activeDate && (
                <button onClick={() => setActiveDate(null)} className="text-[10px] font-bold text-gray-400 hover:text-rose-500">
                  x Clear Filter
                </button>
             )}
           </div>

           <div className="flex flex-col gap-4 mt-2 h-[260px] overflow-y-auto no-scrollbar pr-2">
             {filteredActivities.length === 0 ? (
               <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 text-sm font-medium">
                 {/* Visual state handler */}
                 <FileText className="w-8 h-8 text-gray-200 mb-2" />
                 No activities on this date.
               </div>
             ) : (
               filteredActivities.map((user) => (
                 <div 
                   key={user.id} 
                   onClick={() => setActivePatientModal(user)}
                   className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group"
                 >
                   <div className="flex items-center gap-3">
                     <img src={user.img} alt={user.name} className="w-10 h-10 rounded-xl object-cover shadow-sm border border-gray-100" />
                     <div className="flex flex-col">
                       <span className="text-xs font-bold text-gray-900">{user.name}</span>
                       <span className="text-[10px] font-semibold text-gray-400">{user.time}</span>
                     </div>
                   </div>
                   <div className="flex items-center gap-6">
                     <span className="text-xs font-bold text-gray-600 hidden sm:block">{user.dept}</span>
                     <div className="w-5 h-5 bg-white shadow-sm border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 group-hover:border-blue-300 group-hover:text-blue-500 transition-colors">
                       <span className="text-xs font-bold leading-none mb-1">:</span>
                     </div>
                   </div>
                 </div>
               ))
             )}
           </div>
        </div>

      </div>
    </div>
  );
}