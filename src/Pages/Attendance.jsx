import React, { useCallback, useState, useEffect } from "react";
import API from "../API/axiosConfig";
import { FaRegCheckCircle } from "react-icons/fa";
import { X } from "lucide-react";
import Sidemenu from "./Sidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";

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

  const fetchAttendance = useCallback(async () => {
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
      setAttendanceData((prev) => {
        const total = prev.length;
        const presentCount = prev.filter((d) => d.status === "present").length;
        setAttendancePercentage(total ? Math.round((presentCount / total) * 100) : 0);
        return prev;
      });
    }
  }, [selectedMonth]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    attendance: fetchAttendance,
  });

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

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
      <main className="overflow-x-auto flex-1 hidden sm:block h-screen bg-[var(--bg-app)]">
        <div className="bg-[var(--bg-app)] text-[var(--text-primary)] min-h-screen pb-[30px]">
          {/* Header */}
          <div className="flex flex-row justify-between items-center pr-8">
            <div className="flex flex-row gap-[30px]">
              <img
                src={student.photo || "/men.png"}
                alt="Student"
                className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
              />
              <div className="flex mt-[30px] gap-[30px]">
                <p className="text-[var(--text-primary)] text-sm font-semibold  font-[Poppins] ">
                  Name: {student.name}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins] ">
                  Class: {student.class || student.class_id}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins] ">
                  Roll No: {student.rollNo}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins] ">
                  Ph No: {student.phone}
                </p>
              </div> 
            </div>
            <ThemeToggle className="mt-3" />
          </div>

          <div className="border-b sm:mt-[5.7px] mb-[30px] border-[var(--border-divider)]" />

          {/* Title */}
          <div className="justify-between items-center flex flex-row">
            <h1 className="text-[var(--text-brand)] pt-[15px] text-6xl ml-[30px] font-semibold font-['Poppins'] capitalize mb-2">
              ATTENDANCE
            </h1>
            <div className="flex gap-[80px]">
              <img
                src="Data_Analysis.png"
                alt="attendance"
                className="w-[150px]"
              />
              <span className="text-8xl mt-7 mr-[30px] font-extrabold font-['Poppins'] text-[var(--text-brand)]">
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
            <RefreshButton
              loading={isRefreshing("attendance")}
              onRefresh={() => refreshCard("attendance")}
              ariaLabel="Refresh Attendance"
            />
          </div>

          {/* Attendance Table */}
          <div className="ml-[30px] pb-[30px] mr-[30px]">
            <table className="w-full text-center">
              <thead>
                <tr className="bg-[var(--bg-table-header)] text-base font-semibold font-['Poppins'] text-[var(--text-table-header)]">
                  <th className="p-2">Date</th>
                  <th className="p-3">Present</th>
                  <th className="p-3">Absent</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((entry, idx) => (
                  <tr key={idx}>
                    <td className="border border-[var(--border-table)] text-[var(--text-primary)] text-2xl font-semibold font-['Poppins']">
                      {entry.date}
                    </td>

                    <td className="p-2 border border-[var(--border-table)]">
                      <div className="flex justify-center">
                        <button
                          onClick={() => handleStatusChange(idx, "present")}
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] transition ${
                            entry.status === "present"
                              ? "bg-[var(--bg-present)] text-[var(--text-present)]"
                              : "bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]"
                          }`}
                        >
                          <FaRegCheckCircle className="w-4 h-4" /> Present
                        </button>
                      </div>
                    </td>

                    <td className="p-2 border border-[var(--border-table)]">
                      <div className="flex justify-center">
                        <button
                          onClick={() => handleStatusChange(idx, "absent")}
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] transition ${
                            entry.status === "absent"
                              ? "bg-[var(--bg-absent)] text-[var(--text-absent)]"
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

      {/* ===== Mobile Layout ===== */}
      <main className="block sm:hidden flex-1 bg-[var(--bg-app)] text-[var(--text-primary)]  overflow-y-auto min-h-screen">
        {/* Header */}
        <div className="flex items-start justify-between mb-[10px] mt-[22px] px-3">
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

        <div className="border border-[var(--border-divider)] -mx-3 mb-[15px]"></div>

       <div className="px-3">
         <h1 className="text-[var(--text-brand)] text-left text-3xl font-semibold font-['Poppins']">
          ATTENDANCE
        </h1>

        <div className="flex flex-row justify-center items-center mb-5">
          <img
            src="Data_Analysis.png"
            alt="attendance"
            className="w-[120px] h-[120px]"
          />
          <h1 className="text-5xl font-extrabold font-['Poppins'] text-[var(--text-brand)]">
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
          <RefreshButton
            loading={isRefreshing("attendance")}
            onRefresh={() => refreshCard("attendance")}
            ariaLabel="Refresh Attendance"
          />
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-[var(--border-table)] text-center rounded-lg shadow-md">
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
                    <td className="border border-[var(--border-table)] text-[var(--text-primary)] text-lg font-semibold font-['Poppins']">
                      {day}
                    </td>
                    <td className="border border-[var(--border-table)] p-2">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleStatusChange(idx, "present")}
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] transition ${
                            entry.status === "present"
                              ? "bg-[var(--bg-present)] text-[var(--text-present)]"
                              : "bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]"
                          }`}
                        >
                          <FaRegCheckCircle className="w-4 h-4" /> Present
                        </button>
                        <button
                          onClick={() => handleStatusChange(idx, "absent")}
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] transition ${
                            entry.status === "absent"
                              ? "bg-[var(--bg-absent)] text-[var(--text-absent)]"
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
       </div>
      </main>
    </div>
  );
};

export default Attendance;
