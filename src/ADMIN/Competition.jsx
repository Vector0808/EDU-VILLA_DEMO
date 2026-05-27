import React, { useState } from 'react';
import ADSidemenu from "./ADSidemenu";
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
      <aside className="w-[270px] grid-cols-[270px_1fr] h-screen bg-[#586734] sticky top-0 left-0">
        <ADSidemenu />
      </aside>
      <main className="overflow-y-auto w-[100vw] h-screen bg-white">
        <div className="min-h-screen bg-[#F0EADC] pr-8 pl-[30px] font-sans pb-[30px]">
          {/* Header */}
          <div className="flex pt-[10px] flex-row justify-between items-center mb-[10px]">
            <h1 className="justify-start text-[#38283E] text-4xl font-[Poppins] font-semibold uppercase">
              COMPETITION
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
          <div className="border-b border-[#38283E] mt-[16px] -mx-8 mb-[30px]"></div>
          
          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Trophy size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Total Competitions</p>
                <h3 className="text-2xl font-bold text-gray-800">12</h3>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Active This Month</p>
                <h3 className="text-2xl font-bold text-gray-800">3</h3>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                <Users size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Total Participants</p>
                <h3 className="text-2xl font-bold text-gray-800">250</h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Competitions List */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-800 font-['Poppins']">Recent Competitions</h2>
                <button className="flex items-center gap-2 bg-[#586734] hover:bg-[#4a572c] text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
                  <Plus size={16} /> New Competition
                </button>
              </div>
              <div className="p-0 flex-1">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm">
                      <th className="py-3 px-6 font-medium">Competition Name</th>
                      <th className="py-3 px-6 font-medium">Date</th>
                      <th className="py-3 px-6 font-medium">Participants</th>
                      <th className="py-3 px-6 font-medium">Status</th>
                      <th className="py-3 px-6 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {competitions.map((comp) => (
                      <tr key={comp.id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-6 text-sm font-semibold text-gray-800">{comp.title}</td>
                        <td className="py-4 px-6 text-sm text-gray-600">{comp.date}</td>
                        <td className="py-4 px-6 text-sm text-gray-600">{comp.participants}</td>
                        <td className="py-4 px-6 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            comp.status === 'Active' ? 'bg-green-100 text-green-700' :
                            comp.status === 'Upcoming' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {comp.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button className="text-gray-400 hover:text-gray-600">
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
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 font-['Poppins'] flex items-center gap-2">
                  <Award className="text-yellow-500" size={20} /> Top Performers
                </h2>
              </div>
              <div className="p-6 flex-1 space-y-4">
                {leaderboard.map((student, index) => (
                  <div key={student.rank} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        index === 0 ? 'bg-yellow-100 text-yellow-700' :
                        index === 1 ? 'bg-gray-200 text-gray-700' :
                        index === 2 ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        #{student.rank}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.class}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#586734]">{student.points}</p>
                      <p className="text-xs text-gray-400">pts</p>
                    </div>
                  </div>
                ))}
                <button className="w-full mt-4 py-2 text-sm text-[#586734] font-semibold hover:bg-gray-50 rounded-md transition-colors border border-transparent hover:border-gray-200">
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
