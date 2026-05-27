import React, { useState } from "react";
import ADSidemenu from "./ADSidemenu";
import { FaUserCircle, FaImage, FaMicrophone, FaVideo, FaEye, FaDownload } from "react-icons/fa";

const AssignmentSupervision = () => {
  const [activeTabAssignments, setActiveTabAssignments] = useState("Class 1");
  const [activeTabSubmission, setActiveTabSubmission] = useState("Class 1");
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));

  const classes = ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"];

  const students = [
    { name: "Aryan Ahmad", subject: "English" },
    { name: "Ankur Thakur", subject: "" },
    { name: "Raihan Raza", subject: "English" },
    { name: "Farman Shakil", subject: "" },
    { name: "Shamshad", subject: "English" },
    { name: "Ghulam Ahmad", subject: "" },
    { name: "Arhan Ahmad", subject: "English" },
  ];

  return (
    <div className="flex h-screen bg-[#F0EADC]">
      <ADSidemenu />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="h-[50px] flex items-center justify-between ml-[30px] pt-[20px] pr-8 shrink-0">
          <h1 className="text-4xl font-[Poppins] font-semibold text-[#586734]">
            ASSIGNMENT SUPERVISION
          </h1>

          <div className="flex items-center gap-3">
            <div className="flex items-center space-x-[15px]">
              <div className="bg-green-900 text-white w-[40px] h-[40px] rounded-full flex items-center justify-center">
                👤
              </div>
              <div className="text-sm">
                <div className="font-semibold">{admininfo?.name}</div>
                <div className="text-xs">{admininfo?.email}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-b border-[#38283E] mt-[16px] -mx-8 mb-[30px]"></div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 flex gap-6">
          {/* Assignments Column */}
          <div className="w-1/2 flex flex-col gap-4">
            <div className="bg-[#D2DCBE] py-3 rounded-md text-center font-bold text-lg text-black flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
              Assignments
            </div>
            
            <div className="bg-white rounded-lg p-2 flex-1 shadow-sm border border-[#D5D0B5]">
              <div className="flex mb-4">
                {classes.map((cls) => (
                  <button
                    key={`ass-${cls}`}
                    onClick={() => setActiveTabAssignments(cls)}
                    className={`flex-1 py-2 text-sm font-bold transition-colors border border-[#D5D0B5] ${
                      activeTabAssignments === cls 
                        ? "bg-white text-black border-b-white" 
                        : "bg-[#D2DCBE] text-white"
                    } ${cls === classes[0] ? 'rounded-tl-lg' : ''} ${cls === classes[classes.length-1] ? 'rounded-tr-lg' : ''}`}
                  >
                    {cls}
                  </button>
                ))}
              </div>

              <div className="space-y-3 px-2 pb-2">
                {/* English */}
                <div className="border border-[#D5D0B5] rounded-md p-3">
                  <div className="flex justify-between items-center mb-2 font-bold text-black text-sm">
                    <span>English</span>
                    <span>Essay Writing</span>
                  </div>
                  <div className="text-xs font-semibold text-black leading-relaxed">
                    1. Write an essay on our beloved Prophet Muhammad(PBUH) in 100 words.
                  </div>
                </div>

                {/* Maths */}
                <div className="border border-[#D5D0B5] rounded-md p-3">
                  <div className="flex justify-between items-center mb-2 font-bold text-black text-sm">
                    <span>Maths</span>
                    <span>PDF Assignment</span>
                  </div>
                  <button className="w-full bg-[#005A9C] text-white py-2 rounded-md text-sm font-semibold flex items-center justify-center gap-2">
                    Download <FaDownload />
                  </button>
                </div>

                {/* History */}
                <div className="border border-[#D5D0B5] rounded-md p-3">
                  <div className="flex justify-between items-center mb-2 font-bold text-black text-sm">
                    <span>History</span>
                    <span>Home Work</span>
                  </div>
                  <div className="text-xs font-semibold text-black leading-relaxed">
                    1. Write aal question answers from the chapter 1 task no, 3 and read the passages.
                  </div>
                </div>

                {/* Arabic */}
                <div className="border border-[#D5D0B5] rounded-md p-3">
                  <div className="flex justify-between items-center mb-2 font-bold text-black text-sm">
                    <span>Arabic</span>
                    <span>PDF Assignment</span>
                  </div>
                  <button className="w-full bg-[#005A9C] text-white py-2 rounded-md text-sm font-semibold flex items-center justify-center gap-2">
                    Download <FaDownload />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Submission Column */}
          <div className="w-1/2 flex flex-col gap-4">
            <div className="bg-[#D2DCBE] py-3 rounded-md text-center font-bold text-lg text-black flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
              Submission
            </div>

            <div className="bg-[#E6E8DC] rounded-lg p-2 flex-1 shadow-sm border border-[#D5D0B5]">
               <div className="flex mb-[-1px] relative z-10">
                {classes.map((cls) => (
                  <button
                    key={`sub-${cls}`}
                    onClick={() => setActiveTabSubmission(cls)}
                    className={`flex-1 py-2 text-sm font-bold transition-colors border border-[#D5D0B5] ${
                      activeTabSubmission === cls 
                        ? "bg-white text-black border-b-transparent" 
                        : "bg-[#D2DCBE] text-white"
                    } ${cls === classes[0] ? 'rounded-tl-lg' : ''} ${cls === classes[classes.length-1] ? 'rounded-tr-lg' : ''}`}
                  >
                    {cls}
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-b-lg border border-[#D5D0B5] p-3">
                 <div className="flex justify-between items-center mb-3 text-xs font-bold border-b border-[#D5D0B5] pb-2 px-1">
                    <span>Student Name</span>
                    <span>Homework</span>
                 </div>
                 <div className="space-y-2">
                    {students.map((student, idx) => (
                      <div key={idx} className="flex justify-between items-center border border-[#D5D0B5] rounded-md p-2">
                        <div>
                          {student.subject && <div className="text-[9px] text-gray-500 font-extrabold uppercase">{student.subject}</div>}
                          <div className="font-bold text-black text-sm">{student.name}</div>
                        </div>
                        <div className="flex items-center gap-3">
                           <div className="flex gap-2 text-[#889B6A]">
                              <FaImage className="text-[17px]" />
                              <FaMicrophone className="text-[17px]" />
                              <FaVideo className="text-[17px]" />
                           </div>
                           <button className="bg-[#627244] text-white px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1.5 hover:bg-[#5B6D43] transition-colors">
                             View <FaEye />
                           </button>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentSupervision;
