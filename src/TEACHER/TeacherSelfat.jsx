/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import API from "../API/axiosConfig"; // ✅ Centralized Axios Instance
import { FaRegCheckCircle } from "react-icons/fa";
import { X } from "lucide-react";
import TSidemenu from "./TSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";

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

  const { refreshCard, isRefreshing } = useCardRefresh({
    attendance: fetchAttendance,
  });

  // Run when month changes
  useEffect(() => {
    fetchAttendance();
  }, [selectedMonth]);

  return (
    <div className=" flex w-auto h-screen">
      <TSidemenu />

      {/* ===== Desktop Layout ===== */}

      <main className="overflow-x-auto flex-1 hidden sm:block h-screen bg-[var(--bg-app)]">
        <div className="bg-[var(--bg-app)] text-[var(--text-primary)] min-h-screen  pb-[30px]">
          {/* Header */}
          <div className="flex flex-row justify-between items-center pr-8">
            <div className="flex flex-row gap-[30px]  ">
              <img
                src={teacher.photo || "/men.png"}
                className="w-[40px] h-[51px] mt-[9px]  ml-[30px] object-cover rounded-full"
              />

              <div className="flex mt-[20px] gap-[30px] ">
                <p className="text-center justify-start text-[var(--text-primary)] text-sm font-semibold font-['Poppins'] capitalize">
                  Name: {teacher.name}
                </p>

                <p className="text-center justify-start text-[var(--text-primary)] text-sm font-semibold font-['Poppins'] capitalize">
                  Ph No: {teacher.phone}
                </p>
                <p className="text-center justify-start text-[var(--text-primary)] text-sm font-semibold font-['Poppins'] capitalize">
                  Email: {teacher.email}
                </p>
              </div> 
            </div>
            <ThemeToggle className="mt-2" />
          </div>
          <div className="border-b -mx-0.25 mb-[30px] mt-[6px] border-[var(--border-divider)]"></div>

          {/* Title */}
          <div className="justify-between items-center flex flex-row">
            <h1 className="text-[var(--text-brand)] pt-[15px] text-6xl  ml-[30px] font-semibold font-['Poppins'] capitalize mb-2">
              ATTENDANCE
            </h1>
            <div className="flex gap-[80px]">
              <img
                src="/Data_Analysis.png"
                alt="attendance"
                className="w-[150px]  "
              />
              <span className="text-8xl mt-7 mr-[30px] font-extrabold font-['Poppins'] capitalize   text-[var(--text-brand)]">
                {attendancePercentage}%
              </span>
            </div>
          </div>

          {/* Month Select */}
          <div className="mb-4 ml-[28px] mr-[30px] flex items-center justify-between gap-3">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="border-2 border-[var(--border-sage)] bg-[var(--bg-input-card)] text-[var(--text-primary)] px-1 py-1 font-semibold font-['Poppins']"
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
            <RefreshButton
              loading={isRefreshing("attendance")}
              onRefresh={() => refreshCard("attendance")}
              ariaLabel="Refresh Attendance"
            />
          </div>

          {/* Attendance Table */}
          <div className="ml-[30px] pb-[30px] mr-[30px]">
            <table className="w-full text-center">
              <thead className="w-full">
                <tr className="bg-[var(--bg-table-header)] text-base font-semibold font-['Poppins'] capitalize text-[var(--text-table-header)]">
                  <th className="p-2">Date</th>
                  <th className="p-3">Present</th>
                  <th className="p-3">Absent</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((entry, idx) => (
                  <tr key={idx} className="">
                    {/* Date */}
                    <td className="border border-[var(--border-table)] text-[var(--text-primary)] text-2xl font-semibold font-['Poppins'] capitalize">
                      {entry.date}
                    </td>

                    {/* Present Button */}
                    <td className="p-2 border border-[var(--border-table)]">
                      <div className="p-[2px] rounded-md flex justify-center">
                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition
                        ${
                          entry.status === "present"
                            ? "bg-[var(--bg-present)] text-[var(--text-present)]"
                            : "bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]"
                        }`}
                        >
                          <FaRegCheckCircle className="w-4 h-4" /> Present
                        </button>
                      </div>
                    </td>

                    {/* Absent Button */}
                    <td className="p-2 border border-[var(--border-table)]">
                      <div className="p-[2px] rounded-md flex justify-center">
                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition
                        ${
                          entry.status === "absent"
                            ? "bg-[var(--bg-absent)] text-[var(--text-absent)] hover:bg-[var(--bg-absent-hover)]"
                            : "bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]"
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

      <main className="block sm:hidden flex-1 bg-[var(--bg-app)] text-[var(--text-primary)] px-2 py-2 overflow-y-auto min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <img
              src={teacher.photo || "/men.png"}
              alt="Teacher"
              className="w-[64px] h-[84px] rounded-md object-cover"
            />
            <div className="ml-4 text-left">
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] text-xs">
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
          <ThemeToggle />
        </div>

        <div className="border border-[var(--border-divider)] -mx-3 mb-[15px]"></div>

        {/* Attendance Title */}
        <h1 className="text-[var(--text-brand)] text-left text-3xl font-semibold font-['Poppins']  ">
          ATTENDANCE
        </h1>

        {/* Attendance Summary */}
        <div className="flex flex-row justify-center items-center mb-5">
          <img
            src="/Data_Analysis.png"
            alt="attendance"
            className="w-[120px] h-[120px] "
          />
          <h1 className="text-5xl font-extrabold font-['Poppins'] text-[var(--text-brand)] text-center">
            {attendancePercentage}%
          </h1>
        </div>

        {/* Month Select */}
        <div className="flex justify-between items-center gap-2 mb-5">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="border-1 border-[var(--border-brand)] bg-[var(--bg-input-card)] text-[var(--text-primary)] rounded-sm px-1 py-1 font-semibold font-['Poppins]"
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
          <RefreshButton
            loading={isRefreshing("attendance")}
            onRefresh={() => refreshCard("attendance")}
            ariaLabel="Refresh Attendance"
          />
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-[var(--border-table)] text-center  rounded-lg shadow-md">
            <thead>
              <tr className="bg-[var(--bg-table-header)] text-sm font-semibold text-[var(--text-table-header)] font-['Poppins']">
                <th className="p-2 border border-[var(--border-table)]">Date</th>
                <th className="p-2 border border-[var(--border-table)]">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((entry, idx) => {
                const day = new Date(entry.date)
                  .getDate()
                  .toString()
                  .padStart(2, "0");
                return (
                  <tr key={idx} className="even:bg-[var(--bg-table-row-alt)]">
                    {/* Date */}
                    <td className="border border-[var(--border-table)] text-[var(--text-primary)] text-lg font-semibold font-['Poppins']">
                      {day}
                    </td>

                    {/* Status Buttons */}
                    <td className="border border-[var(--border-table)] p-2">
                      <div className="flex justify-center gap-2">
                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition
                        ${
                          entry.status === "present"
                            ? "bg-[var(--bg-present)] text-[var(--text-present)]"
                            : "bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]"
                        }`}
                        >
                          <FaRegCheckCircle className="w-4 h-4" /> Present
                        </button>
                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition
                        ${
                          entry.status === "absent"
                            ? "bg-[var(--bg-absent)] text-[var(--text-absent)] hover:bg-[var(--bg-absent-hover)]"
                            : "bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]"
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
