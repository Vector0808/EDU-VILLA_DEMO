/* eslint-disable no-unused-vars */
import React, { useCallback, useState, useEffect } from "react";
import { Download } from "lucide-react";
import Sidemenu from "./Sidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";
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

  const fetchStudent = useCallback(async () => {
    try {
      const res = await API.get("/api/student/details");
      setStudent(res.data);
    } catch (err) {
      console.error("Error fetching student details:", err);
    }
  }, []);

  useEffect(() => {
    fetchStudent();
  }, [fetchStudent]);

  const fetchAcademicByTerm = useCallback(async (term) => {
    if (!term || term === "Select Term") {
      setAcademic({});
      return;
    }

    try {
      const res = await API.get(`/api/student/academic-update?term=${term}`);
      setAcademic(res.data);
    } catch (err) {
      console.error("Error fetching academic data:", err);
    }
  }, []);

  const handleTermChange = async (e) => {
    const term = e.target.value;
    setSelectedTerm(term);
    await fetchAcademicByTerm(term);
  };

  const { refreshCard, isRefreshing } = useCardRefresh({
    academic: async () => {
      if (selectedTerm === "Select Term") {
        await fetchStudent();
      } else {
        await fetchAcademicByTerm(selectedTerm);
      }
    },
  });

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

      <main className="flex-1 overflow-y-auto w-full bg-[var(--bg-app)]">
        <div className="flex text-[var(--text-primary)] max-sm:flex-col">
          <div className="w-full min-h-screen bg-[var(--bg-app)]">
            {/* Header */}
            <div className="hidden sm:flex flex-row justify-between items-center pr-8">
              <div className="flex flex-row gap-[30px]">
                <img
                  src={student.photo || "/men.png"}
                  alt="Student"
                  className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
                />
                <div className="flex mt-[30px] gap-[30px]">
                  <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                    Name: {student.name}
                  </p>
                  <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                    Class: {student.class || student.class_id}
                  </p>
                  <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                    Roll No: {student.rollNo}
                  </p> 
                  <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                    Ph No: {student.phone}
                  </p>
                </div>
              </div>
              <ThemeToggle className="mt-3" />
            </div>

            <div className="sm:hidden flex items-start justify-between mb-[10px] mt-[22px] px-3">
              <div className="flex items-start flex-1 min-w-0">
                <img
                  src={student.photo || "/men.png"}
                  alt="Student"
                  className="w-[64px] h-[84px] rounded-full object-cover"
                />
                <div className="ml-[20px] space-y-1 flex-1 min-w-0">
                  <div className="flex items-start w-full">
                    <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Name :</span>
                    <span className="flex-1 min-w-0 font-semibold text-xs font-[Poppins] text-[var(--text-primary)] truncate">{student.name}</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Class :</span>
                    <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.class || student.class_id}</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-[52px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Roll No :</span>
                    <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.rollNo}</span>
                  </div>
                  <div className="flex items-start">
                    <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Ph No :</span>
                    <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.phone}</span>
                  </div>
                </div>
              </div>
              <ThemeToggle className="ml-2" />
            </div>

            

            <div className="border sm:mt-[5.7px] mb-[10px] border-[var(--border-divider)]" />

            {/* Grades Section */}
            <div className="max-sm:px-3">
              <h2 className="sm:ml-[30px] max-sm:ml-0 text-[var(--text-primary)] text-[28px] font-bold font-['Poppins'] uppercase mb-4 tracking-wide">
                GRADES
              </h2>

              <div className="bg-[var(--bg-brand-strong)] text-white p-3 sm:ml-[30px] rounded-t-lg sm:w-[920px] w-full flex justify-between items-center gap-3">
                <div className="flex justify-between sm:justify-start sm:gap-[100px] items-center flex-1">
                  <span className="text-white text-lg font-semibold sm:ml-[30px] font-['Poppins']">
                    Result
                  </span>
                  <select
                    value={selectedTerm}
                    onChange={handleTermChange}
                    className="outline-none p-1 bg-transparent text-white text-lg font-semibold max-sm:text-base font-['Poppins'] text-right sm:text-left cursor-pointer"
                  >
                    {terms.map((term) => (
                      <option
                        key={term}
                        value={term}
                        className="text-white bg-[var(--bg-brand-strong)]"
                      >
                        {term}
                      </option>
                    ))}
                  </select>
                </div>
                <RefreshButton
                  loading={isRefreshing("academic")}
                  onRefresh={() => refreshCard("academic")}
                  ariaLabel="Refresh Result and Academic Details"
                />
              </div>

              <div className="bg-[var(--bg-card-olive-soft)] p-4 sm:ml-[30px] rounded-b-lg flex justify-between items-center sm:w-[920px] sm:pr-[85px] w-full mb-6">
                <p className="sm:ml-[30px] text-white text-base font-bold uppercase font-['Poppins'] tracking-wide">
                  {selectedTerm === "Select Term" ? "HALF YEARLY" : selectedTerm} EXAM
                </p>

                {resultAvailable ? (
                  <button
                    onClick={() => handlePreview(academic.result_download)}
                    className="w-[120px] sm:w-[160px] h-[34px] bg-[var(--bg-btn-blue)] hover:bg-[var(--bg-btn-blue-hover)] cursor-pointer rounded-md inline-flex justify-center items-center gap-2 text-white text-xs font-semibold font-['Poppins'] transition-colors"
                  >
                    Download
                    <Download size={16} />
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-[120px] sm:w-[160px] h-[34px] bg-[var(--bg-btn-disabled)] text-[var(--text-btn-disabled)] rounded-md inline-flex justify-center items-center gap-2 cursor-not-allowed text-xs font-semibold font-['Poppins']"
                  >
                    Not Available
                  </button>
                )}
              </div>

              <div className="border-b border-[var(--border-divider)] sm:border-[var(--border-divider-subtle)] sm:w-[920px] sm:ml-[30px] mt-2 mb-6" />

              {/* Score Display */}
              <div className="flex items-center gap-6 sm:justify-between sm:gap-0 sm:w-[920px] mb-8 max-sm:px-2 sm:ml-[30px]">
                <div className="flex flex-col items-center">
                  <img
                    src="/Score.png"
                    alt="Result"
                    className="w-[140px] h-[140px] sm:w-[240px] sm:h-[240px] object-contain"
                  />
                  <span className="text-[var(--text-primary)] font-bold text-[22px] mt-1 font-['Poppins']"></span>
                </div>
                <div className="hidden sm:flex items-center gap-4">
                  {[...Array(5)].map((_, idx) => (
                    <span key={idx} className="w-11 h-3 bg-[var(--text-brand)]" />
                  ))}
                </div>
                <div>
                  <p className="text-[75px] sm:text-[90px] leading-none font-extrabold text-[var(--text-brand)] font-['Poppins'] tracking-tighter">
                    {remarks === "N/A" ? "0%" : remarks}
                  </p>
                </div>
              </div>

              <div className="border-b border-[var(--border-divider)] sm:border-[var(--border-divider-subtle)] sm:w-[920px] sm:ml-[30px] mt-2 mb-6" />

              {/* Admit Card */}
              <div className="sm:ml-[30px] sm:w-[920px] pb-[30px]">
                <div className="flex items-center justify-between w-full max-sm:px-2">
                  <span className="text-[17px] font-bold text-[var(--text-primary)] uppercase font-['Poppins'] tracking-wide">Admit Card</span>
                  <div className="flex items-center gap-4">
                    {admitAvailable ? (
                      <button
                        onClick={() => handlePreview(academic.admit_download)}
                        className="w-[120px] sm:w-[250px] sm:h-[40px] h-[34px] bg-[var(--bg-btn-blue)] hover:bg-[var(--bg-btn-blue-hover)] cursor-pointer rounded inline-flex justify-center items-center gap-2 text-white text-xs font-semibold font-['Poppins'] transition-colors"
                      >
                        Download
                        <Download size={16} />
                      </button>
                    ) : (
                      <button
                        disabled
                        className="bg-[var(--bg-btn-disabled)] text-[var(--text-btn-disabled)] w-[120px] sm:w-[250px] sm:h-[40px] h-[34px] rounded inline-flex justify-center items-center gap-2 cursor-not-allowed text-xs font-semibold font-['Poppins']"
                      >
                        Download
                        <Download size={16} strokeWidth={3} />
                      </button>
                    )}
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
