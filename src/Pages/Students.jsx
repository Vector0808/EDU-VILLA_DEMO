import React, { useState } from 'react';
import Sidemenu from './Sidemenu';
import { FaPlus, FaPaperPlane, FaRegImage } from 'react-icons/fa';

const Students = () => {
  const [activeTabLeft, setActiveTabLeft] = useState('Live Classes');
  const [activeTabRight, setActiveTabRight] = useState('Links');

  return (
    <div className="flex h-screen bg-[#EBE5D9] font-['Poppins',sans-serif] overflow-hidden">
      {/* Sidebar */}
      <Sidemenu />

      {/* Main Content Area */}
      <div className="flex-1 p-6 lg:p-8 overflow-y-auto w-full">
        
        {/* Header Information */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 mb-8">
          <div className="flex flex-col items-center">
            <div className="relative w-[85px] h-[85px] rounded-full border border-gray-500 bg-white flex items-center justify-center p-1">
              <div className="w-full h-full bg-white rounded-full overflow-hidden border border-gray-200">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Student1&backgroundColor=ffffff" alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-[26px] h-[26px] rounded-full border border-gray-400 bg-white flex items-center justify-center shadow-sm cursor-pointer hover:bg-gray-50 text-gray-500 font-light">
                 <FaPlus className="text-[10px]" />
              </div>
            </div>
            <div className="mt-2 w-16 h-2 bg-white rounded-full shadow-sm"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-24 gap-y-3 md:gap-y-6 text-black font-bold text-[14px] sm:text-[16px] text-center md:text-left">
             <div>Name : Raihan Raza</div>
             <div>Roll no : 01</div>
             <div>Class : IX</div>
             <div>Ph No: 9556842525</div>
          </div>
        </div>

        {/* Dashboard Grid - 2x2 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* ----- Top Left: Live Classes / Exam Links ----- */}
          <div className="bg-white flex flex-col overflow-hidden min-h-[300px]">
            <div className="flex bg-[#F5EDFD]">
              <button 
                className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 font-bold text-[12px] sm:text-[13px] ${activeTabLeft === 'Live Classes' ? 'bg-[#D6C1F2] text-black' : 'text-gray-500 hover:bg-[#eae0f5]'}`}
                onClick={() => setActiveTabLeft('Live Classes')}
              >
                Live Classes
              </button>
              <button 
                className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 font-bold text-[12px] sm:text-[13px] ${activeTabLeft === 'Exam Links' ? 'bg-[#D6C1F2] text-black' : 'text-gray-500 hover:bg-[#eae0f5]'}`}
                onClick={() => setActiveTabLeft('Exam Links')}
              >
                Exam Links
              </button>
            </div>
            
            <div className="p-5 flex-1 flex flex-col space-y-4">
               {[
                 { name: 'Quran', url: 'https://meet.jit.st........................' },
                 { name: 'English', url: 'https://meet.jit.st........................' },
                 { name: 'Arabic', url: 'https://meet.jit.st........................' },
                 { name: 'Farsi', url: 'https://meet.jit.st........................' },
                 { name: 'Hikmot', url: 'https://meet.jit.st........................' }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-1 border-b sm:border-none border-gray-100 pb-3 sm:pb-0">
                     <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-1 sm:gap-2 w-full sm:w-auto overflow-hidden">
                        <span className="font-bold text-black text-[13px] w-14">{item.name}</span>
                        <span className="text-[#007BFF] text-[13px] tracking-widest font-semibold truncate w-full sm:w-auto">'{item.url}'</span>
                     </div>
                     <button className="bg-[#586734] text-white px-5 py-1.5 text-[12px] font-semibold hover:bg-[#4a572c] transition-colors w-full sm:w-auto mt-2 sm:mt-0">
                       Join Now
                     </button>
                  </div>
               ))}
            </div>
          </div>

          {/* ----- Top Right: Admin Notices ----- */}
          <div className="bg-white flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[#A471E2] text-black font-bold text-[14px] px-5 py-2.5 w-max">
              Admin
            </div>
            <div className="p-5 flex-1 flex flex-col space-y-3">
               {[
                 { title: 'Competition 2k26', time: '22 hrs ago' },
                 { title: 'HOLIDAY', time: '22 hrs ago' },
                 { title: 'HOLIDAY', time: '22 hrs ago' }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4 border border-gray-200 rounded p-3">
                   <div className="w-10 h-10 bg-white rounded-full flex-shrink-0 flex items-center justify-center border border-gray-300 overflow-hidden">
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin1&backgroundColor=ffffff" className="w-full h-full object-cover" alt="Admin" />
                   </div>
                   <div className="flex-1">
                     <div className="flex justify-between w-full mb-1">
                       <h4 className="font-bold text-black text-[12px]">{item.title}</h4>
                       <span className="text-[9px] text-gray-400 font-semibold">{item.time}</span>
                     </div>
                     <p className="text-[10px] font-bold text-gray-700 leading-tight">
                       Each Notices sending by Admin will appear here, even students issue notices send by them will appear here
                     </p>
                   </div>
                 </div>
               ))}
            </div>
          </div>

          {/* ----- Bottom Left: Raise an Issue ----- */}
          <div className="bg-white flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[#F5EDFD] text-black font-bold text-[14px] px-5 py-3">
              Raise an Issue
            </div>
            <div className="p-5 flex flex-col sm:flex-row gap-6 sm:gap-4">
               {/* Admin Form */}
               <div className="flex-1 flex flex-col gap-3">
                 <div className="relative">
                   <select className="border border-gray-300 rounded p-2 text-[11px] font-semibold text-gray-500 w-full outline-none bg-white appearance-none">
                     <option>Select Admin</option>
                   </select>
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                     <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                   </div>
                 </div>
                 <input type="text" placeholder="Subject" className="border border-gray-300 rounded p-2 text-[11px] font-semibold w-full outline-none placeholder-gray-400" />
                 <textarea placeholder="Type here..." className="border border-gray-300 rounded p-2 text-[11px] font-semibold w-full h-[60px] outline-none resize-none placeholder-gray-400"></textarea>
                 
                 <div className="border-2 border-dashed border-gray-300 rounded p-2.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50">
                    <span className="text-[12px] font-bold text-gray-700">Select Attachment</span>
                    <FaRegImage className="text-gray-500 text-sm" />
                 </div>
                 
                 <button className="bg-[#7C85A3] text-white py-2 rounded text-[12px] flex items-center justify-center gap-2 font-bold hover:bg-[#68708c] transition-colors mt-1">
                    Send To Admin
                    <FaPaperPlane className="text-[10px]" />
                 </button>
               </div>

               {/* Teacher Form */}
               <div className="flex-1 flex flex-col gap-3">
                 <div className="relative">
                   <select className="border border-gray-300 rounded p-2 text-[11px] font-semibold text-gray-500 w-full outline-none bg-white appearance-none">
                     <option>Select Teacher</option>
                   </select>
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                     <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                   </div>
                 </div>
                 <input type="text" placeholder="Subject" className="border border-gray-300 rounded p-2 text-[11px] font-semibold w-full outline-none placeholder-gray-400" />
                 <textarea placeholder="Type here..." className="border border-gray-300 rounded p-2 text-[11px] font-semibold w-full h-[60px] outline-none resize-none placeholder-gray-400"></textarea>
                 
                 <div className="border-2 border-dashed border-gray-300 rounded p-2.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50">
                    <span className="text-[12px] font-bold text-gray-700">Select Attachment</span>
                    <FaRegImage className="text-gray-500 text-sm" />
                 </div>
                 
                 <button className="bg-[#7C85A3] text-white py-2 rounded text-[12px] flex items-center justify-center gap-2 font-bold hover:bg-[#68708c] transition-colors mt-1">
                    Send To Teacher
                    <FaPaperPlane className="text-[10px]" />
                 </button>
               </div>
            </div>
          </div>

          {/* ----- Bottom Right: Links / Leaderboard ----- */}
          <div className="bg-[#F5EDFD] flex flex-col overflow-hidden min-h-[300px]">
            <div className="flex p-4 pb-0">
              <button 
                className={`flex-1 sm:flex-none px-4 sm:px-5 py-1.5 font-bold text-[12px] sm:text-[13px] ${activeTabRight === 'Links' ? 'bg-[#7C85A3] text-black' : 'bg-[#C5CBE0] text-gray-600'} rounded-tl`}
                onClick={() => setActiveTabRight('Links')}
              >
                Links
              </button>
              <button 
                className={`flex-1 sm:flex-none px-4 sm:px-5 py-1.5 font-bold text-[12px] sm:text-[13px] ${activeTabRight === 'Leaderboard' ? 'bg-[#7C85A3] text-black' : 'bg-[#C5CBE0] text-gray-600'} rounded-tr`}
                onClick={() => setActiveTabRight('Leaderboard')}
              >
                Leaderboard
              </button>
            </div>
            
            <div className="p-4 pt-0 flex-1">
              <div className="bg-white border border-gray-300 p-5 h-full flex flex-col space-y-4">
                 {[
                   { name: 'Team Barcelona', url: 'https://meet.jit.st........................' },
                   { name: 'Team Uhud', url: 'https://meet.jit.st........................' },
                   { name: 'Team Fukrey', url: 'https://meet.jit.st........................' },
                   { name: 'Team Muziris', url: 'https://meet.jit.st........................' }
                 ].map((item, i) => (
                    <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-1 border-b sm:border-none border-gray-100 pb-3 sm:pb-0 last:border-0 last:pb-0">
                       <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-1 sm:gap-2 w-full sm:w-auto overflow-hidden">
                          <span className="font-bold text-black text-[13px] whitespace-nowrap">{item.name}</span>
                          <span className="text-[#007BFF] text-[13px] tracking-widest font-semibold truncate w-full sm:w-auto">'{item.url}'</span>
                       </div>
                       <button className="bg-[#586734] text-white px-5 py-1.5 text-[12px] font-semibold hover:bg-[#4a572c] transition-colors w-full sm:w-auto mt-2 sm:mt-0">
                         Join Now
                       </button>
                    </div>
                 ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Students;