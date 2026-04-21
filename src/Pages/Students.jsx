import React from 'react';
import Sidemenu from './Sidemenu';
import { FaPlus, FaBookReader, FaRegCalendarCheck, FaBullhorn, FaRegFileAlt } from 'react-icons/fa';

const Students = () => {
  return (
    <div className="flex h-screen bg-[#EBE5D9] font-['Poppins',sans-serif] overflow-hidden">
      {/* Sidebar */}
      <Sidemenu />

      {/* Main Content Area */}
      <div className="flex-1 p-6 lg:p-8 overflow-y-auto w-full">
        
        {/* Header Information */}
        <div className="flex items-center gap-8 mb-8">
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
          
          <div className="grid grid-cols-2 gap-x-24 gap-y-6 text-black font-bold text-[16px]">
             <div>Name : John Doe</div>
             <div>Roll no : 45</div>
             <div>Class : X - A</div>
             <div>Ph No: 9876543210</div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* ----- ROW 1 ----- */}
          
          {/* Card 1: Pending Homework */}
          <div className="bg-white rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[#F5EDFD] text-[#636273] font-bold text-[15px] px-5 py-3.5 flex items-center justify-between">
              <span>Pending Homework</span>
              <FaBookReader className="text-[#A471E2]" />
            </div>
            <div className="p-5 flex-1 flex flex-col space-y-4">
               {/* HW 1 */}
               <div className="border border-gray-100 rounded shadow-sm p-3">
                 <div className="flex justify-between items-center mb-1">
                   <span className="font-bold text-gray-800 text-[14px]">Mathematics</span>
                   <span className="text-xs font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded">Due Tomorrow</span>
                 </div>
                 <p className="text-[13px] text-gray-600">Complete exercise 4.2 in algebra workbook.</p>
               </div>
               
               {/* HW 2 */}
               <div className="border border-gray-100 rounded shadow-sm p-3">
                 <div className="flex justify-between items-center mb-1">
                   <span className="font-bold text-gray-800 text-[14px]">Science</span>
                   <span className="text-xs font-semibold text-orange-500 bg-orange-50 px-2 py-0.5 rounded">Due in 2 days</span>
                 </div>
                 <p className="text-[13px] text-gray-600">Read chapter 5 on Photosynthesis.</p>
               </div>
            </div>
          </div>

          {/* Card 2: Notices (Spans 2 cols) */}
          <div className="bg-white rounded shadow-sm flex flex-col overflow-hidden min-h-[300px] lg:col-span-2">
            <div className="flex bg-[#F5EDFD] border-b border-gray-100">
              <button className="bg-[#A471E2] text-black font-semibold px-10 py-3.5 text-[15px]">School Notices</button>
              <button className="text-black font-semibold px-10 py-3.5 text-[15px]">Class Updates</button>
            </div>
            <div className="p-5 flex-1 flex flex-col space-y-4">
               <div className="border border-gray-100 rounded shadow-sm p-4 flex gap-4 items-center">
                  <div className="h-[46px] w-[46px] text-green-700 bg-white rounded-full flex-shrink-0 flex items-center justify-center border border-gray-300 overflow-hidden p-0.5">
                     <FaBullhorn className="text-[#A471E2] text-xl" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex justify-between w-full mb-1">
                       <span className="font-bold text-black text-[14px]">Annual Sports Day</span>
                       <span className="text-xs text-gray-400">1 day ago</span>
                    </div>
                    <p className="text-[13px] font-medium text-gray-900 leading-tight">The Annual Sports Day will be held next Friday. All participants must report to the ground by 8:00 AM.</p>
                  </div>
               </div>

               <div className="border border-gray-100 rounded shadow-sm p-4 flex gap-4 items-center">
                  <div className="h-[46px] w-[46px] text-green-700 bg-white rounded-full flex-shrink-0 flex items-center justify-center border border-gray-300 overflow-hidden p-0.5">
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher2" alt="Teacher" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex justify-between w-full mb-1">
                       <span className="font-bold text-black text-[14px]">Farhan Sir</span>
                       <span className="text-xs text-gray-400">3 hrs ago</span>
                    </div>
                    <p className="text-[13px] font-medium text-gray-900 leading-tight">The math pop quiz is scheduled for tomorrow. Please revise chapters 1 to 3 thoroughly.</p>
                  </div>
               </div>
            </div>
          </div>


          {/* ----- ROW 2 ----- */}
          
          {/* Card 3: Attendance Summary */}
          <div className="bg-white rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[#F5EDFD] text-[#636273] font-bold text-[15px] px-5 py-3.5 flex items-center justify-between">
               <span>Attendance Overview</span>
               <FaRegCalendarCheck className="text-[#A471E2]" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-center items-center">
               <div className="relative w-[140px] h-[140px] rounded-full border-8 border-green-500 border-l-gray-200 flex items-center justify-center mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800">85%</div>
                    <div className="text-xs text-gray-500 uppercase">Present</div>
                  </div>
               </div>
               <div className="w-full grid grid-cols-2 gap-4 text-center mt-2 border-t pt-4">
                  <div>
                    <div className="text-[18px] font-bold text-green-600">45</div>
                    <div className="text-[12px] text-gray-500 font-semibold">Days Present</div>
                  </div>
                  <div>
                    <div className="text-[18px] font-bold text-red-500">8</div>
                    <div className="text-[12px] text-gray-500 font-semibold">Days Absent</div>
                  </div>
               </div>
            </div>
          </div>

          {/* Card 4: Upcoming Live Classes */}
          <div className="bg-white rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[#F5EDFD] text-[#636273] font-bold text-[15px] px-5 py-3.5">
              Live Classes Today
            </div>
            
            <div className="p-5 flex-1 flex flex-col space-y-4">
              <div className="border-l-4 border-[#A471E2] bg-gray-50 p-3 rounded-r shadow-sm">
                 <div className="font-bold text-gray-800 text-[14px]">Advanced Mathematics</div>
                 <div className="text-xs text-gray-500 font-medium mt-1">10:00 AM - 11:00 AM | Farhan Sir</div>
                 <button className="mt-3 w-full bg-[#7C85A3] text-white text-xs font-semibold py-2 rounded hover:bg-[#68708C] transition-colors">
                   Join Class
                 </button>
              </div>

              <div className="border-l-4 border-gray-300 bg-gray-50 p-3 rounded-r shadow-sm opacity-60">
                 <div className="font-bold text-gray-800 text-[14px]">English Literature</div>
                 <div className="text-xs text-gray-500 font-medium mt-1">12:30 PM - 01:15 PM | Sarah Ma'am</div>
                 <button className="mt-3 w-full bg-gray-300 text-white text-xs font-semibold py-2 rounded cursor-not-allowed">
                   Waiting...
                 </button>
              </div>
            </div>
          </div>

          {/* Card 5: Recent Exam Results */}
          <div className="bg-white rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[#F5EDFD] text-[#636273] font-bold text-[15px] px-5 py-3.5 flex items-center justify-between">
              <span>Recent Results</span>
              <FaRegFileAlt className="text-[#A471E2]" />
            </div>
            <div className="p-5 flex-1 flex flex-col space-y-4">
              
              <div className="flex items-center justify-between border-b pb-3">
                 <div>
                   <div className="font-bold text-gray-800 text-[14px]">Mid-Term Science</div>
                   <div className="text-xs text-gray-500">Date: 12th Oct 2023</div>
                 </div>
                 <div className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded shadow-sm">
                    88/100
                 </div>
              </div>

              <div className="flex items-center justify-between border-b pb-3">
                 <div>
                   <div className="font-bold text-gray-800 text-[14px]">Weekly Math Quiz</div>
                   <div className="text-xs text-gray-500">Date: 05th Oct 2023</div>
                 </div>
                 <div className="bg-orange-100 text-orange-700 font-bold px-3 py-1 rounded shadow-sm">
                    18/25
                 </div>
              </div>
              
              <div className="mt-auto">
                 <button className="w-full text-[#7C85A3] border border-[#7C85A3] font-semibold py-2.5 rounded hover:bg-[#7C85A3] hover:text-white transition-colors text-sm">
                   View All Results
                 </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Students;