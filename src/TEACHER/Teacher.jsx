import React from 'react';
import TSidemenu from './TSidemenu';
import { FaUserPlus, FaTrophy } from 'react-icons/fa';

const Teacher = () => {
  return (
    <div className="flex min-h-screen bg-[#F4EFE6] font-['Poppins',sans-serif]">
      {/* Sidebar */}
      <TSidemenu />

      {/* Main Content Area */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto w-full">
        
        {/* Header Information */}
        <div className="mb-10 text-gray-900">
          <div className="flex flex-col md:flex-row gap-2 md:gap-16 mb-2 text-[17px] font-bold">
            <span>Name : Raihan Raza</span>
            <span>Ph No: 9556842525</span>
          </div>
          <div className="text-[17px] font-bold">
            Email : mdraihanraza88@gmail.com
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* ----- ROW 1 ----- */}
          
          {/* Card 1: Generate Live Class Link */}
          <div className="bg-white rounded-lg p-5 shadow-sm flex flex-col">
            <h3 className="font-bold text-gray-900 text-[17px] mb-4">Generate Live Class Link</h3>
            <div className="space-y-4 flex-1 flex flex-col">
              <div>
                <label className="block text-[15px] font-medium text-gray-800 mb-1">Subject</label>
                <select className="w-full border border-gray-200 rounded-md p-2.5 text-gray-600 outline-none focus:border-[#C2C6E0] transition-colors text-sm">
                  <option>Select</option>
                  <option>Mathematics</option>
                  <option>Science</option>
                  <option>English</option>
                </select>
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-[15px] font-medium text-gray-800 mb-1">Class</label>
                  <input 
                    type="date" 
                    className="w-full border border-gray-200 rounded-md p-2.5 text-gray-500 outline-none focus:border-[#C2C6E0] transition-colors bg-white text-sm" 
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[15px] font-medium text-gray-800 mb-1">Time</label>
                  <input 
                    type="time" 
                    className="w-full border border-gray-200 rounded-md p-2.5 text-gray-500 outline-none focus:border-[#C2C6E0] transition-colors bg-white text-sm" 
                  />
                </div>
              </div>
              <div className="mt-auto pt-4">
                  <button className="w-full bg-[#C2C7E2] text-white font-semibold py-2.5 rounded-md hover:bg-[#A8AED4] transition-colors">
                    Generate Link
                  </button>
              </div>
            </div>
          </div>

          {/* Card 2: Notices (Spans 2 columns on large screens) */}
          <div className="lg:col-span-2 flex flex-col space-y-3">
             <h3 className="font-bold text-gray-900 text-[17px] ml-1">Notices</h3>
             <div className="space-y-4">
               {/* Notice 1 */}
               <div className="bg-white rounded-lg shadow-sm p-4 flex gap-4 items-start pb-5">
                  <div className="h-[42px] w-[42px] bg-[#EEF2E6] text-[#697B41] rounded-full flex items-center justify-center flex-shrink-0">
                     <FaUserPlus className="text-xl" />
                  </div>
                  <div className="flex flex-col w-full">
                    <div className="flex justify-between items-center w-full mb-1">
                      <span className="font-bold text-gray-900 text-[15px]">Admin</span>
                      <span className="text-xs text-gray-400 font-medium tracking-wide">22 minutes ago</span>
                    </div>
                    <p className="text-[14px] font-medium text-gray-600 mt-0.5">Teacher meeting at 10:00 AM tomorrow</p>
                  </div>
               </div>

               {/* Notice 2 */}
               <div className="bg-white rounded-lg shadow-sm p-4 flex gap-4 items-start pb-5">
                  <div className="h-[42px] w-[42px] bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher123" alt="avatar" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-col w-full">
                    <div className="flex justify-between items-center w-full mb-1">
                      <span className="font-bold text-gray-900 text-[15px]">Student Issue</span>
                      <span className="text-xs text-gray-400 font-medium tracking-wide">2 hrs ago</span>
                    </div>
                    <p className="text-[14px] font-medium text-gray-600 mt-0.5">Please consider my leave application!</p>
                  </div>
               </div>
             </div>
          </div>


          {/* ----- ROW 2 ----- */}
          
          {/* Card 3: Competition Leaderboard Monthly */}
          <div className="bg-white rounded-lg shadow-sm flex flex-col px-0 pt-5 pb-0 overflow-hidden min-h-[260px]">
            <h3 className="font-bold text-gray-900 text-[17px] mb-4 px-5">Competition Leaderboard Monthly</h3>
            
            <div className="flex text-sm bg-white">
              <button className="bg-[#E4E6F1] text-gray-800 font-semibold px-6 py-2.5 rounded-tr-lg">Positions</button>
              <button className="bg-[#F6F7FA] text-gray-400 font-semibold px-6 py-2.5 hover:text-gray-600 flex-1 text-left">Leaders</button>
              <div className="bg-[#F6F7FA] flex items-center justify-center px-4 w-12">
                <span className="tracking-widest text-gray-400 font-bold mb-2">...</span>
              </div>
            </div>

            <div className="flex-1 p-5 space-y-4 bg-white">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-3">
                  <FaTrophy className="text-[#D4AF37] text-xl" />
                  <span className="font-semibold text-gray-900 text-[15px]">Student A</span>
                </div>
                <span className="text-[#8FAC60] font-semibold text-[15px]">185</span>
              </div>
              <div className="flex items-center justify-between pb-2">
                <div className="flex items-center gap-3">
                  <FaTrophy className="text-[#B5B5B5] text-xl" />
                  <span className="font-semibold text-gray-900 text-[15px]">Student B</span>
                </div>
                <span className="text-[#8FAC60] font-semibold text-[15px]">170</span>
              </div>
            </div>
          </div>

          {/* Card 4: Raise an Issue */}
          <div className="bg-white rounded-lg p-5 shadow-sm flex flex-col min-h-[260px]">
            <h3 className="font-bold text-gray-900 text-[17px] mb-4">Raise an Issue</h3>
            
            <div className="flex text-sm mb-4 rounded overflow-hidden">
              <button className="flex-1 bg-white border-y border-l border-gray-300 text-gray-700 font-semibold py-1.5 px-2 hover:bg-gray-50 transition-colors">Send to Admin</button>
              <button className="flex-1 bg-[#C2C7E2] text-white font-semibold py-1.5 px-2">Send to Teacher</button>
            </div>
            
            <div className="flex-1 flex flex-col mb-4">
              <label className="text-[14px] font-medium text-gray-700 mb-1 ml-0.5">Application Details</label>
              <textarea 
                className="w-full border border-gray-200 rounded-md p-3 text-sm outline-none resize-none flex-1 focus:border-[#C2C6E0] transition-colors placeholder:text-gray-300 placeholder:font-light" 
                placeholder="Application Details"
              ></textarea>
            </div>
            
            <div className="flex justify-end mt-auto">
               <button className="bg-[#C2C7E2] text-white font-semibold py-1.5 px-8 rounded hover:bg-[#A8AED4] transition-colors">
                 Send
               </button>
            </div>
          </div>

          {/* Card 5: Generate Exam Link */}
          <div className="bg-white rounded-lg p-5 shadow-sm flex flex-col min-h-[260px]">
            <h3 className="font-bold text-gray-900 text-[17px] mb-4">Generate Exam Link</h3>
            <div className="space-y-4 flex-1 flex flex-col">
              <div>
                <label className="block text-[15px] font-medium text-gray-800 mb-1">Subject</label>
                <select className="w-full border border-gray-200 rounded-md p-2.5 text-gray-600 outline-none focus:border-[#C2C6E0] transition-colors text-sm">
                  <option>Select</option>
                  <option>Mathematics</option>
                  <option>Science</option>
                  <option>English</option>
                </select>
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-[15px] font-medium text-gray-800 mb-1">Date</label>
                  <input 
                    type="date" 
                    className="w-full border border-gray-200 rounded-md p-2.5 text-gray-500 outline-none focus:border-[#C2C6E0] transition-colors bg-white text-sm" 
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[15px] font-medium text-gray-800 mb-1">Time</label>
                  <input 
                    type="time" 
                    className="w-full border border-gray-200 rounded-md p-2.5 text-gray-500 outline-none focus:border-[#C2C6E0] transition-colors bg-white text-sm" 
                  />
                </div>
              </div>
              <div className="mt-auto pt-4">
                  <button className="w-full bg-[#C2C7E2] text-white font-semibold py-2.5 rounded-md hover:bg-[#A8AED4] transition-colors">
                    Generate Link
                  </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Teacher;
