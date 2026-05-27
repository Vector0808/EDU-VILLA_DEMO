import React, { useState } from 'react';
import ADSidemenu from "./ADSidemenu";
import { Activity, CheckCircle, Clock, XCircle, TrendingUp, TrendingDown } from "lucide-react";

const DailyPerformance = () => {
  const admininfo = JSON.parse(localStorage.getItem("adminInfo")) || { name: 'ADMIN', email: 'admin@example.com' };

  const [performanceData] = useState([
    { id: 1, class: 'Class 10 - A', attendance: '95%', assignments: '45/50', status: 'Excellent', trend: 'up' },
    { id: 2, class: 'Class 9 - B', attendance: '88%', assignments: '38/45', status: 'Good', trend: 'up' },
    { id: 3, class: 'Class 11 - Sci', attendance: '75%', assignments: '20/40', status: 'Needs Attention', trend: 'down' },
    { id: 4, class: 'Class 8 - A', attendance: '92%', assignments: '40/42', status: 'Excellent', trend: 'up' },
  ]);

  const [recentLogs] = useState([
    { id: 1, time: '10:30 AM', message: 'Class 10 Science assignment submission deadline passed.', type: 'warning' },
    { id: 2, time: '09:15 AM', message: 'Teacher Rahul marked 100% attendance for Class 9.', type: 'success' },
    { id: 3, time: '08:00 AM', message: 'Daily performance tracking initiated for all classes.', type: 'info' },
  ]);

  return (
    <div className="mx-auto flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr] h-screen bg-[#586734] sticky top-0 left-0">
        <ADSidemenu />
      </aside>
      <main className="overflow-y-auto w-[100vw] h-screen bg-white">
        <div className="min-h-screen bg-[#F0EADC] pr-8 pl-[30px] font-sans pb-[30px]">
          {/* Header */}
          <div className="flex pt-[10px] flex-row justify-between items-center mb-[10px]">
            <h1 className="justify-start text-[#576238] text-4xl font-[Poppins] font-semibold uppercase">
              DAILY PERFORMANCE
            </h1>
            <div className="flex items-center space-x-[15px]">
              <div className="bg-[#586734] text-white w-[40px] h-[40px] rounded-full flex items-center justify-center text-lg">
                👤
              </div>
              <div className="text-sm text-black">
                <div className="font-semibold uppercase">{admininfo?.name}</div>
                <div className="text-xs">{admininfo?.email}</div>
              </div>
            </div>
          </div>
          <div className="border-b border-[#576238] mt-[16px] -mx-8 mb-[30px]"></div>
          
          {/* Top KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-500 font-medium">Overall Attendance</p>
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                  <Activity size={18} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">89.5%</h3>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1 font-medium">
                <TrendingUp size={12} /> +2.4% from yesterday
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-500 font-medium">Assignments Done</p>
                <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-500">
                  <CheckCircle size={18} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">143</h3>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1 font-medium">
                <TrendingUp size={12} /> +12 today
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-500 font-medium">Pending Tasks</p>
                <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                  <Clock size={18} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">28</h3>
              <p className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                <TrendingDown size={12} /> -5 from yesterday
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-500 font-medium">Absenteeism</p>
                <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                  <XCircle size={18} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">10.5%</h3>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1 font-medium">
                <TrendingDown size={12} /> Better than average
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Class Performance Table */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="p-5 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 font-['Poppins']">Class Performance Breakdown</h2>
              </div>
              <div className="p-0 flex-1 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                      <th className="py-3 px-6 font-medium">Class Name</th>
                      <th className="py-3 px-6 font-medium">Attendance</th>
                      <th className="py-3 px-6 font-medium">Assignments</th>
                      <th className="py-3 px-6 font-medium">Trend</th>
                      <th className="py-3 px-6 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {performanceData.map((row) => (
                      <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-6 text-sm font-semibold text-gray-800">{row.class}</td>
                        <td className="py-4 px-6 text-sm text-gray-600 font-medium">{row.attendance}</td>
                        <td className="py-4 px-6 text-sm text-gray-600">{row.assignments}</td>
                        <td className="py-4 px-6 text-sm">
                          {row.trend === 'up' ? (
                            <TrendingUp className="text-green-500" size={16} />
                          ) : (
                            <TrendingDown className="text-red-500" size={16} />
                          )}
                        </td>
                        <td className="py-4 px-6 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            row.status === 'Excellent' ? 'bg-green-100 text-green-700' :
                            row.status === 'Needs Attention' ? 'bg-red-100 text-red-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Activity Log */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="p-5 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 font-['Poppins']">Activity Logs</h2>
              </div>
              <div className="p-5 flex-1 space-y-5">
                {recentLogs.map((log) => (
                  <div key={log.id} className="relative pl-4 border-l-2 border-gray-200 pb-2 last:pb-0 last:border-transparent">
                    <div className={`absolute -left-[5px] top-1 w-2 h-2 rounded-full ${
                      log.type === 'warning' ? 'bg-orange-500' :
                      log.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                    }`}></div>
                    <p className="text-xs text-gray-400 font-semibold mb-1">{log.time}</p>
                    <p className="text-sm text-gray-700">{log.message}</p>
                  </div>
                ))}
                
                <button className="w-full mt-2 py-2 text-sm text-[#586734] font-semibold hover:bg-gray-50 rounded-md transition-colors border border-gray-200">
                  View All Logs
                </button>
              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default DailyPerformance;
