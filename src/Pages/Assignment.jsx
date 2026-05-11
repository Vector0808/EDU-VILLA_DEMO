import React, { useEffect, useState } from "react";
import API from "../API/axiosConfig";
import Sidemenu from "./Sidemenu";
import { FaDownload } from "react-icons/fa";

const mockStudent = {
  name: "Raihan Raza",
  phone: "9556842525",
  class: "IX",
  rollNo: "01",
};

const mockAssignments = [
  {
    subject: "English",
    title: "Essay Writing",
    description:
      "1. Write an essay on our beloved Prophet Muhammad(PBUH) in 100 words.",
  },
  {
    subject: "History",
    title: "Home Work",
    description:
      "1. Write aal question answers from the chapter 1 task no, 3 and read the passages.",
  },
  { subject: "Maths", title: "PDF Assignment", download_url: "#" },
  { subject: "Arabic", title: "PDF Assignment", download_url: "#" },
];



const Assignment = () => {
  const useMock = false;
  const [student, setStudent] = useState({
    id: "",
    name: "",
    phone: "",
    class: "",
    rollNo: "",
  });
  const [assignments, setAssignments] = useState([]);
  const [, setLoading] = useState(false);

  useEffect(() => {
    if (useMock) {
      setTimeout(() => {
        setStudent(mockStudent);
        setAssignments(mockAssignments);
        setLoading(false);
      }, 400);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const assignmentsRes = await API.get("/api/student/homework", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        setAssignments(assignmentsRes.data);
        setStudent(assignmentsRes.data.student || mockStudent);
        setAssignments(assignmentsRes.data.assignments || mockAssignments);
      } catch (err) {
        console.error("Error fetching:", err);
        setStudent(mockStudent);
        setAssignments(mockAssignments);
      } finally {
        setLoading(false);
      }


    };
    fetchData();
  }, [useMock]);



  // if (loading) {
  //   return (
  //     <div className="min-h-screen bg-[#EBE5D9] flex items-center justify-center">
  //       <div className="text-gray-700 font-bold">Loading...</div>
  //     </div>
  //   );
  // }

  return (
    <div className="flex h-screen bg-[#EBE5D9] font-['Poppins',sans-serif] overflow-hidden">
      <Sidemenu />

      <main className="flex-1 overflow-y-auto w-full bg-[#EBE5D9]">
        {/* Header */}
        <div className="hidden sm:flex flex-row gap-[30px]">
          <img
            src={student.photo || "/men.png"}
            alt="Student"
            className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
          />
          <div className="flex mt-[30px] gap-[30px]">
            <p className="text-black text-sm font-semibold">
              Name: {student.name}
            </p>
            <p className="text-black text-sm font-semibold">
              Class: {student.class || student.class_id}
            </p>
            <p className="text-black text-sm font-semibold">
              Roll No: {student.rollNo}
            </p>
            <p className="text-black text-sm font-semibold">
              Ph No: {student.phone}
            </p>
          </div>
        </div>

        <div className="sm:hidden flex items-start mb-[10px] mt-[22px] px-3">
          <img
            src={student.photo || "/men.png"}
            alt="Student" 
            className="w-[64px] h-[84px] rounded-full"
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

        <div className="w-full lg:w-[1110px] lg:max-w-none mx-auto px-[10px] sm:px-6 lg:px-0">
          <h1 className="text-[28px] sm:text-[32px] font-[poppins] font-semibold text-black mb-6 uppercase">
            ASSIGNMENT
          </h1>

          {/* Assignment Section */}
          <div className="bg-white border border-gray-400 rounded overflow-hidden mb-8 sm:w-auto  shadow-sm lg:h-[448px] flex flex-col">
            <div className="bg-[#C8D1B7] px-6 py-3 border-b border-gray-400">
              <h2 className="text-[18px] font-[poppins] font-semibold text-black uppercase">
                ASSIGNMENT
              </h2>
            </div>

            <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2  gap-4 sm:gap-6 flex-1 overflow-y-auto">
              {assignments.map((a, index) => (
                <div 
                  key={index}
                  className="bg-white border border-gray-200 shadow-sm rounded flex flex-col overflow-hidden min-h-[140px]"
                >
                  <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
                    <span className="font-bold text-black text-[14px]">
                      {a.subject}
                    </span>
                    <span className="font-bold text-black text-[14px]">
                      {a.title}
                    </span>
                  </div>

                  {a.description ? (
                    <div className="px-4 py-4 flex-1">
                      <p className="text-[13px] text-black font-semibold leading-relaxed">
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
                        className="bg-[#0A5699] text-white w-full py-3 font-[poppins] font-semibold text-[13px] flex items-center justify-center gap-2 hover:bg-[#08457a] transition-colors mt-4"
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
