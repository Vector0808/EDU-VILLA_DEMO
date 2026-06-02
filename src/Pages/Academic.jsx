/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { Download } from "lucide-react";
import Sidemenu from "./Sidemenu";
import API from "../API/axiosConfig";

const Academic = () => {
  const terms = ["Select Term", "Term 1", "Half Yearly", "Final"];
  const [selectedTerm, setSelectedTerm] = useState("Select Term");
  const [academic, setAcademic] = useState({});
   const [student, setStudent] = useState({
    name: "",
    phone: "",
    class: "",
    rollNo: "",
    photo: "",
  });

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await API.get("/api/student/details");
        setStudent(res.data);
      } catch (err) {
        console.error("Error fetching student details:", err);
      }
    };
    fetchStudent();
  }, []);

  const handleTermChange = async (e) => {
    const term = e.target.value;
    setSelectedTerm(term);
    if (term === "Select Term") return setAcademic({});

    try {
      const res = await API.get(`/api/student/academic-update?term=${term}`);
      setAcademic(res.data);
    } catch (err) {
      console.error("Error fetching academic data:", err);
    }
  };

  const handlePreview = (url) => {
    if (url) window.open(url, "_blank");
  };

  const remarks = academic?.remarks || "N/A";
  const resultAvailable = Boolean(academic?.result_download);
  const admitAvailable = Boolean(academic?.admit_download);
  const termStatus = academic?.status || "Select a term";

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidemenu /> 

      <main className="flex-1 overflow-y-auto w-full bg-[#F0EADC]">
        <div className="flex text-gray-800 max-sm:flex-col">
          <div className="w-full min-h-screen bg-[#F0EADC]">
            {/* Header */}
            <div className="hidden sm:flex flex-row gap-[30px]">
              <img
                src={student.photo || "/men.png"}
                alt="Student"
                className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
              />
              <div className="flex mt-[30px] gap-[30px]">
                <p className="text-black text-sm font-[Poppins] font-semibold">
                  Name: {student.name}
                </p>
                <p className="text-black text-sm font-[Poppins] font-semibold">
                  Class: {student.class || student.class_id}
                </p>
                <p className="text-black text-sm font-[Poppins] font-semibold">
                  Roll No: {student.rollNo}
                </p> 
                <p className="text-black text-sm font-[Poppins] font-semibold">
                  Ph No: {student.phone}
                </p>
              </div>
            </div>

            <div className="sm:hidden flex items-start mb-[10px] mt-[22px] px-3">
              <img
                src={student.photo || "/men.png"}
                alt="Student"
                className="w-[64px] h-[84px] rounded-full object-cover"
              />
              <div className="ml-[20px] space-y-1">
                <div className="flex items-start w-full">
                  <span className="w-[50px] font-semibold text-xs font-[Poppins] text-black">Name :</span>
                  <span className="flex-1 min-w-0 font-semibold text-xs font-[Poppins] text-black truncate">{student.name}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[50px] font-semibold text-xs font-[Poppins] text-black">Class :</span>
                  <span className="font-semibold text-xs font-[Poppins] text-black">{student.class || student.class_id}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[52px] font-semibold text-xs font-[Poppins] text-black">Roll No :</span>
                  <span className="font-semibold text-xs font-[Poppins] text-black">{student.rollNo}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[50px] font-semibold text-xs font-[Poppins] text-black">Ph No :</span>
                  <span className="font-semibold text-xs font-[Poppins] text-black">{student.phone}</span>
                </div>
              </div>
            </div>

            

            <div className="border sm:mt-[5.7px] mb-[10px] border-[#A3A68A]" />

            {/* Grades Section */}
            <div className="max-sm:px-3">
              <h2 className="ml-[35px] max-sm:ml-0 text-black text-[28px] font-bold font-['Poppins'] uppercase mb-4 tracking-wide">
                GRADES
              </h2>

              <div className="bg-[#576238] text-white p-3 sm:ml-[30px] rounded-t-lg sm:w-[920px] w-full flex justify-between items-center">
                <span className="text-white text-lg font-semibold sm:ml-[30px] font-['Poppins']">
                  Result
                </span>
                <select
                  value={selectedTerm}
                  onChange={handleTermChange}
                  className="outline-none p-1 bg-transparent text-white text-lg font-semibold max-sm:text-base font-['Poppins'] text-right"
                >
                  {terms.map((term) => (
                    <option
                      key={term}
                      value={term}
                      className="text-white bg-[#576238]"
                    >
                      {term}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-[#BCC79E] p-4 sm:ml-[30px] rounded-b-lg flex justify-between items-center sm:w-[920px] w-full mb-6">
                <p className="sm:ml-[30px] text-white text-base font-bold uppercase font-['Poppins'] tracking-wide">
                  {selectedTerm === "Select Term" ? "HALF YEARLY" : selectedTerm} EXAM
                </p>

                {resultAvailable ? (
                  <button
                    onClick={() => handlePreview(academic.result_download)}
                    className="w-[120px] sm:w-[160px] h-[34px] bg-[#0A5699] rounded inline-flex justify-center items-center gap-2 text-white text-xs font-semibold sm:mr-[95px] font-['Poppins']"
                  >
                    Download
                    <Download size={16} />
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-[120px] sm:w-[160px] h-[34px] bg-gray-300 text-gray-500 rounded inline-flex justify-center items-center gap-2 cursor-not-allowed text-xs font-semibold font-['Poppins']"
                  >
                    Not Available
                  </button>
                )}
              </div>

              <div className="sm:hidden border-b border-[#A3A68A] mt-2 mb-6" />

              {/* Score Display */}
              <div className="flex items-center gap-6 sm:gap-20 mb-8 max-sm:px-2 sm:ml-[30px]">
                <div className="flex flex-col items-center">
                  <img
                    src="/Score.png"
                    alt="Result"
                    className="w-[140px] h-[140px] sm:w-[240px] sm:h-[240px] object-contain"
                  />
                  <span className="text-black font-bold text-[22px] mt-1 font-['Poppins']">Score</span>
                </div>
                <div>
                  <p className="text-[75px] sm:text-[90px] leading-none font-extrabold text-[#576238] font-['Poppins'] tracking-tighter">
                    {remarks === "N/A" ? "82%" : remarks}
                  </p>
                </div>
              </div>

              <div className="sm:hidden border-b border-[#A3A68A] mt-2 mb-6" />

              {/* Admit Card */}
              <div className="space-y-4 sm:ml-10">
                <div className="flex items-center justify-between max-w-xl max-sm:w-full max-sm:px-2">
                  <span className="text-[17px] font-bold text-black uppercase font-['Poppins'] tracking-wide">Admit Card</span>
                  <div className="flex items-center gap-4">
                    {admitAvailable ? (
                      <button
                        onClick={() => handlePreview(academic.admit_download)}
                        className="w-[120px] sm:w-[250px] sm:h-[40px] h-[34px] bg-[#0A5699] rounded inline-flex justify-center items-center gap-2 text-white text-xs font-semibold font-['Poppins']"
                      >
                        Download
                        <Download size={16} />
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-[120px] sm:w-[250px] sm:h-[40px] h-[34px] bg-[#0A5699] rounded inline-flex justify-center items-center gap-2 text-white text-xs font-semibold font-['Poppins']"
                      >
                        Download
                        <Download size={16} />
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Second Admit Card slot as in screenshot */}
                <div className="flex items-center justify-between max-w-xl max-sm:w-full max-sm:px-2 pb-[30px]">
                  <span className="text-[17px] font-bold text-black uppercase font-['Poppins'] tracking-wide">Admit Card</span>
                  <div className="flex items-center gap-4">
                      <button
                        disabled
                        className="bg-[#D1D1D1] text-[#919191] w-[120px] sm:w-[250px] sm:h-[40px] h-[34px] rounded inline-flex justify-center items-center gap-2 cursor-not-allowed text-xs font-semibold font-['Poppins']"
                      >
                        Download
                        <Download size={16} strokeWidth={3} />
                      </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Academic;
