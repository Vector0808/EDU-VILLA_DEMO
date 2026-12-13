import React, { useState } from 'react';
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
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
      <aside className="w-[270px] grid-cols-[270px_1fr] h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
        <ADSidemenu />
      </aside>
      <main className="overflow-y-auto w-[100vw] h-screen bg-[var(--bg-app)]">
        <div className="min-h-screen bg-[var(--bg-app)] pr-8 pl-[30px] font-sans pb-[30px]">
          {/* Header */}
          <div className="flex pt-[10px] flex-row justify-between items-center mb-[10px]">
            <h1 className="justify-start text-[var(--text-brand)] text-4xl font-[Poppins] font-semibold uppercase">
              DAILY PERFORMANCE
            </h1>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <div className="flex items-center space-x-[15px]">
                <div className="bg-[var(--bg-brand)] text-white w-[40px] h-[40px] rounded-full flex items-center justify-center text-lg">
                  👤
                </div>
                <div className="text-sm text-[var(--text-primary)]">
                  <div className="font-semibold uppercase">{admininfo?.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">{admininfo?.email}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-b border-[var(--border-brand)] mt-[16px] -mx-8 mb-[30px]"></div>
          
          {/* Top KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] p-5 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[var(--text-subtle)] font-medium">Overall Attendance</p>
                <div className="w-8 h-8 rounded-full bg-[var(--bg-info-soft)] flex items-center justify-center text-[var(--text-info)]">
                  <Activity size={18} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-secondary)]">89.5%</h3>
              <p className="text-xs text-[var(--text-success)] flex items-center gap-1 mt-1 font-medium">
                <TrendingUp size={12} /> +2.4% from yesterday
              </p>
            </div>
            
            <div className="bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] p-5 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[var(--text-subtle)] font-medium">Assignments Done</p>
                <div className="w-8 h-8 rounded-full bg-[var(--bg-success-soft)] flex items-center justify-center text-[var(--text-success)]">
                  <CheckCircle size={18} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-secondary)]">143</h3>
              <p className="text-xs text-[var(--text-success)] flex items-center gap-1 mt-1 font-medium">
                <TrendingUp size={12} /> +12 today
              </p>
            </div>
            
            <div className="bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] p-5 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[var(--text-subtle)] font-medium">Pending Tasks</p>
                <div className="w-8 h-8 rounded-full bg-orange-500/15 flex items-center justify-center text-orange-500">
                  <Clock size={18} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-secondary)]">28</h3>
              <p className="text-xs text-[var(--text-danger)] flex items-center gap-1 mt-1 font-medium">
                <TrendingDown size={12} /> -5 from yesterday
              </p>
            </div>
            
            <div className="bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] p-5 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[var(--text-subtle)] font-medium">Absenteeism</p>
                <div className="w-8 h-8 rounded-full bg-[var(--bg-danger-soft)] flex items-center justify-center text-[var(--text-danger)]">
                  <XCircle size={18} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-secondary)]">10.5%</h3>
              <p className="text-xs text-[var(--text-success)] flex items-center gap-1 mt-1 font-medium">
                <TrendingDown size={12} /> Better than average
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Class Performance Table */}
            <div className="lg:col-span-2 bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] overflow-hidden flex flex-col">
              <div className="p-5 border-b border-[var(--border-card-subtle)]">
                <h2 className="text-lg font-bold text-[var(--text-secondary)] font-['Poppins']">Class Performance Breakdown</h2>
              </div>
              <div className="p-0 flex-1 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[var(--bg-table-header-soft)] text-[var(--text-subtle)] text-xs uppercase tracking-wider">
                      <th className="py-3 px-6 font-medium">Class Name</th>
                      <th className="py-3 px-6 font-medium">Attendance</th>
                      <th className="py-3 px-6 font-medium">Assignments</th>
                      <th className="py-3 px-6 font-medium">Trend</th>
                      <th className="py-3 px-6 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-card-subtle)]">
                    {performanceData.map((row) => (
                      <tr key={row.id} className="hover:bg-[var(--bg-table-row-hover)] transition-colors">
                        <td className="py-4 px-6 text-sm font-semibold text-[var(--text-secondary)]">{row.class}</td>
                        <td className="py-4 px-6 text-sm text-[var(--text-muted)] font-medium">{row.attendance}</td>
                        <td className="py-4 px-6 text-sm text-[var(--text-muted)]">{row.assignments}</td>
                        <td className="py-4 px-6 text-sm">
                          {row.trend === 'up' ? (
                            <TrendingUp className="text-[var(--text-success)]" size={16} />
                          ) : (
                            <TrendingDown className="text-[var(--text-danger)]" size={16} />
                          )}
                        </td>
                        <td className="py-4 px-6 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            row.status === 'Excellent' ? 'bg-[var(--bg-success-soft)] text-[var(--text-success)]' :
                            row.status === 'Needs Attention' ? 'bg-[var(--bg-danger-soft)] text-[var(--text-danger)]' :
                            'bg-[var(--bg-info-soft)] text-[var(--text-info)]'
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
            <div className="bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] overflow-hidden flex flex-col">
              <div className="p-5 border-b border-[var(--border-card-subtle)]">
                <h2 className="text-lg font-bold text-[var(--text-secondary)] font-['Poppins']">Activity Logs</h2>
              </div>
              <div className="p-5 flex-1 space-y-5">
                {recentLogs.map((log) => (
                  <div key={log.id} className="relative pl-4 border-l-2 border-[var(--border-card)] pb-2 last:pb-0 last:border-transparent">
                    <div className={`absolute -left-[5px] top-1 w-2 h-2 rounded-full ${
                      log.type === 'warning' ? 'bg-orange-500' :
                      log.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                    }`}></div>
                    <p className="text-xs text-[var(--text-faint)] font-semibold mb-1">{log.time}</p>
                    <p className="text-sm text-[var(--text-body)]">{log.message}</p>
                  </div>
                ))}
                
                <button className="w-full mt-2 py-2 text-sm text-[var(--text-brand-alt)] font-semibold hover:bg-[var(--bg-table-row-hover)] rounded-md transition-colors border border-[var(--border-card)]">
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
