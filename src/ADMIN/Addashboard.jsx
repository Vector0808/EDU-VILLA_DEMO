import React, { useState, useEffect } from "react";
import ADSidemenu from "./ADSidemenu";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js/auto";
import { Chart, Pie } from "react-chartjs-2";
import {
  FaUserTie,
  FaUserPlus,
  FaArrowUp,
  FaArrowDown,
  FaEye,
  FaFileInvoice,
  FaMoneyBillWave,
} from "react-icons/fa";
import { FiUser } from "react-icons/fi";
import API from "../API/axiosConfig";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

const Addashboard = () => {
  const [selectedMonth, setSelectedMonth] = useState("Month");
  const [selectedType, setSelectedType] = useState("Students");

  // 🔥 Dynamic states
  const [teacherCount, setTeacherCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const [teacherData, setTeacherData] = useState(new Array(12).fill(0));
  const [studentData, setStudentData] = useState(new Array(12).fill(0));

  // 🔥 Fee Analytics States
  const [feeStatus, setFeeStatus] = useState("paid");
  const [feeMonth, setFeeMonth] = useState("");
  const [feeData, setFeeData] = useState([]);
  const [feeTotalAmount, setFeeTotalAmount] = useState(0);

  // 🔥 Approvals States
  const [approvalsData, setApprovalsData] = useState([]);
  const [selectedApproval, setSelectedApproval] = useState(null);

  const [allLabels, setAllLabels] = useState([
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ]);

  // 🔥 Attendance State
  const [attendanceDataState, setAttendanceDataState] = useState({
    students: {
      present: 0,
      absent: 0,
      weekly: new Array(7).fill({ day: "", val: 0, label: "" }),
    },
    teachers: {
      present: 0,
      absent: 0,
      weekly: new Array(7).fill({ day: "", val: 0, label: "" }),
    },
  });

  // 🔥 Tabs State
  const [activeTab, setActiveTab] = useState("Live Classes");
  const [tabData, setTabData] = useState([]);

  // 🔥 Attendance API CALL
  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await API.get("/api/admin/dashboard/attendance-overview");
        const data = res.data;
        if (data && data.students && data.teachers) {
          const formatWeekly = (weeklyVals, days) =>
            weeklyVals.map((val, idx) => ({
              day: days[idx],
              val: val,
              label: val > 0 ? `${val}%` : "",
            }));

          setAttendanceDataState({
            students: {
              present: data.students.present_percent,
              absent: data.students.absent_percent,
              weekly: formatWeekly(data.students.weekly, data.days),
            },
            teachers: {
              present: data.teachers.present_percent,
              absent: data.teachers.absent_percent,
              weekly: formatWeekly(data.teachers.weekly, data.days),
            },
          });
        }
      } catch (err) {
        console.log("Attendance API FAILED", err);
      }
    };
    fetchAttendance();
  }, []);

  // 🔥 Tabs API CALL
  useEffect(() => {
    const fetchTabData = async () => {
      let endpoint = "";
      if (activeTab === "Live Classes")
        endpoint = "/api/admin/dashboard/live-classes";
      else if (activeTab === "Notices")
        endpoint = "/api/admin/dashboard/notices";
      else if (activeTab === "Exam Links")
        endpoint = "/api/admin/dashboard/exam-links";
      else if (activeTab === "Competition")
        endpoint = "/api/admin/dashboard/competitions";

      if (!endpoint) return;

      try {
        const res = await API.get(endpoint);
        setTabData(res.data.data || []);
      } catch (err) {
        console.log(`${activeTab} API FAILED`, err);
        setTabData([]);
      }
    };
    fetchTabData();
  }, [activeTab]);

  // 🔥 Salary State
  const [salaryStats, setSalaryStats] = useState({ paid: 65, dues: 35 });
  const [unpaidTeachers, setUnpaidTeachers] = useState([]);

  // 🔥 Salary API CALL
  useEffect(() => {
    const fetchSalaryData = async () => {
      try {
        const res = await API.get("/api/admin/dashboard/salary-overview");
        const data = res.data;
        if (data) {
          setSalaryStats({
            paid: data.paid_percent ?? 65,
            dues: data.unpaid_percent ?? 35,
          });
          setUnpaidTeachers(data.unpaid_teachers || []);
        }
      } catch (err) {
        console.log("Salary API FAILED", err);
      }
    };
    fetchSalaryData();
  }, []);

  const handleMarkPaid = async (teacherId) => {
    // Optimistically update UI so it feels instant
    setUnpaidTeachers((prev) => prev.filter((t) => t.id !== teacherId));

    try {
      await API.post(`/api/admin/salary/mark-paid/${teacherId}`);
    } catch (err) {
      console.log("Mark as paid error", err);
    }
  };

  // 🔥 API CALL
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/api/admin/dashboard/total-enrolled");
        const data = res.data;
        console.log(data);

        setTeacherCount(data?.total_teachers || 0);
        setStudentCount(data?.total_students || 0);

        setTeacherData(data?.analytics?.teachers || new Array(12).fill(0));
        setStudentData(data?.analytics?.students || new Array(12).fill(0));
        if (data?.analytics?.months) {
          setAllLabels(data.analytics.months);
        }
        console.log(data);
      } catch (err) {
        console.log("API FAILED", err);

        // fallback
        setTeacherCount(0);
        setStudentCount(0);
        setTeacherData(new Array(12).fill(0));
        setStudentData(new Array(12).fill(0));
      }
    };

    fetchData();
  }, []);

  // 🔥 Fee Analytics API CALL
  useEffect(() => {
    const fetchFeeAnalytics = async () => {
      try {
        let url = `/api/admin/dashboard/analytics?status=${feeStatus}`;
        if (feeMonth && feeMonth !== "Month") {
          url += `&month=${feeMonth}`;
        }
        const res = await API.get(url);
        if (res.data.success) {
          setFeeData(res.data.table_data || []);
          setFeeTotalAmount(res.data.total_amount || 0);
        }
      } catch (err) {
        console.log("Fee Analytics API FAILED", err);
      }
    };
    fetchFeeAnalytics();
  }, [feeStatus, feeMonth]);

  // 🔥 Approvals API CALL
  useEffect(() => {
    const fetchApprovals = async () => {
      const dummyData = [
        { id: 1, student_name: "Alvina Firdos", file_url: "" },
        { id: 2, student_name: "Shagufta Sakahawat", file_url: "" },
        { id: 3, student_name: "Oniba Naaz", file_url: "" },
        { id: 4, student_name: "Sayma Naaz", file_url: "" },
        { id: 5, student_name: "Maryam G", file_url: "" },
      ];

      try {
        const res = await API.get("/api/admin/dashboard/approvals");
        if (
          res.data &&
          res.data.success &&
          res.data.data &&
          res.data.data.length > 0
        ) {
          setApprovalsData(res.data.data);
        } else {
          // Setting dummy data if API succeeds but data is empty
          setApprovalsData(dummyData);
        }
      } catch (err) {
        console.log("Approvals API FAILED", err);
        // Setting dummy data on API failure for testing
        setApprovalsData(dummyData);
      }
    };
    fetchApprovals();
  }, []);

  const handleApprovalAction = async (action) => {
    if (!selectedApproval) return;
    try {
      await API.post(`/api/admin/dashboard/approvals/${selectedApproval.id}`, {
        action,
      });
      setApprovalsData((prev) =>
        prev.filter((s) => s.id !== selectedApproval.id),
      );
      setSelectedApproval(null);
    } catch (err) {
      console.log("Approval Action FAILED", err);
    }
  };

  // 🔥 Dynamic dataset based on dropdown
  const allEnrolled = selectedType === "Students" ? studentData : teacherData;
  const allProjected = allEnrolled; // you can change later if backend provides projected

  const displayLabels = selectedMonth === "Month" ? allLabels : [selectedMonth];
  const monthIndex = allLabels.findIndex(
    (m) => m.toLowerCase() === selectedMonth.toLowerCase(),
  );

  const displayProjected =
    selectedMonth === "Month" ? allProjected : [allProjected[monthIndex]];
  const displayEnrolled =
    selectedMonth === "Month" ? allEnrolled : [allEnrolled[monthIndex]];

  const enrollmentData = {
    labels: displayLabels,
    datasets: [
      {
        type: "line",
        label: "Projected",
        data: displayProjected,
        borderColor: "#FBBF24",
        borderWidth: 1.5,
        pointRadius: 3,
        pointBorderColor: "#000000",
        tension: 0,
      },
      {
        type: "bar",
        label: "Enrolled",
        data: displayEnrolled,
        backgroundColor: "#586734",
        barThickness: 6,
        borderRadius: 2,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: {
        min: 0,
        max: 30,
        ticks: { stepSize: 5, font: { size: 8 }, color: "#9CA3AF" },
        grid: { color: "#f3f4f6" },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 8 }, color: "#9CA3AF" },
      },
    },
  };

  const salaryData = {
    labels: ["Paid", "Dues"],
    datasets: [
      {
        data: [salaryStats.paid, salaryStats.dues],
        backgroundColor: ["#FF0000", "#22C55E"],
        borderWidth: 0,
      },
    ],
  };

  const totalSalary = salaryStats.paid + salaryStats.dues;
  const paidPercent =
    totalSalary > 0 ? Math.round((salaryStats.paid / totalSalary) * 100) : 0;
  const duesPercent =
    totalSalary > 0 ? Math.round((salaryStats.dues / totalSalary) * 100) : 0;
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));

  return (
    <div className="flex h-screen bg-[#F0EADC] font-['Poppins']">
      <ADSidemenu />

      <div className="flex-1 flex flex-col min-w-0">
        {/* HEADER */}
        <div className="h-[50px] flex items-center justify-between ml-[30px] pt-[20px] pr-8    shrink-0">
          <h1 className="text-4xl font-[Poppins] font-semibold text-[#586734]">DASHBOARD</h1>

          <div className="flex items-center gap-3">
            <div className="flex items-center  space-x-[15px]">
              <div className="bg-green-900 text-white w-[40px] h-[40px] rounded-full flex items-center justify-center">
                👤
              </div>
              <div className="text-sm text-">
                <div className="font-semibold">{admininfo?.name}</div>
                <div className="text-xs">{admininfo?.email}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-b border-[#576238] mt-[16px] -mx-8 mb-[30px]  "></div>

        {/* MAIN GRID */}
        <div className="flex-1 flex flex-col p-6 overflow-y-auto gap-5">
          {/* ROW 1 */}
          <div className="flex gap-5">
            {/* TOTAL ENROLLED */}
            <div className="w-[58%] bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col h-[340px]">
              <div className="bg-[#F8F6FC] p-4 flex flex-col gap-3 rounded-t-xl">
                <h2 className="text-sm font-bold text-gray-600">
                  Total Enrolled
                </h2>

                <div className="flex gap-4">
                  {/* TEACHERS */}
                  <div className="flex-1 bg-white rounded-lg p-3 shadow-sm border border-gray-50 flex flex-col justify-between h-[90px]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-full bg-[#F4F6F0] text-[#586734] flex items-center justify-center shrink-0">
                        <FaUserTie size={12} />
                      </div>
                      <p className="text-[9px] font-bold text-gray-400 leading-tight tracking-wider">
                        TEACHERS
                        <br />
                        ENROLLED
                      </p>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl font-bold text-black leading-none">
                        {teacherCount}
                      </p>
                      <p className="text-[9px] text-gray-400">ENROLLED</p>
                    </div>
                  </div>

                  {/* STUDENTS */}
                  <div className="flex-1 bg-white rounded-lg p-3 shadow-sm border border-gray-50 flex flex-col justify-between h-[90px]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-full bg-[#F4F6F0] text-[#586734] flex items-center justify-center shrink-0">
                        <FaUserPlus size={12} />
                      </div>
                      <p className="text-[9px] font-bold text-gray-400 leading-tight tracking-wider">
                        STUDENTS
                        <br />
                        ENROLLED
                      </p>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl font-bold text-black leading-none">
                        {studentCount}
                      </p>
                      <p className="text-[9px] text-gray-400">ENROLLED</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* GRAPH */}
              <div className="flex-1 p-4 h-[150px] flex flex-col">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xs font-bold text-black">Analytics</h3>

                  <div className="flex items-center gap-3 text-[10px] font-medium text-gray-500">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#586734]"></span>{" "}
                      Enrolled
                    </span>

                    {/* 🔥 TYPE SELECT */}
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="border border-gray-200 rounded px-2 py-0.5 outline-none shadow-sm cursor-pointer"
                    >
                      <option>Students</option>
                      <option>Teachers</option>
                    </select>

                    {/* MONTH SELECT */}
                    <select
                      className="border border-gray-200 rounded px-2 py-0.5 outline-none shadow-sm cursor-pointer"
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(e.target.value)}
                    >
                      <option value="Month">Month</option>
                      {allLabels.map((month) => (
                        <option key={month} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex-1 relative min-h-0">
                  <Chart
                    key={selectedType + selectedMonth}
                    type="bar"
                    data={enrollmentData}
                    options={lineOptions}
                  />
                </div>

                <div className="text-center text-[9px] font-bold text-gray-400 mt-1">
                  Months
                </div>
              </div>
            </div>

            {/* ATTENDANCE */}
            <div className="w-[42%] bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col h-[340px]">
              <div className="bg-[#F8F6FC] px-5 py-3 rounded-t-xl border-b border-gray-50">
                <h2 className="text-sm font-bold text-gray-600">Attendance</h2>
              </div>
              <div className="p-4 flex flex-col gap-4 flex-1">
                {/* STUDENTS */}
                <div className="flex-1 border border-gray-100 rounded-lg p-3 px-5 flex items-center shadow-sm">
                  <div className="w-[40%] flex flex-col justify-center gap-3 border-r border-gray-100 pr-4">
                    <p className="text-[9px] text-gray-400 font-bold tracking-[0.2em]">
                      STUDENTS
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-gray-800">
                          PRESENT
                        </span>
                        <span className="text-sm font-bold text-[#22C55E] flex items-center gap-1">
                          {attendanceDataState.students.present}%{" "}
                          <FaArrowUp size={10} />
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-gray-800">
                          ABSENT
                        </span>
                        <span className="text-sm font-bold text-[#EF4444] flex items-center gap-1">
                          {attendanceDataState.students.absent}%{" "}
                          <FaArrowDown size={10} />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="w-[60%] pl-5 flex h-full justify-between items-end pb-2">
                    <div className="flex flex-col justify-between h-[60px] text-[8px] font-bold text-gray-400 mb-[14px]">
                      <span className="leading-none text-right w-5">100%</span>
                      <span className="leading-none text-right w-5">60%</span>
                    </div>
                    <div className="flex items-end gap-2.5 flex-1 justify-end">
                      {(attendanceDataState.students.weekly || []).map(
                        (b, idx) => (
                          <div
                            key={"student-" + idx}
                            className="flex flex-col items-center gap-1"
                          >
                            <div className="text-[6px] font-bold text-gray-500 h-[8px]">
                              {b.label}
                            </div>
                            <div className="w-[8px] h-[60px] bg-[#F4F4F5] rounded-sm relative flex items-end">
                              <div
                                className="w-full bg-[#7C3AED] rounded-sm"
                                style={{ height: `${b.val}%` }}
                              ></div>
                            </div>
                            <span
                              className={`text-[7px] font-bold mt-1 ${b.val > 0 ? "text-gray-800" : "text-gray-400"}`}
                            >
                              {b.day}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
                {/* TEACHERS */}
                <div className="flex-1 border border-gray-100 rounded-lg p-3 px-5 flex items-center shadow-sm">
                  <div className="w-[40%] flex flex-col justify-center gap-3 border-r border-gray-100 pr-4">
                    <p className="text-[9px] text-gray-400 font-bold tracking-[0.2em]">
                      TEACHERS
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-gray-800">
                          PRESENT
                        </span>
                        <span className="text-sm font-bold text-[#22C55E] flex items-center gap-1">
                          {attendanceDataState.teachers.present}%{" "}
                          <FaArrowUp size={10} />
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-gray-800">
                          ABSENT
                        </span>
                        <span className="text-sm font-bold text-[#EF4444] flex items-center gap-1">
                          {attendanceDataState.teachers.absent}%{" "}
                          <FaArrowDown size={10} />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="w-[60%] pl-5 flex h-full justify-between items-end pb-2">
                    <div className="flex flex-col justify-between h-[60px] text-[8px] font-bold text-gray-400 mb-[14px]">
                      <span className="leading-none text-right w-5">100%</span>
                      <span className="leading-none text-right w-5">60%</span>
                    </div>
                    <div className="flex items-end gap-2.5 flex-1 justify-end">
                      {(attendanceDataState.teachers.weekly || []).map(
                        (b, idx) => (
                          <div
                            key={"teacher-" + idx}
                            className="flex flex-col items-center gap-1"
                          >
                            <div className="text-[6px] font-bold text-gray-500 h-[8px]">
                              {b.label}
                            </div>
                            <div className="w-[8px] h-[60px] bg-[#F4F4F5] rounded-sm relative flex items-end">
                              <div
                                className="w-full bg-[#7C3AED] rounded-sm"
                                style={{ height: `${b.val}%` }}
                              ></div>
                            </div>
                            <span
                              className={`text-[7px] font-bold mt-1 ${b.val > 0 ? "text-gray-800" : "text-gray-400"}`}
                            >
                              {b.day}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 2 */}
          <div className="flex gap-5">
            {/* LIVE CLASSES */}
            <div className="w-[58%] bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col h-[300px] overflow-hidden">
              <div className="flex bg-[#F8F6FC] rounded-t-xl text-[12px] font-bold text-gray-500 overflow-x-auto no-scrollbar shrink-0">
                {["Live Classes", "Notices", "Exam Links", "Competition"].map(
                  (tab, idx, arr) => (
                    <div
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-6 py-3.5 cursor-pointer text-center w-1/4 transition-colors ${activeTab === tab ? "bg-[#C4B5FD] text-gray-800" : "hover:bg-gray-100"} ${idx !== arr.length - 1 ? "border-r-[2px] border-gray-300" : ""}`}
                    >
                      {tab}
                    </div>
                  ),
                )}
              </div>
              <div className="flex flex-col flex-1 overflow-y-auto p-4 py-2">
                {tabData.length > 0 ? (
                  tabData.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center py-2.5 border-b border-gray-100 px-2 last:border-0 hover:bg-gray-50 rounded"
                    >
                      <span className="font-bold text-sm text-black w-24 shrink-0 truncate">
                        {item.title || `${activeTab.split(" ")[0]} ${idx + 1}`}
                      </span>
                      <a
                        href={item.link || "#"}
                        className="flex-1 text-center text-blue-500 text-[11px] font-medium hover:underline px-4 truncate"
                      >
                        {item.message || "View Details"}
                      </a>
                      <button className="bg-[#586734] text-white px-5 py-1.5 rounded-md text-xs font-bold shadow-sm hover:opacity-90 shrink-0 w-24">
                        {activeTab === "Live Classes" ? "Join Now" : "View"}
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-xs text-gray-400 mt-10">
                    No data available.
                  </div>
                )}
              </div>
            </div>

            {/* SALARY OVERVIEW & UNPAID */}
            <div className="w-[42%] bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col h-[300px] overflow-hidden">
              <div className="flex bg-[#F8F6FC] rounded-t-xl border-b border-gray-50 shrink-0">
                <div className="w-1/2 px-5 py-3.5 text-sm font-bold text-gray-600 border-r border-[#EAE2FA]">
                  Salary Overview
                </div>
                <div className="w-1/2 px-5 py-3.5 text-sm font-bold text-gray-600">
                  Unpaid Teachers
                </div>
              </div>
              <div className="flex flex-1 p-5 overflow-hidden">
                <div className="w-[45%] flex flex-col justify-between items-center border-r border-gray-100 pr-5 shrink-0">
                  <h3 className="text-[11px] font-bold w-full text-left text-black">
                    Paid & Dues Chart
                  </h3>
                  <div className="w-[110px] h-[110px] my-auto relative flex justify-center items-center">
                    <Pie
                      data={salaryData}
                      options={{
                        plugins: { legend: { display: false } },
                        maintainAspectRatio: false,
                        cutout: "0%",
                      }}
                    />
                  </div>
                  <div className="flex justify-between w-full text-[9px] font-bold px-1 mt-2">
                    <span className="flex items-center gap-1.5 text-gray-800">
                      <span className="w-2 h-2 rounded-full bg-[#FF0000]"></span>{" "}
                      PAID{" "}
                      <span className="text-gray-400 font-normal">
                        {paidPercent}%
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-800">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>{" "}
                      DUES{" "}
                      <span className="text-gray-400 font-normal">
                        {duesPercent}%
                      </span>
                    </span>
                  </div>
                </div>
                <div className="w-[55%] pl-5 flex flex-col gap-2 overflow-y-auto no-scrollbar">
                  {unpaidTeachers.length > 0 ? (
                    unpaidTeachers.map((t) => (
                      <div
                        key={t.id || t.name}
                        className="flex justify-between items-center bg-[#FDFDFD] rounded-md px-3 py-1.5 border border-gray-100 hover:bg-gray-50 shrink-0"
                      >
                        <span className="text-[10px] font-bold text-gray-700 truncate pr-2">
                          {t.name}
                        </span>
                        <div className="flex gap-1.5">
                          <button className="bg-[#FEE2E2] text-[#EF4444] p-1.5 rounded-md hover:bg-red-200">
                            <FaFileInvoice size={10} />
                          </button>
                          <button
                            onClick={() => handleMarkPaid(t.id)}
                            className="bg-[#DCFCE7] text-[#22C55E] p-1.5 rounded-md hover:bg-green-200 transition-colors"
                          >
                            <FaMoneyBillWave size={10} />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-xs text-gray-400 mt-5">
                      No unpaid teachers.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3 */}
          <div className="flex gap-5">
            {/* FEE ANALYTICS */}
            <div className="w-[66%] bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col overflow-hidden h-[300px]">
              <div className="bg-[#F8F6FC] px-5 py-3 flex justify-between items-center border-b border-gray-50 shrink-0">
                <div className="flex items-center gap-4">
                  <h2 className="text-sm font-bold text-gray-600">
                    Fee Analytics
                  </h2>
                  <div className="flex items-center gap-2">
                    <select
                      value={feeStatus}
                      onChange={(e) => setFeeStatus(e.target.value)}
                      className="border border-gray-200 rounded bg-white text-gray-500 text-[10px] px-2 py-1 outline-none shadow-sm cursor-pointer"
                    >
                      <option value="paid">Paid</option>
                      <option value="unpaid">Unpaid</option>
                    </select>
                    <select
                      value={feeMonth}
                      onChange={(e) => setFeeMonth(e.target.value)}
                      className="border border-gray-200 rounded bg-white text-gray-500 text-[10px] px-2 py-1 outline-none shadow-sm cursor-pointer"
                    >
                      <option value="">Month</option>
                      {allLabels.map((m) => (
                        <option key={"fee-" + m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <span className="text-[#586734] font-bold text-[15px] tracking-wide">
                  ₹{feeTotalAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="bg-[#F3F4F6] flex items-center text-[9px] font-bold text-gray-600 uppercase tracking-wider px-5 py-2.5 shrink-0">
                  <div className="w-[28%] pl-2">Student Name</div>
                  <div className="w-[20%]">Class</div>
                  <div className="w-[20%]">Time</div>
                  <div className="w-[17%]">Amount</div>
                  <div className="w-[15%] text-center">Status</div>
                </div>
                <div className="flex-1 overflow-y-auto no-scrollbar pb-2">
                  {feeData.length > 0 ? (
                    feeData.map((r, i) => (
                      <div
                        key={`fee-${i}`}
                        className="flex items-center px-5 py-3.5 border-b border-gray-50 text-[11px] hover:bg-gray-50"
                      >
                        <div className="w-[28%] font-semibold text-black pl-2 truncate pr-2">
                          {r.student_name}
                        </div>
                        <div className="w-[20%] text-gray-600 truncate pr-2">
                          {r.class}
                        </div>
                        <div className="w-[20%] text-gray-600">{r.time}</div>
                        <div className="w-[17%] text-gray-800 font-medium">
                          ₹{parseInt(r.amount).toLocaleString()}
                        </div>
                        <div className="w-[15%] flex justify-center">
                          <span
                            className={`px-3.5 py-1 rounded-full font-bold shadow-sm text-[9px] ${
                              r.status.toLowerCase() === "paid"
                                ? "bg-[#DCFCE7] text-[#22C55E]"
                                : "bg-[#FEE2E2] text-[#EF4444]"
                            }`}
                          >
                            {r.status}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-xs text-gray-400 mt-10">
                      No fee records found.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* APPROVALS */}
            <div className="w-[34%] bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col overflow-hidden h-[300px]">
              <div className="bg-[#F8F6FC] px-5 border-b border-gray-50 h-[48px] flex items-center shrink-0">
                <h2 className="text-sm font-bold text-gray-600">Approvals</h2>
              </div>
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="bg-[#F3F4F6] flex items-center text-[9px] font-bold text-gray-600 uppercase tracking-wider px-5 py-2.5 shrink-0">
                  <div className="flex-1 pl-2">Student Name</div>
                  <div className="w-20 text-center">Status</div>
                </div>
                <div className="flex-1 overflow-y-auto no-scrollbar pb-2">
                  {approvalsData.length > 0 ? (
                    approvalsData.map((r, i) => (
                      <div
                        key={r.id || i}
                        className="flex items-center px-5 py-3.5 border-b border-gray-50 text-[11px] hover:bg-gray-50"
                      >
                        <div className="flex-1 font-semibold text-black pl-2 truncate pr-2">
                          {r.student_name}
                        </div>
                        <div className="w-20 flex justify-center">
                          <button
                            onClick={() => setSelectedApproval(r)}
                            className="border border-gray-200 bg-white text-gray-600 rounded px-2.5 py-1 flex items-center gap-1.5 text-[9px] shadow-sm hover:bg-gray-50 font-bold transition-colors"
                          >
                            <FaEye size={10} className="text-gray-400" /> View
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-xs text-gray-400 mt-10">
                      No approvals pending.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* APPROVAL OVERLAY */}
      {selectedApproval && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-[90%] max-w-[450px] overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-[#F8F6FC]">
              <h3 className="font-bold text-gray-700">Approval Details</h3>
              <button
                onClick={() => setSelectedApproval(null)}
                className="text-gray-400 hover:text-gray-600 font-bold text-xl leading-none"
              >
                &times;
              </button>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Student Name:</span>
                <span className="font-bold text-black">
                  {selectedApproval.student_name}
                </span>
              </div>

              <div className="w-full h-[250px] bg-gray-100 rounded-lg flex flex-col items-center justify-center border border-dashed border-gray-300 relative overflow-hidden">
                {/* Fallback layout if specific file URL isn't defined explicitly */}
                {selectedApproval.file_url ? (
                  <img
                    src={selectedApproval.file_url}
                    alt="Payment Proof"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <>
                    <FaFileInvoice className="text-gray-300 text-5xl mb-2" />
                    <span className="text-xs text-gray-400 font-medium">
                      Payment Screenshot
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="px-5 py-4 bg-gray-50 border-t border-gray-100 flex gap-4">
              <button
                onClick={() => handleApprovalAction("decline")}
                className="flex-1 bg-white border border-red-500 text-red-500 font-bold py-2 rounded shadow-sm hover:bg-red-50 transition-colors"
              >
                DECLINE
              </button>
              <button
                onClick={() => handleApprovalAction("accept")}
                className="flex-1 bg-[#22C55E] text-white font-bold py-2 rounded shadow-sm hover:bg-[#1DA851] transition-colors"
              >
                ACCEPT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Addashboard;
