import React, { useState } from 'react';
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import { Trophy, Calendar, Users, Plus, Award, MoreVertical } from "lucide-react";

const Competition = () => {
  const admininfo = JSON.parse(localStorage.getItem("adminInfo")) || { name: 'ADMIN', email: 'admin@example.com' };

  const [competitions] = useState([
    { id: 1, title: 'Annual Coding Hackathon', date: 'Oct 15, 2026', status: 'Upcoming', participants: 45 },
    { id: 2, title: 'Science Fair 2026', date: 'Sep 20, 2026', status: 'Active', participants: 120 },
    { id: 3, title: 'Math Olympiad', date: 'Aug 05, 2026', status: 'Completed', participants: 85 },
  ]);

  const [leaderboard] = useState([
    { rank: 1, name: 'Alice Smith', class: 'Class 10', points: 950 },
    { rank: 2, name: 'Bob Johnson', class: 'Class 9', points: 890 },
    { rank: 3, name: 'Charlie Brown', class: 'Class 11', points: 850 },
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
              COMPETITION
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
          
          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--bg-info-soft)] flex items-center justify-center text-[var(--text-info)]">
                <Trophy size={24} />
              </div>
              <div>
                <p className="text-sm text-[var(--text-subtle)] font-medium">Total Competitions</p>
                <h3 className="text-2xl font-bold text-[var(--text-secondary)]">12</h3>
              </div>
            </div>
            <div className="bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--bg-success-soft)] flex items-center justify-center text-[var(--text-success)]">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-sm text-[var(--text-subtle)] font-medium">Active This Month</p>
                <h3 className="text-2xl font-bold text-[var(--text-secondary)]">3</h3>
              </div>
            </div>
            <div className="bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--bg-purple-soft)] flex items-center justify-center text-[var(--text-purple)]">
                <Users size={24} />
              </div>
              <div>
                <p className="text-sm text-[var(--text-subtle)] font-medium">Total Participants</p>
                <h3 className="text-2xl font-bold text-[var(--text-secondary)]">250</h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Competitions List */}
            <div className="lg:col-span-2 bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] overflow-hidden flex flex-col">
              <div className="p-6 border-b border-[var(--border-card-subtle)] flex justify-between items-center">
                <h2 className="text-lg font-bold text-[var(--text-secondary)] font-['Poppins']">Recent Competitions</h2>
                <button className="flex items-center gap-2 bg-[var(--bg-brand)] hover:bg-[var(--bg-brand-hover)] text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
                  <Plus size={16} /> New Competition
                </button>
              </div>
              <div className="p-0 flex-1">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[var(--bg-table-header-soft)] text-[var(--text-subtle)] text-sm">
                      <th className="py-3 px-6 font-medium">Competition Name</th>
                      <th className="py-3 px-6 font-medium">Date</th>
                      <th className="py-3 px-6 font-medium">Participants</th>
                      <th className="py-3 px-6 font-medium">Status</th>
                      <th className="py-3 px-6 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-card-subtle)]">
                    {competitions.map((comp) => (
                      <tr key={comp.id} className="hover:bg-[var(--bg-table-row-hover)] transition-colors">
                        <td className="py-4 px-6 text-sm font-semibold text-[var(--text-secondary)]">{comp.title}</td>
                        <td className="py-4 px-6 text-sm text-[var(--text-muted)]">{comp.date}</td>
                        <td className="py-4 px-6 text-sm text-[var(--text-muted)]">{comp.participants}</td>
                        <td className="py-4 px-6 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            comp.status === 'Active' ? 'bg-[var(--bg-success-soft)] text-[var(--text-success)]' :
                            comp.status === 'Upcoming' ? 'bg-[var(--bg-info-soft)] text-[var(--text-info)]' :
                            'bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]'
                          }`}>
                            {comp.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button className="text-[var(--text-faint)] hover:text-[var(--text-muted)]">
                            <MoreVertical size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-card)] overflow-hidden flex flex-col">
              <div className="p-6 border-b border-[var(--border-card-subtle)]">
                <h2 className="text-lg font-bold text-[var(--text-secondary)] font-['Poppins'] flex items-center gap-2">
                  <Award className="text-yellow-500" size={20} /> Top Performers
                </h2>
              </div>
              <div className="p-6 flex-1 space-y-4">
                {leaderboard.map((student, index) => (
                  <div key={student.rank} className="flex items-center justify-between p-4 rounded-lg border border-[var(--border-card-subtle)] bg-[var(--bg-card-subtle)]">
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        index === 0 ? 'bg-yellow-500/20 text-yellow-500' :
                        index === 1 ? 'bg-[var(--bg-neutral-badge)] text-[var(--text-secondary)]' :
                        index === 2 ? 'bg-orange-500/20 text-orange-400' : 'bg-[var(--bg-neutral-badge)] text-[var(--text-muted)]'
                      }`}>
                        #{student.rank}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[var(--text-secondary)]">{student.name}</p>
                        <p className="text-xs text-[var(--text-subtle)]">{student.class}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[var(--text-brand-alt)]">{student.points}</p>
                      <p className="text-xs text-[var(--text-faint)]">pts</p>
                    </div>
                  </div>
                ))}
                <button className="w-full mt-4 py-2 text-sm text-[var(--text-brand-alt)] font-semibold hover:bg-[var(--bg-table-row-hover)] rounded-md transition-colors border border-transparent hover:border-[var(--border-card)]">
                  View Full Leaderboard
                </button>
              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default Competition;
