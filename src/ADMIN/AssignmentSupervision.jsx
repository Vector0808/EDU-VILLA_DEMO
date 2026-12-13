import React, { useState } from "react";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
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
    <div className="flex h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      <ADSidemenu />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="h-[50px] flex items-center justify-between ml-[30px] pt-[20px] pr-8 shrink-0">
          <h1 className="text-4xl font-[Poppins] font-semibold text-[var(--text-brand-alt)]">
            ASSIGNMENT SUPERVISION
          </h1>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="flex items-center space-x-[15px]">
              <div className="bg-[var(--bg-brand)] text-white w-[40px] h-[40px] rounded-full flex items-center justify-center">
                👤
              </div>
              <div className="text-sm text-[var(--text-primary)]">
                <div className="font-semibold">{admininfo?.name}</div>
                <div className="text-xs text-[var(--text-muted)]">{admininfo?.email}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-b border-[var(--border-brand)] mt-[16px] -mx-8 mb-[30px]"></div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 flex gap-6">
          {/* Assignments Column */}
          <div className="w-1/2 flex flex-col gap-4">
            <div className="bg-[var(--bg-card-sage-light)] py-3 rounded-md text-center font-bold text-lg text-[var(--text-primary)] flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
              Assignments
            </div>
            
            <div className="bg-[var(--bg-card)] rounded-lg p-2 flex-1 shadow-sm border border-[var(--border-secondary)]">
              <div className="flex mb-4">
                {classes.map((cls) => (
                  <button
                    key={`ass-${cls}`}
                    onClick={() => setActiveTabAssignments(cls)}
                    className={`flex-1 py-2 text-sm font-bold transition-colors border border-[var(--border-secondary)] ${
                      activeTabAssignments === cls 
                        ? "bg-[var(--bg-card)] text-[var(--text-primary)] border-b-[var(--bg-card)]" 
                        : "bg-[var(--bg-card-sage-light)] text-[var(--text-secondary)]"
                    } ${cls === classes[0] ? 'rounded-tl-lg' : ''} ${cls === classes[classes.length-1] ? 'rounded-tr-lg' : ''}`}
                  >
                    {cls}
                  </button>
                ))}
              </div>

              <div className="space-y-3 px-2 pb-2">
                {/* English */}
                <div className="border border-[var(--border-secondary)] rounded-md p-3">
                  <div className="flex justify-between items-center mb-2 font-bold text-[var(--text-primary)] text-sm">
                    <span>English</span>
                    <span>Essay Writing</span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-body)] leading-relaxed">
                    1. Write an essay on our beloved Prophet Muhammad(PBUH) in 100 words.
                  </div>
                </div>

                {/* Maths */}
                <div className="border border-[var(--border-secondary)] rounded-md p-3">
                  <div className="flex justify-between items-center mb-2 font-bold text-[var(--text-primary)] text-sm">
                    <span>Maths</span>
                    <span>PDF Assignment</span>
                  </div>
                  <button className="w-full bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] text-white py-2 rounded-md text-sm font-semibold flex items-center justify-center gap-2 transition-colors">
                    Download <FaDownload />
                  </button>
                </div>

                {/* History */}
                <div className="border border-[var(--border-secondary)] rounded-md p-3">
                  <div className="flex justify-between items-center mb-2 font-bold text-[var(--text-primary)] text-sm">
                    <span>History</span>
                    <span>Home Work</span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-body)] leading-relaxed">
                    1. Write aal question answers from the chapter 1 task no, 3 and read the passages.
                  </div>
                </div>

                {/* Arabic */}
                <div className="border border-[var(--border-secondary)] rounded-md p-3">
                  <div className="flex justify-between items-center mb-2 font-bold text-[var(--text-primary)] text-sm">
                    <span>Arabic</span>
                    <span>PDF Assignment</span>
                  </div>
                  <button className="w-full bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] text-white py-2 rounded-md text-sm font-semibold flex items-center justify-center gap-2 transition-colors">
                    Download <FaDownload />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Submission Column */}
          <div className="w-1/2 flex flex-col gap-4">
            <div className="bg-[var(--bg-card-sage-light)] py-3 rounded-md text-center font-bold text-lg text-[var(--text-primary)] flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
              Submission
            </div>

            <div className="bg-[var(--bg-card-subtle)] rounded-lg p-2 flex-1 shadow-sm border border-[var(--border-secondary)]">
               <div className="flex mb-[-1px] relative z-10">
                {classes.map((cls) => (
                  <button
                    key={`sub-${cls}`}
                    onClick={() => setActiveTabSubmission(cls)}
                    className={`flex-1 py-2 text-sm font-bold transition-colors border border-[var(--border-secondary)] ${
                      activeTabSubmission === cls 
                        ? "bg-[var(--bg-card)] text-[var(--text-primary)] border-b-transparent" 
                        : "bg-[var(--bg-card-sage-light)] text-[var(--text-secondary)]"
                    } ${cls === classes[0] ? 'rounded-tl-lg' : ''} ${cls === classes[classes.length-1] ? 'rounded-tr-lg' : ''}`}
                  >
                    {cls}
                  </button>
                ))}
              </div>

              <div className="bg-[var(--bg-card)] rounded-b-lg border border-[var(--border-secondary)] p-3">
                 <div className="flex justify-between items-center mb-3 text-xs font-bold border-b border-[var(--border-secondary)] pb-2 px-1 text-[var(--text-primary)]">
                    <span>Student Name</span>
                    <span>Homework</span>
                 </div>
                 <div className="space-y-2">
                    {students.map((student, idx) => (
                      <div key={idx} className="flex justify-between items-center border border-[var(--border-secondary)] rounded-md p-2">
                        <div>
                          {student.subject && <div className="text-[9px] text-[var(--text-subtle)] font-extrabold uppercase">{student.subject}</div>}
                          <div className="font-bold text-[var(--text-primary)] text-sm">{student.name}</div>
                        </div>
                        <div className="flex items-center gap-3">
                           <div className="flex gap-2 text-[var(--text-brand)]">
                              <FaImage className="text-[17px]" />
                              <FaMicrophone className="text-[17px]" />
                              <FaVideo className="text-[17px]" />
                           </div>
                           <button className="bg-[var(--bg-brand)] text-white px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1.5 hover:bg-[var(--bg-brand-hover)] transition-colors">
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
