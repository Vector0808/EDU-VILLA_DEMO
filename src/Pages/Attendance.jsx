import React, { useState, useEffect } from "react";
import API from "../API/axiosConfig";
import { FaRegCheckCircle } from "react-icons/fa";
import { X } from "lucide-react";
import Sidemenu from "./Sidemenu";

const Attendance = () => {
  const [student, setstudent] = useState({
    name: "",
    phone: "",
    rollNo: "",
    Class: "",
    photo: "",
  });

   const [selectedMonth, setSelectedMonth] = useState("select Month");

  const [attendanceData, setAttendanceData] = useState([]);

  const [attendancePercentage, setAttendancePercentage] = useState(0);

  const fetchAttendance = async () => {
    try {
      const Id = localStorage.getItem("student_Id");
      //console.log("Fetched from localStorage:", Id);

      if (!Id) {
        console.error("No student ID found in localStorage");
        return;
      }

      const res = await API.get(
        `api/students/attendance-status/${Id}?month=${selectedMonth}`
      );
      const data = res.data;
      //console.log("API Response:", data);

      setstudent({
        name: data.name || "",
        phone: data.phone || "",
        email: data.email || "",
        class: data.class || "",
        photo: data.photo || "",
        rollNo: data.rollNo || "",
      });

      if (Array.isArray(data.records) && data.records.length > 0) {
        setAttendanceData(
          data.records.map((r) => ({
            date: r.date,
            status: r.status.toLowerCase(),
          }))
        );

        if (data.percentage) {
          const numericPercent = parseFloat(data.percentage.replace("%", ""));
          setAttendancePercentage(numericPercent);
        } else {
          console.warn("No percentage found in API");
          setAttendancePercentage(0);
        }
      } else {
       // console.log("empty record");
        setAttendanceData([]);
        setAttendancePercentage(0);
      }
    } catch (error) {
      console.error("Error fetching attendance", error);
      const total = attendanceData.length;
      const presentCount = attendanceData.filter(
        (d) => d.status === "present"
      ).length;
      setAttendancePercentage(Math.round((presentCount / total) * 100));
    }
  };

  useEffect(() => {
    fetchAttendance();
  });

  const handleStatusChange = (idx, newStatus) => {
    setAttendanceData((prevData) => {
      const updated = [...prevData];
      updated[idx].status = newStatus;
      return updated;
    });
  };

  return (
    <div className="flex w-auto h-screen">
      <Sidemenu />

      {/* ===== Desktop Layout ===== */}
      <main className="overflow-x-auto flex-1 hidden sm:block h-screen bg-white">
        <div className="bg-[#F0EADC] min-h-screen pb-[30px]">
          {/* Header */}
          <div className="flex flex-row gap-[30px]">
            <img
              src={student.photo || "/men.png"}
              alt="Student"
              className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
            />
            <div className="flex mt-[30px] gap-[30px]">
              <p className="text-black text-sm font-semibold  font-[Poppins] ">
                Name: {student.name}
              </p>
              <p className="text-black text-sm font-semibold font-[Poppins] ">
                Class: {student.class || student.class_id}
              </p>
              <p className="text-black text-sm font-semibold font-[Poppins] ">
                Roll No: {student.rollNo}
              </p>
              <p className="text-black text-sm font-semibold font-[Poppins] ">
                Ph No: {student.phone}
              </p>
            </div> 
          </div>

          <div className="border-b sm:mt-[5.7px] mb-[30px] border-[#A3A68A]" />

          {/* Title */}
          <div className="justify-between items-center flex flex-row">
            <h1 className="text-[#576238] pt-[15px] text-6xl ml-[30px] font-semibold font-['Poppins'] capitalize mb-2">
              ATTENDANCE
            </h1>
            <div className="flex gap-[80px]">
              <img
                src="Data_Analysis.png"
                alt="attendance"
                className="w-[150px]"
              />
              <span className="text-8xl mt-7 mr-[30px] font-extrabold font-['Poppins'] text-[#576238]">
                {attendancePercentage}%
              </span>
            </div>
          </div>

          {/* Month Select */}
          <div className="mb-4">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="border-2 border-[#B6B79E] ml-[28px] mb-[19.5px] px-1 py-1 font-semibold font-['Poppins']"
            >
              {[
                "Select Month",
                "January",
                "February",
                "March",
                "April",
                "May",
                "June",
                "July",
                "August",
                "September",
                "October",
                "November",
                "December",
              ].map((month) => (
                <option key={month}>{month}</option>
              ))}
            </select>
          </div>

          {/* Attendance Table */}
          <div className="ml-[30px] pb-[30px] mr-[30px]">
            <table className="w-full text-center">
              <thead>
                <tr className="bg-[#576238] text-base font-semibold font-['Poppins'] text-white">
                  <th className="p-2">Date</th>
                  <th className="p-3">Present</th>
                  <th className="p-3">Absent</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((entry, idx) => (
                  <tr key={idx}>
                    <td className="border border-[#CAC8B3] text-black text-2xl font-semibold font-['Poppins']">
                      {entry.date}
                    </td>

                    <td className="p-2 border border-[#CAC8B3]">
                      <div className="flex justify-center">
                        <button
                          onClick={() => handleStatusChange(idx, "present")}
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] transition ${
                            entry.status === "present"
                              ? "bg-[#ACE184] text-[#49B029]"
                              : "bg-[#CCCCCC] text-[#666666]"
                          }`}
                        >
                          <FaRegCheckCircle className="w-4 h-4" /> Present
                        </button>
                      </div>
                    </td>

                    <td className="p-2 border border-[#CAC8B3]">
                      <div className="flex justify-center">
                        <button
                          onClick={() => handleStatusChange(idx, "absent")}
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] transition ${
                            entry.status === "absent"
                              ? "bg-[#FF6669] text-[#990003]"
                              : "bg-[#CCCCCC] text-[#666666]"
                          }`}
                        >
                          <X className="w-4 h-4" /> Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* ===== Mobile Layout ===== */}
      <main className="block sm:hidden flex-1 bg-[#F0EADC]  overflow-y-auto min-h-screen">
        {/* Header */}
        <div className="flex items-start mb-[10px] mt-[22px] px-3">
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

        <div className="border border-[#A3A68A] -mx-3 mb-[15px]"></div>

       <div className="px-3">
         <h1 className="text-[#576238] text-left text-3xl font-semibold font-['Poppins']">
          ATTENDANCE
        </h1>

        <div className="flex flex-row justify-center items-center mb-5">
          <img
            src="Data_Analysis.png"
            alt="attendance"
            className="w-[120px] h-[120px]"
          />
          <h1 className="text-5xl font-extrabold font-['Poppins'] text-[#576238]">
            {attendancePercentage}%
          </h1>
        </div>

        {/* Month Select */}
        <div className="flex justify-start mb-5">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="border-1 border-[#576238] rounded-sm px-1 py-1 font-semibold font-['Poppins]"
          >
            {[
              "Select Month",
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ].map((month) => (
              <option key={month}>{month}</option>
            ))}
          </select>
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-[#CAC8B3] text-center rounded-lg shadow-md">
            <thead>
              <tr className="bg-[#576238] text-sm font-semibold text-white font-['Poppins']">
                <th className="p-2 border border-[#CAC8B3]">Date</th>
                <th className="p-2 border border-[#CAC8B3]">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((entry, idx) => {
                const day = new Date(entry.date)
                  .getDate()
                  .toString()
                  .padStart(2, "0");
                return (
                  <tr key={idx} className="even:bg-[#F9F7ED]">
                    <td className="border border-[#CAC8B3] text-black text-lg font-semibold font-['Poppins']">
                      {day}
                    </td>
                    <td className="border border-[#CAC8B3] p-2">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleStatusChange(idx, "present")}
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] transition ${
                            entry.status === "present"
                              ? "bg-[#ACE184] text-[#49B029]"
                              : "bg-[#CCCCCC] text-[#666666]"
                          }`}
                        >
                          <FaRegCheckCircle className="w-4 h-4" /> Present
                        </button>
                        <button
                          onClick={() => handleStatusChange(idx, "absent")}
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] transition ${
                            entry.status === "absent"
                              ? "bg-[#FF6669] text-[#990003]"
                              : "bg-[#CCCCCC] text-[#666666]"
                          }`}
                        >
                          <X className="w-4 h-4" /> Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })} 
            </tbody>
          </table>
        </div>
       </div>
      </main>
    </div>
  );
};

export default Attendance;
