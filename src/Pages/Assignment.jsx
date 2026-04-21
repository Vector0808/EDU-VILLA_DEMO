import React, { useEffect, useState } from "react";
import API from "../API/axiosConfig";
import Sidemenu from "./Sidemenu";

const mockStudent = {
  name: "",
  phone: "",
  class: "",
  email: "",
};

const mockAssignments = [];

const Assignment = () => {
  const useMock = false;
  const [student, setStudent] = useState({
    name: "",
    phone: "",
    class: "",
    rollNo: "",
  });
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(false);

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

        //console.log("Fetched assignments:", assignmentsRes.data);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F2EBD9] flex items-center justify-center">
        <div className="text-gray-700">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen">
      <Sidemenu />

      <main className="overflow-x-auto flex-1 h-screen bg-white">
        <div className="bg-[#F0EADC] min-h-screen pb-[30px] text-gray-800">
          {/* ✅ Responsive Student Header Card */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4  ">
            <div className="flex items-center sm:mt-0 mt-2 sm:mb-0 mb-1 gap-4">
              <img
                src={student.photo || "/men.png"}
                alt="student"
                className="sm:w-[40px] sm:h-[51px] w-[64px]  h-[84px] ml-[15px] sm:mt-[10px] sm:ml-[30px] sm:pb-[4px] object-cover rounded-xl sm:rounded-full"
              />
              <div className="flex flex-col justify-center sm:mt-[2px] sm:gap-[300px]   sm:flex-row">
                <div>
                  <p className="sm:text-sm text-xs font-[poppins] font-semibold capitalize">
                    Name: {student.name}
                  </p>
                  <p className="sm:text-sm text-xs font-[poppins] font-semibold capitalize">
                    Class: {student.class || student.class_id}
                  </p>
                </div>
                <div>
                  <p className="sm:text-sm text-xs font-[poppins] font-semibold capitalize">
                    Roll No: {student.rollNo}
                  </p>
                  <p className="sm:text-sm text-xs font-[poppins] font-semibold capitalize">
                    Ph No: {student.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b mb-6 border-[#A3A68A]" />

          {/* Title */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl font-bold font-['Poppins'] mb-6 text-center sm:text-left">
              ASSIGNMENT
            </h1>

            {/* Assignment Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {assignments.map((a, index) => (
                <div
                  key={index}
                  className="bg-transparent border border-black rounded-md overflow-hidden"
                >
                  {/* Header */}
                  <div className="flex justify-between items-center bg-[#C4CFB2] px-4 py-2 font-semibold text-sm sm:text-base">
                    <div>{a.subject}</div>
                    <div>{a.title}</div>
                  </div>

                  {/* Description */}
                  <div className="bg-white p-4 border-t border-gray-200 min-h-[80px]">
                    {a.description ? (
                      <p className="text-sm leading-relaxed">{a.description}</p>
                    ) : (
                      <p className="text-sm text-gray-600">
                        No text task. See PDF below.
                      </p>
                    )}
                  </div>

                  {/* Download Button */}
                  <div className="px-4 py-3">
                    {a.download_url ? (
                      <a
                        href={`http://192.168.1.5:5000${a.download_url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center text-white font-semibold px-4 py-2 rounded-md bg-[#0A66C2] hover:opacity-90"
                      >
                        Download ⬇️
                      </a>
                    ) : (
                      <div className="h-2" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10" />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Assignment;
