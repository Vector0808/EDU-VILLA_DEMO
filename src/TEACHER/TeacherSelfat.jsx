/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import API from "../API/axiosConfig"; // ✅ Centralized Axios Instance
import { FaRegCheckCircle } from "react-icons/fa";
import { X } from "lucide-react";
import TSidemenu from "./TSidemenu";

const TeacherSelfat = () => {
  const [selectedMonth, setSelectedMonth] = useState("Select Month");
  const [teacher, setTeacher] = useState({
    name: "",
    phone: "",
    email: "",
  }); 

 
  const [attendanceData, setAttendanceData] = useState([]);

  const [attendancePercentage, setAttendancePercentage] = useState(0);

  // 📦 Fetch attendance from backend
  const fetchAttendance = async () => {
    try {
      const res = await API.get(
        `api/teachers/attendance/view?month=${selectedMonth}`
      );
      const data = res.data;

      if (data && data.records) {
        const formatted = data.records.map((r) => ({
          date: r.date,
          status: r.status.toLowerCase(),
        }));
 
        setAttendanceData(formatted);
        setAttendancePercentage(parseFloat(data.percentage.replace("%", "")));
        setTeacher({
          name: data.teacher.name,
          phone: data.teacher.phone,
          email: data.teacher.email,
          photo: data.teacher.photo,
        });
      }
    } catch (error) {
      console.error("Error fetching attendance", error);

      // fallback to dummy
      const total = attendanceData.length;
      const presentCount = attendanceData.filter(
        (d) => d.status === "present"
      ).length;
      setAttendancePercentage(Math.round((presentCount / total) * 100));
    }
  };

  // Run when month changes
  useEffect(() => {
    fetchAttendance();
  }, [selectedMonth]);

  return (
    <div className=" flex w-auto h-screen">
      <TSidemenu />

      {/* ===== Desktop Layout ===== */}

      <main className="overflow-x-auto flex-1 hidden sm:block h-screen bg-white">
        <div className="bg-[#F0EADC] min-h-screen  pb-[30px]">
          {/* Header */}
          <div className="flex flex-row gap-[30px]  ">
            <img
              src={teacher.photo || "/men.png"}
              className="w-[40px] h-[51px] mt-[9px]  ml-[30px] object-cover rounded-full"
            />

            <div className="flex mt-[20px] gap-[30px] ">
              <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
                Name: {teacher.name}
              </p>

              <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
                Ph No: {teacher.phone}
              </p>
              <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
                Email: {teacher.email}
              </p>
            </div> 
          </div>
          <div className="border-b -mx-0.25 mb-[30px] mt-[6px] border-[#A3A68A]"></div>

          {/* Title */}
          <div className="justify-between items-center flex flex-row">
            <h1 className="text-[#576238] pt-[15px] text-6xl  ml-[30px] font-semibold font-['Poppins'] capitalize mb-2">
              ATTENDANCE
            </h1>
            <div className="flex gap-[80px]">
              <img
                src="/Data_Analysis.png"
                alt="attendance"
                className="w-[150px]  "
              />
              <span className="text-8xl mt-7 mr-[30px] font-extrabold font-['Poppins'] capitalize   text-[#576238]">
                {attendancePercentage}%
              </span>
            </div>
          </div>

          {/* Month Select */}
          <div className="mb-4">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="border-2 border-[#B6B79E] ml-[28px] mb-[19.5px]  px-1 py-1 font-semibold font-['Poppins']"
            >
              <option>Select Month</option>
              <option>January</option>
              <option>February</option>
              <option>March</option>
              <option>April</option>
              <option>May</option>
              <option>June</option>
              <option>July</option>
              <option>August</option>
              <option>September</option>
              <option>October</option>
              <option>November</option>
              <option>December</option>
            </select>
          </div>

          {/* Attendance Table */}
          <div className="ml-[30px] pb-[30px] mr-[30px]">
            <table className="w-full text-center">
              <thead className="w-full">
                <tr className="bg-[#576238] text-base font-semibold font-['Poppins'] capitalize text-white">
                  <th className="p-2">Date</th>
                  <th className="p-3">Present</th>
                  <th className="p-3">Absent</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((entry, idx) => (
                  <tr key={idx} className="">
                    {/* Date */}
                    <td className="border border-[#CAC8B3] text-black text-2xl font-semibold font-['Poppins'] capitalize">
                      {entry.date}
                    </td>

                    {/* Present Button */}
                    <td className="p-2 border border-[#CAC8B3]">
                      <div className="p-[2px] rounded-md flex justify-center">
                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition
                        ${
                          entry.status === "present"
                            ? "bg-[#ACE184] text-[#49B029]"
                            : "bg-[#CCCCCC] text-[#666666]"
                        }`}
                        >
                          <FaRegCheckCircle className="w-4 h-4" /> Present
                        </button>
                      </div>
                    </td>

                    {/* Absent Button */}
                    <td className="p-2 border border-[#CAC8B3]">
                      <div className="p-[2px] rounded-md flex justify-center">
                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition
                        ${
                          entry.status === "absent"
                            ? "bg-[#FF6669] text-[#990003] hover:bg-[#a97879]"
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

      {/* ===== Androiddddddd Layout ===== */}

      <main className="block sm:hidden flex-1 bg-[#F0EADC] px-2 py-2 overflow-y-auto min-h-screen">
        {/* Header */}
        <div className="flex items-center mb-4">
          <img
            src={teacher.photo || "/men.png"}
            alt="Teacher"
            className="w-[64px] h-[84px] rounded-md object-cover"
          />
          <div className="ml-4 text-left">
            <p className="text-[#000] font-semibold font-[poppins] text-xs">
              Name: {teacher.name}
            </p>
            <p className="font-semibold font-[poppins] text-xs">
              Ph No: {teacher.phone}
            </p>
            <p className="font-semibold font-[poppins] break-all text-xs">
              Email: {teacher.email}
            </p>
          </div> 
        </div>

        <div className="border border-[#A3A68A] -mx-3 mb-[15px]"></div>

        {/* Attendance Title */}
        <h1 className="text-[#576238] text-left text-3xl font-semibold font-['Poppins']  ">
          ATTENDANCE
        </h1>

        {/* Attendance Summary */}
        <div className="flex flex-row justify-center items-center mb-5">
          <img
            src="/Data_Analysis.png"
            alt="attendance"
            className="w-[120px] h-[120px] "
          />
          <h1 className="text-5xl font-extrabold font-['Poppins'] text-[#576238] text-center">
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
            <option>Select Month</option>
            <option>January</option>
            <option>February</option>
            <option>March</option>
            <option>April</option>
            <option>May</option>
            <option>June</option>
            <option>July</option>
            <option>August</option>
            <option>September</option>
            <option>October</option>
            <option>November</option>
            <option>December</option>
          </select>
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-[#CAC8B3] text-center  rounded-lg shadow-md">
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
                    {/* Date */}
                    <td className="border border-[#CAC8B3] text-black text-lg font-semibold font-['Poppins']">
                      {day}
                    </td>

                    {/* Status Buttons */}
                    <td className="border border-[#CAC8B3] p-2">
                      <div className="flex justify-center gap-2">
                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition
                        ${
                          entry.status === "present"
                            ? "bg-[#ACE184] text-[#49B029]"
                            : "bg-[#CCCCCC] text-[#666666]"
                        }`}
                        >
                          <FaRegCheckCircle className="w-4 h-4" /> Present
                        </button>
                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition
                        ${
                          entry.status === "absent"
                            ? "bg-[#FF6669] text-[#990003] hover:bg-[#a97879]"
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
      </main>
    </div>
  );
};

export default TeacherSelfat;
