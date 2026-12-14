import React, { useCallback, useEffect, useState } from "react";
import API from "../API/axiosConfig";
import Sidemenu from "./Sidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";
import { FaDownload } from "react-icons/fa";

const Assignment = () => {
  const [student, setStudent] = useState({
    id: "",
    name: "",
    phone: "",
    class: "",
    rollNo: "",
  });
  const [assignments, setAssignments] = useState([]);
  const [, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const assignmentsRes = await API.get("/api/student/homework", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      setStudent(assignmentsRes.data.student || {
        id: "",
        name: "",
        phone: "",
        class: "",
        rollNo: "",
      });
      setAssignments(assignmentsRes.data.assignments || []);
    } catch (err) {
      console.error("Error fetching:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const { refreshCard, isRefreshing } = useCardRefresh({
    assignments: fetchData,
  });

  useEffect(() => {
    fetchData();
  }, [fetchData]);



  // if (loading) {
  //   return (
  //     <div className="min-h-screen bg-[#EBE5D9] flex items-center justify-center">
  //       <div className="text-gray-700 font-bold">Loading...</div>
  //     </div>
  //   );
  // }

  return (
    <div className="flex h-screen bg-[var(--bg-app-alt)] text-[var(--text-primary)] font-['Poppins',sans-serif] overflow-hidden">
      <Sidemenu />

      <main className="flex-1 overflow-y-auto w-full bg-[var(--bg-app-alt)]">
        {/* Header */}
        <div className="hidden sm:flex flex-row justify-between items-center pr-8">
          <div className="flex flex-row gap-[30px]">
            <img
              src={student.photo || "/men.png"}
              alt="Student"
              className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
            />
            <div className="flex mt-[30px] gap-[30px]">
              <p className="text-[var(--text-primary)] text-sm font-semibold">
                Name: {student.name}
              </p>
              <p className="text-[var(--text-primary)] text-sm font-semibold">
                Class: {student.class || student.class_id}
              </p>
              <p className="text-[var(--text-primary)] text-sm font-semibold">
                Roll No: {student.rollNo}
              </p>
              <p className="text-[var(--text-primary)] text-sm font-semibold">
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

        <div className="w-full lg:w-[1110px] lg:max-w-none mx-auto px-[10px] sm:px-6 lg:px-0">
          <h1 className="text-[28px] sm:text-[32px] font-[poppins] font-semibold text-[var(--text-primary)] mb-6 uppercase">
            ASSIGNMENT
          </h1>

          {/* Assignment Section */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-card-strong)] rounded overflow-hidden mb-8 sm:w-auto shadow-sm flex flex-col">
            <div className="bg-[var(--bg-card-sage-header)] px-6 py-3 border-b border-[var(--border-card-strong)] flex items-center justify-between gap-2">
              <h2 className="text-[18px] font-[poppins] font-semibold text-[var(--text-primary)] uppercase">
                ASSIGNMENT
              </h2>
              <RefreshButton
                loading={isRefreshing("assignments")}
                onRefresh={() => refreshCard("assignments")}
                ariaLabel="Refresh Assignments"
              />
            </div>

           <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {assignments.map((a, index) => (
                <div 
                  key={index}
                  className="bg-[var(--bg-card)] border border-[var(--border-card)] shadow-sm rounded flex flex-col overflow-hidden min-h-[140px]"
                >
                  <div className="flex justify-between items-center px-4 py-3 border-b border-[var(--border-card)]">
                    <span className="font-bold text-[var(--text-primary)] text-[14px]">
                      {a.subject}
                    </span>
                    <span className="font-bold text-[var(--text-primary)] text-[14px]">
                      {a.title}
                    </span>
                  </div>

                  {a.description ? (
                    <div className="px-4 py-4 flex-1">
                      <p className="text-[13px] text-[var(--text-primary)] font-semibold leading-relaxed">
                        {a.description}
                      </p>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col justify-end">
                      <button
                        onClick={() =>
                          a.download_url &&
                          window.open(
                            `http://192.168.1.5:5000${a.download_url}`,
                            "_blank",
                          )
                        }
                        className="bg-[var(--bg-btn-blue)] text-white w-full py-3 font-[poppins] font-semibold text-[13px] flex items-center justify-center gap-2 hover:bg-[var(--bg-btn-blue-hover)] transition-colors mt-4"
                      >
                        Download <FaDownload className="text-sm" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>


        </div>

        <div className="pb-10"></div>
      </main>
    </div>
  );
};

export default Assignment;
