import React, { useEffect, useState } from 'react';
import TSidemenu from './TSidemenu';
import { FaPlus, FaLink, FaPaperPlane, FaRegImage } from 'react-icons/fa';
import API from '../API/axiosConfig';

const Teacher = () => {
   const [teacher, setTeacher] = useState({
      name: "",
      phone: "",
      email: "",
      photo: "",
    });

    const [activeTabLeft, setActiveTabLeft] = useState('Live Classes');
    const [activeTabCenter, setActiveTabCenter] = useState('links');
    const [activeTabRight, setActiveTabRight] = useState('Admin');

    useEffect(() => {
      const teacherData = async () => {
        try {
          const res = await API.get("/api/teachers/profile");
          setTeacher(res.data);
        } catch (error) {
          console.log(error);
        }
      };
      teacherData();
    }, []);

  return (
    <div className="flex h-screen bg-[#EBE5D9] font-['Poppins',sans-serif] overflow-hidden">
      {/* Sidebar */}
      <TSidemenu />

      {/* Main Content Area */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto w-full">
        
        {/* Header Information */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 mb-8">
          <div className="flex flex-col items-center">
            <div className="relative w-[85px] h-[85px] rounded-full border border-gray-500 bg-white flex items-center justify-center p-1">
              <div className="w-full h-full bg-white rounded-full overflow-hidden border border-gray-200">
                <img src={teacher.photo || "https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher1&backgroundColor=ffffff"} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-[26px] h-[26px] rounded-full border border-gray-400 bg-white flex items-center justify-center shadow-sm cursor-pointer hover:bg-gray-50 text-gray-500 font-light">
                 <FaPlus className="text-[10px]" />
              </div>
            </div>
            <div className="mt-2 w-16 h-2 bg-white rounded-full shadow-sm"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-24 gap-y-3 md:gap-y-6 text-black font-bold text-[14px] sm:text-[16px] text-center md:text-left">
             <div>Name : {teacher?.name || 'Raihan Raza'}</div>
             <div>Roll no : 01</div>
             <div>Class : IX</div>
             <div>Ph No: {teacher?.phone || '9556842525'}</div>
          </div>
        </div>

        {/* Dashboard Grid - 3x2 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* ----- ROW 1 ----- */}
          
          {/* Card 1: Generate Live Class Links */}
          <div className="bg-white rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[#F5EDFD] text-[#636273] font-bold text-[13px] sm:text-[15px] px-4 sm:px-5 py-3 sm:py-3.5">
              Generate Live Class Links
            </div>
            <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-gray-600 mb-1.5">Class</label>
                  <select className="w-full border border-gray-300 rounded p-2 text-gray-400 outline-none focus:border-purple-300 text-[12px] sm:text-sm appearance-none bg-white">
                    <option>Select</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-gray-600 mb-1.5">Subject</label>
                  <select className="w-full border border-gray-300 rounded p-2 text-gray-400 outline-none focus:border-purple-300 text-[12px] sm:text-sm appearance-none bg-white">
                    <option>Select</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4">
                <div className="flex-1">
                  <label className="block text-[12px] sm:text-[13px] font-bold text-gray-600 mb-1.5">Date</label>
                  <input 
                    type="date" 
                    className="w-full border border-gray-300 rounded p-2 text-gray-400 outline-none focus:border-purple-300 text-[12px] sm:text-sm" 
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[12px] sm:text-[13px] font-bold text-gray-600 mb-1.5">Time</label>
                  <input 
                    type="time" 
                    className="w-full border border-gray-300 rounded p-2 text-gray-400 outline-none focus:border-purple-300 text-[12px] sm:text-sm" 
                  />
                </div>
              </div>
              <div className="mt-auto pt-2">
                  <button className="w-full bg-[#7C85A3] text-white font-semibold flex items-center justify-center gap-2 py-2.5 rounded hover:bg-[#68708C] transition-colors text-[13px] sm:text-sm">
                    Generate Link <FaLink className="ml-1" />
                  </button>
              </div>
            </div>
          </div>

          {/* Card 2: Raise an Issue */}
          <div className="bg-white rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[#F5EDFD] text-[#636273] font-bold text-[13px] sm:text-[15px] px-4 sm:px-5 py-3 sm:py-3.5">
              Raise an Issue
            </div>
            
            <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
              <div className="flex flex-col flex-1">
                <label className="block text-[12px] sm:text-[13px] font-bold text-gray-600 mb-1.5">Application Details</label>
                <textarea 
                  className="w-full border border-gray-300 rounded p-3 text-gray-500 outline-none focus:border-purple-300 text-[12px] sm:text-sm resize-none flex-1 placeholder:text-gray-400" 
                  placeholder="Type here..."
                ></textarea>
              </div>
              
              <div className="border border-dashed border-[#8E9B71] rounded-md py-2.5 flex items-center justify-center gap-2 text-[#58633F] font-bold cursor-pointer hover:bg-gray-50 text-[13px] sm:text-[14px]">
                 Select Attachment <FaRegImage className="text-lg mt-0.5" />
              </div>
              
              <div className="mt-1">
                 <button className="w-full bg-[#7C85A3] text-white font-semibold flex items-center justify-center gap-2 py-2.5 rounded hover:bg-[#68708C] transition-colors text-[13px] sm:text-sm">
                   Send To Admin <FaPaperPlane className="text-sm shadow-sm" />
                 </button>
              </div>
            </div>
          </div>

          {/* Card 3: Generate Exam Links */}
          <div className="bg-white rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[#F5EDFD] text-[#636273] font-bold text-[13px] sm:text-[15px] px-4 sm:px-5 py-3 sm:py-3.5">
              Generate Exam Links
            </div>
            <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-gray-600 mb-1.5">Class</label>
                  <select className="w-full border border-gray-300 rounded p-2 text-gray-400 outline-none focus:border-purple-300 text-[12px] sm:text-sm appearance-none bg-white">
                    <option>Select</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-gray-600 mb-1.5">Subject</label>
                  <select className="w-full border border-gray-300 rounded p-2 text-gray-400 outline-none focus:border-purple-300 text-[12px] sm:text-sm appearance-none bg-white">
                    <option>Select</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4">
                <div className="flex-1">
                  <label className="block text-[12px] sm:text-[13px] font-bold text-gray-600 mb-1.5">Date</label>
                  <input 
                    type="date" 
                    className="w-full border border-gray-300 rounded p-2 text-gray-400 outline-none focus:border-purple-300 text-[12px] sm:text-sm uppercase" 
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[12px] sm:text-[13px] font-bold text-gray-600 mb-1.5">Time</label>
                  <input 
                    type="time" 
                    className="w-full border border-gray-300 rounded p-2 text-gray-400 outline-none focus:border-purple-300 text-[12px] sm:text-sm" 
                  />
                </div>
              </div>
              <div className="mt-auto pt-2">
                  <button className="w-full bg-[#7C85A3] text-white font-semibold flex items-center justify-center gap-2 py-2.5 rounded hover:bg-[#68708C] transition-colors text-[13px] sm:text-sm">
                    Generate Link <FaLink className="ml-1" />
                  </button>
              </div>
            </div>
          </div>


          {/* ----- ROW 2 ----- */}
          
          {/* Card 4: Live Classes / Exam Links List */}
          <div className="bg-white flex flex-col overflow-hidden min-h-[300px] shadow-sm rounded">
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
            
            <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
               {[
                 { name: 'Class 1', url: 'https://meet.jit.st........' },
                 { name: 'Class 2', url: 'https://meet.jit.st........' },
                 { name: 'Class 3', url: 'https://meet.jit.st........' },
                 { name: 'Class 4', url: 'https://meet.jit.st........' },
                 { name: 'Class 5', url: 'https://meet.jit.st........' }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-1 border-b sm:border-none border-gray-100 pb-3 sm:pb-0">
                     <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-1 sm:gap-2 w-full sm:w-auto overflow-hidden">
                        <span className="font-bold text-black text-[12px] sm:text-[13px] whitespace-nowrap">{item.name}</span>
                        <span className="text-[#007BFF] text-[12px] sm:text-[13px] tracking-widest font-semibold truncate w-full sm:w-auto">'{item.url}'</span>
                     </div>
                     <button className="bg-[#586734] text-white px-5 py-1.5 text-[12px] font-semibold hover:bg-[#4a572c] transition-colors w-full sm:w-auto mt-2 sm:mt-0">
                       Join Now
                     </button>
                  </div>
               ))}
            </div>
          </div>

          {/* Card 5: Competition */}
          <div className="bg-white flex flex-col overflow-hidden min-h-[300px] shadow-sm rounded">
            <div className="bg-white text-gray-500 font-bold text-[13px] sm:text-[14px] px-5 py-3 rounded-t">
              Competition
            </div>
            <div className="px-5">
               <button 
                  className={`px-6 py-1.5 font-bold text-[12px] sm:text-[13px] ${activeTabCenter === 'links' ? 'bg-[#7C85A3] text-white' : 'bg-[#C5CBE0] text-gray-600'} rounded-t`}
                  onClick={() => setActiveTabCenter('links')}
                >
                  links
               </button>
            </div>
            
            <div className="px-4 sm:px-5 pb-5 flex-1 flex flex-col space-y-4">
              <div className="border border-gray-300 p-4 flex-1 flex flex-col space-y-4 rounded">
                 {[
                   { name: 'Class 1', url: 'https://meet.jit.st........' },
                   { name: 'Class 1', url: 'https://meet.jit.st........' },
                   { name: 'Class 1', url: 'https://meet.jit.st........' },
                   { name: 'Class 1', url: 'https://meet.jit.st........' }
                 ].map((item, i) => (
                    <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-1 border-b sm:border-none border-gray-100 pb-3 sm:pb-0 last:border-0 last:pb-0">
                       <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-1 sm:gap-2 w-full sm:w-auto overflow-hidden">
                          <span className="font-bold text-black text-[12px] sm:text-[13px] whitespace-nowrap">{item.name}</span>
                          <span className="text-[#007BFF] text-[12px] sm:text-[13px] tracking-widest font-semibold truncate w-full sm:w-auto">'{item.url}'</span>
                       </div>
                       <button className="bg-[#586734] text-white px-5 py-1.5 text-[12px] font-semibold hover:bg-[#4a572c] transition-colors w-full sm:w-auto mt-2 sm:mt-0">
                         Join Now
                       </button>
                    </div>
                 ))}
              </div>
            </div>
          </div>

          {/* Card 6: Admin / Student Notices */}
          <div className="bg-white flex flex-col overflow-hidden min-h-[300px] shadow-sm rounded">
            <div className="flex bg-[#F5EDFD]">
              <button 
                className={`flex-1 sm:flex-none px-6 py-2.5 font-bold text-[12px] sm:text-[14px] ${activeTabRight === 'Admin' ? 'bg-[#A471E2] text-black' : 'text-gray-500 hover:bg-[#eae0f5]'}`}
                onClick={() => setActiveTabRight('Admin')}
              >
                Admin
              </button>
              <button 
                className={`flex-1 sm:flex-none px-6 py-2.5 font-bold text-[12px] sm:text-[14px] ${activeTabRight === 'Student' ? 'bg-[#A471E2] text-black' : 'text-gray-500 hover:bg-[#eae0f5]'}`}
                onClick={() => setActiveTabRight('Student')}
              >
                Student
              </button>
            </div>
            <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
               {/* Notice 1 */}
               <div className="border border-gray-100 rounded shadow-sm p-4 flex flex-col sm:flex-row gap-4 sm:items-center">
                  <div className="h-[46px] w-[46px] text-green-700 bg-white rounded-full flex-shrink-0 flex items-center justify-center border border-gray-300 overflow-hidden p-0.5">
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="font-bold text-black text-[12px] sm:text-[13px] mb-1">TEACHER MEETIN</span>
                    <p className="text-[11px] sm:text-[12px] font-medium text-gray-900 leading-tight">Each Notices sending by Admin will appear here, even students issue notices send by them will appear here</p>
                  </div>
               </div>

               {/* Notice 2 */}
               <div className="border border-gray-100 rounded shadow-sm p-4 flex flex-col sm:flex-row gap-4 sm:items-center">
                  <div className="h-[46px] w-[46px] text-green-700 bg-white rounded-full flex-shrink-0 flex items-center justify-center border border-gray-300 overflow-hidden p-0.5">
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Teacher2" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="font-bold text-black text-[12px] sm:text-[13px] mb-1">HOLIDAY</span>
                    <p className="text-[11px] sm:text-[12px] font-medium text-gray-900 leading-tight">Each Notices sending by Admin will appear here, even students issue notices send by them will appear here</p>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Teacher;
