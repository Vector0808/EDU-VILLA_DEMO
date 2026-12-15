import React, { useCallback, useState, useEffect } from "react";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { useCardRefresh } from "../hooks/useCardRefresh";
import { useTheme } from "../Context/ThemeContext";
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
import { toast } from "react-toastify";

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
  const { theme } = useTheme();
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
  const [markingPaidId, setMarkingPaidId] = useState(null);
  const [approvalLoadingAction, setApprovalLoadingAction] = useState(null);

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
  const fetchAttendance = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  // 🔥 Tabs API CALL
  const fetchTabData = useCallback(async () => {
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
  }, [activeTab]);

  useEffect(() => {
    fetchTabData();
  }, [fetchTabData]);

  // 🔥 Salary State
  const [salaryStats, setSalaryStats] = useState({ paid: 65, dues: 35 });
  const [unpaidTeachers, setUnpaidTeachers] = useState([]);

  // 🔥 Salary API CALL
  const fetchSalaryData = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    fetchSalaryData();
  }, [fetchSalaryData]);

  const handleMarkPaid = async (teacherId) => {
    setMarkingPaidId(teacherId);
    // Optimistically update UI so it feels instant
    setUnpaidTeachers((prev) => prev.filter((t) => t.id !== teacherId));

    try {
      await API.post(`/api/admin/salary/mark-paid/${teacherId}`);
      toast.success("Teacher salary marked as paid!");
      fetchSalaryData();
    } catch (err) {
      console.log("Mark as paid error", err);
      toast.error(err.response?.data?.error || "Failed to mark salary as paid");
      fetchSalaryData();
    } finally {
      setMarkingPaidId(null);
    }
  };

  // 🔥 API CALL
  const fetchEnrolledData = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    fetchEnrolledData();
  }, [fetchEnrolledData]);

  // 🔥 Fee Analytics API CALL
  const fetchFeeAnalytics = useCallback(async () => {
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
  }, [feeStatus, feeMonth]);

  useEffect(() => {
    fetchFeeAnalytics();
  }, [fetchFeeAnalytics]);

  // 🔥 Approvals API CALL
  const fetchApprovals = useCallback(async () => {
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
        setApprovalsData([]);
      }
    } catch (err) {
      console.log("Approvals API FAILED", err);
      setApprovalsData([]);
    }
  }, []);

  useEffect(() => {
    fetchApprovals();
  }, [fetchApprovals]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    totalEnrolled: fetchEnrolledData,
    attendance: fetchAttendance,
    tabFeed: fetchTabData,
    salaryOverview: fetchSalaryData,
    feeAnalytics: fetchFeeAnalytics,
    approvals: fetchApprovals,
  });

  const handleApprovalAction = async (action) => {
    if (!selectedApproval || approvalLoadingAction) return;
    setApprovalLoadingAction(action);
    try {
      await API.post(`/api/admin/dashboard/approvals/${selectedApproval.id}`, {
        action,
      });
      setApprovalsData((prev) =>
        prev.filter((s) => s.id !== selectedApproval.id),
      );
      setSelectedApproval(null);
      toast.success(
        action === "accept" ? "Approval accepted!" : "Approval declined!"
      );
    } catch (err) {
      console.log("Approval Action FAILED", err);
      toast.error(err.response?.data?.error || "Failed to process approval");
    } finally {
      setApprovalLoadingAction(null);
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

  const getCssVar = (name, fallback) => {
    if (typeof window === "undefined") return fallback;
    const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return val || fallback;
  };

  const chartBarColor = getCssVar("--chart-bar", "#586734");
  const chartLineColor = getCssVar("--chart-line", "#FBBF24");
  const chartPointBorder = getCssVar("--chart-point-border", "#000000");
  const chartTickColor = getCssVar("--chart-tick", "#9CA3AF");
  const chartGridColor = getCssVar("--chart-grid", "#f3f4f6");

  const enrollmentData = {
    labels: displayLabels,
    datasets: [
      {
        type: "line",
        label: "Projected",
        data: displayProjected,
        borderColor: chartLineColor,
        borderWidth: 1.5,
        pointRadius: 3,
        pointBorderColor: chartPointBorder,
        tension: 0,
      },
      {
        type: "bar",
        label: "Enrolled",
        data: displayEnrolled,
        backgroundColor: chartBarColor,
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
        ticks: { stepSize: 5, font: { size: 8 }, color: chartTickColor },
        grid: { color: chartGridColor },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 8 }, color: chartTickColor },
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
    <div className="flex h-screen bg-[var(--bg-app)] text-[var(--text-primary)] font-['Poppins']">
      <ADSidemenu />

      <div className="flex-1 flex flex-col min-w-0">
        {/* HEADER */}
        <div className="h-[50px] flex items-center justify-between ml-[30px] pt-[20px] pr-8    shrink-0">
          <h1 className="text-4xl font-[Poppins] font-semibold text-[var(--text-brand-alt)]">DASHBOARD</h1>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="flex items-center  space-x-[15px]">
              <div className="bg-[var(--bg-brand)] text-white w-[40px] h-[40px] rounded-full flex items-center justify-center">
                👤
              </div>
              <div className="text-sm text-[var(--text-primary)]">
                <div className="font-semibold">{admininfo?.name}</div>
                <div className="text-xs text-[var(--text-muted)]">{admininfo?.email}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-b border-[var(--border-brand)] mt-[16px] -mx-8 mb-[30px]  "></div>

        {/* MAIN GRID */}
        <div className="flex-1 flex flex-col p-6 overflow-y-auto gap-5">
          {/* ROW 1 */}
          <div className="flex gap-5">
            {/* TOTAL ENROLLED */}
            <div className="w-[58%] bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] flex flex-col h-[340px]">
              <div className="bg-[var(--bg-card-muted)] p-4 flex flex-col gap-3 rounded-t-xl">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[var(--text-muted)]">
                    Total Enrolled
                  </h2>
                  <RefreshButton
                    loading={isRefreshing("totalEnrolled")}
                    onRefresh={() => refreshCard("totalEnrolled")}
                    ariaLabel="Refresh Total Enrolled and Analytics"
                  />
                </div>

                <div className="flex gap-4">
                  {/* TEACHERS */}
                  <div className="flex-1 bg-[var(--bg-card)] rounded-lg p-3 shadow-sm border border-[var(--border-card-subtle)] flex flex-col justify-between h-[90px]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-full bg-[var(--bg-brand-soft)] text-[var(--text-brand-alt)] flex items-center justify-center shrink-0">
                        <FaUserTie size={12} />
                      </div>
                      <p className="text-[9px] font-bold text-[var(--text-faint)] leading-tight tracking-wider">
                        TEACHERS
                        <br />
                        ENROLLED
                      </p>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl font-bold text-[var(--text-primary)] leading-none">
                        {teacherCount}
                      </p>
                      <p className="text-[9px] text-[var(--text-faint)]">ENROLLED</p>
                    </div>
                  </div>

                  {/* STUDENTS */}
                  <div className="flex-1 bg-[var(--bg-card)] rounded-lg p-3 shadow-sm border border-[var(--border-card-subtle)] flex flex-col justify-between h-[90px]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-full bg-[var(--bg-brand-soft)] text-[var(--text-brand-alt)] flex items-center justify-center shrink-0">
                        <FaUserPlus size={12} />
                      </div>
                      <p className="text-[9px] font-bold text-[var(--text-faint)] leading-tight tracking-wider">
                        STUDENTS
                        <br />
                        ENROLLED
                      </p>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl font-bold text-[var(--text-primary)] leading-none">
                        {studentCount}
                      </p>
                      <p className="text-[9px] text-[var(--text-faint)]">ENROLLED</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* GRAPH */}
              <div className="flex-1 p-4 h-[150px] flex flex-col">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xs font-bold text-[var(--text-primary)]">Analytics</h3>

                  <div className="flex items-center gap-3 text-[10px] font-medium text-[var(--text-subtle)]">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[var(--chart-bar)]"></span>{" "}
                      Enrolled
                    </span>

                    {/* 🔥 TYPE SELECT */}
                    <SelectDropdown
                      size="xs"
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                    >
                      <option>Students</option>
                      <option>Teachers</option>
                    </SelectDropdown>

                    {/* MONTH SELECT */}
                    <SelectDropdown
                      size="xs"
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(e.target.value)}
                    >
                      <option value="Month">Month</option>
                      {allLabels.map((month) => (
                        <option key={month} value={month}>
                          {month}
                        </option>
                      ))}
                    </SelectDropdown>
                  </div>
                </div>

                <div className="flex-1 relative min-h-0">
                  <Chart
                    key={selectedType + selectedMonth + theme}
                    type="bar"
                    data={enrollmentData}
                    options={lineOptions}
                  />
                </div>

                <div className="text-center text-[9px] font-bold text-[var(--text-faint)] mt-1">
                  Months
                </div>
              </div>
            </div>

            {/* ATTENDANCE */}
            <div className="w-[42%] bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] flex flex-col h-[340px]">
              <div className="bg-[var(--bg-card-muted)] px-5 py-3 rounded-t-xl border-b border-[var(--border-card-subtle)] flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-[var(--text-muted)]">Attendance</h2>
                <RefreshButton
                  loading={isRefreshing("attendance")}
                  onRefresh={() => refreshCard("attendance")}
                  ariaLabel="Refresh Attendance Overview"
                />
              </div>
              <div className="p-4 flex flex-col gap-4 flex-1">
                {/* STUDENTS */}
                <div className="flex-1 border border-[var(--border-card-subtle)] rounded-lg p-3 px-5 flex items-center shadow-sm">
                  <div className="w-[40%] flex flex-col justify-center gap-3 border-r border-[var(--border-card-subtle)] pr-4">
                    <p className="text-[9px] text-[var(--text-faint)] font-bold tracking-[0.2em]">
                      STUDENTS
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                          PRESENT
                        </span>
                        <span className="text-sm font-bold text-[#22C55E] flex items-center gap-1">
                          {attendanceDataState.students.present}%{" "}
                          <FaArrowUp size={10} />
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-[var(--text-secondary)]">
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
                    <div className="flex flex-col justify-between h-[60px] text-[8px] font-bold text-[var(--text-faint)] mb-[14px]">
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
                            <div className="text-[6px] font-bold text-[var(--text-subtle)] h-[8px]">
                              {b.label}
                            </div>
                            <div className="w-[8px] h-[60px] bg-[var(--bg-track)] rounded-sm relative flex items-end">
                              <div
                                className="w-full bg-[var(--bg-bar-fill)] rounded-sm"
                                style={{ height: `${b.val}%` }}
                              ></div>
                            </div>
                            <span
                              className={`text-[7px] font-bold mt-1 ${b.val > 0 ? "text-[var(--text-secondary)]" : "text-[var(--text-faint)]"}`}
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
                <div className="flex-1 border border-[var(--border-card-subtle)] rounded-lg p-3 px-5 flex items-center shadow-sm">
                  <div className="w-[40%] flex flex-col justify-center gap-3 border-r border-[var(--border-card-subtle)] pr-4">
                    <p className="text-[9px] text-[var(--text-faint)] font-bold tracking-[0.2em]">
                      TEACHERS
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                          PRESENT
                        </span>
                        <span className="text-sm font-bold text-[#22C55E] flex items-center gap-1">
                          {attendanceDataState.teachers.present}%{" "}
                          <FaArrowUp size={10} />
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-[var(--text-secondary)]">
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
                    <div className="flex flex-col justify-between h-[60px] text-[8px] font-bold text-[var(--text-faint)] mb-[14px]">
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
                            <div className="text-[6px] font-bold text-[var(--text-subtle)] h-[8px]">
                              {b.label}
                            </div>
                            <div className="w-[8px] h-[60px] bg-[var(--bg-track)] rounded-sm relative flex items-end">
                              <div
                                className="w-full bg-[var(--bg-bar-fill)] rounded-sm"
                                style={{ height: `${b.val}%` }}
                              ></div>
                            </div>
                            <span
                              className={`text-[7px] font-bold mt-1 ${b.val > 0 ? "text-[var(--text-secondary)]" : "text-[var(--text-faint)]"}`}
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
            <div className="w-[58%] bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] flex flex-col h-[300px] overflow-hidden">
              <div className="flex items-center justify-between gap-2 bg-[var(--bg-card-muted)] rounded-t-xl pr-3 shrink-0">
                <div className="flex flex-1 min-w-0 text-[12px] font-bold text-[var(--text-subtle)] overflow-x-auto no-scrollbar">
                  {["Live Classes", "Notices", "Exam Links", "Competition"].map(
                    (tab, idx, arr) => (
                      <div
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-3.5 cursor-pointer text-center w-1/4 transition-colors ${activeTab === tab ? "bg-[var(--bg-tab-violet)] text-[var(--text-secondary)]" : "hover:bg-[var(--bg-table-row-hover)]"} ${idx !== arr.length - 1 ? "border-r-[2px] border-[var(--border-input)]" : ""}`}
                      >
                        {tab}
                      </div>
                    ),
                  )}
                </div>
                <RefreshButton
                  loading={isRefreshing("tabFeed")}
                  onRefresh={() => refreshCard("tabFeed")}
                  ariaLabel={`Refresh ${activeTab}`}
                />
              </div>
              <div className="flex flex-col flex-1 overflow-y-auto p-4 py-2">
                {tabData.length > 0 ? (
                  tabData.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center py-2.5 border-b border-[var(--border-card-subtle)] px-2 last:border-0 hover:bg-[var(--bg-table-row-hover)] rounded"
                    >
                      <span className="font-bold text-sm text-[var(--text-primary)] w-24 shrink-0 truncate">
                        {item.title || `${activeTab.split(" ")[0]} ${idx + 1}`}
                      </span>
                      <a
                        href={item.link ? (item.link.startsWith("http") ? item.link : `https://${item.link}`) : "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-0 text-center text-[var(--text-link)] text-[11px] font-medium hover:underline px-4 truncate"
                      >
                        {item.link || item.message || "View Details"}
                      </a>
                      <a 
                        href={item.link ? (item.link.startsWith("http") ? item.link : `https://${item.link}`) : "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[var(--bg-brand)] text-white rounded-[10px] px-5 py-1.5 h-[32px] text-[12px] font-semibold shadow-sm hover:bg-[var(--bg-brand-hover)] transition-colors w-[104px] inline-flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {activeTab === "Live Classes" ? "Join Now" : "View"}
                      </a>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-xs text-[var(--text-faint)] mt-10">
                    No data available.
                  </div>
                )}
              </div>
            </div>

            {/* SALARY OVERVIEW & UNPAID */}
            <div className="w-[42%] bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] flex flex-col h-[300px] overflow-hidden">
              <div className="flex items-center justify-between gap-2 bg-[var(--bg-card-muted)] rounded-t-xl border-b border-[var(--border-card-subtle)] shrink-0 pr-3">
                <div className="flex flex-1 min-w-0">
                  <div className="w-1/2 px-5 py-3.5 text-sm font-bold text-[var(--text-muted)] border-r border-[var(--border-lavender)]">
                    Salary Overview
                  </div>
                  <div className="w-1/2 px-5 py-3.5 text-sm font-bold text-[var(--text-muted)]">
                    Unpaid Teachers
                  </div>
                </div>
                <RefreshButton
                  loading={isRefreshing("salaryOverview")}
                  onRefresh={() => refreshCard("salaryOverview")}
                  ariaLabel="Refresh Salary Overview"
                />
              </div>
              <div className="flex flex-1 p-5 overflow-hidden">
                <div className="w-[45%] flex flex-col justify-between items-center border-r border-[var(--border-card-subtle)] pr-5 shrink-0">
                  <h3 className="text-[11px] font-bold w-full text-left text-[var(--text-primary)]">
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
                    <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                      <span className="w-2 h-2 rounded-full bg-[#FF0000]"></span>{" "}
                      PAID{" "}
                      <span className="text-[var(--text-faint)] font-normal">
                        {paidPercent}%
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>{" "}
                      DUES{" "}
                      <span className="text-[var(--text-faint)] font-normal">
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
                        className="flex justify-between items-center bg-[var(--bg-card-subtle)] rounded-md px-3 py-1.5 border border-[var(--border-card-subtle)] hover:bg-[var(--bg-table-row-hover)] shrink-0"
                      >
                        <span className="text-[10px] font-bold text-[var(--text-body)] truncate pr-2">
                          {t.name}
                        </span>
                        <div className="flex gap-1.5">
                          <button className="bg-[var(--bg-danger-soft)] text-[var(--text-danger)] p-1.5 rounded-md hover:opacity-80">
                            <FaFileInvoice size={10} />
                          </button>
                          <button
                            onClick={() => handleMarkPaid(t.id)}
                            disabled={markingPaidId === t.id}
                            className="bg-[var(--bg-success-soft)] text-[var(--text-success)] p-1.5 rounded-md hover:opacity-80 transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                          >
                            {markingPaidId === t.id ? (
                              <ActionButtonLoader variant="payment" compact />
                            ) : (
                              <FaMoneyBillWave size={10} />
                            )}
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-xs text-[var(--text-faint)] mt-5">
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
            <div className="w-[66%] bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] flex flex-col overflow-hidden h-[300px]">
              <div className="bg-[var(--bg-card-muted)] px-5 py-3 flex justify-between items-center border-b border-[var(--border-card-subtle)] shrink-0">
                <div className="flex items-center gap-4">
                  <h2 className="text-sm font-bold text-[var(--text-muted)]">
                    Fee Analytics
                  </h2>
                  <div className="flex items-center gap-2">
                    <SelectDropdown
                      size="xs"
                      value={feeStatus}
                      onChange={(e) => setFeeStatus(e.target.value)}
                    >
                      <option value="paid">Paid</option>
                      <option value="unpaid">Unpaid</option>
                    </SelectDropdown>
                    <SelectDropdown
                      size="xs"
                      value={feeMonth}
                      onChange={(e) => setFeeMonth(e.target.value)}
                    >
                      <option value="">Month</option>
                      {allLabels.map((m) => (
                        <option key={"fee-" + m} value={m}>
                          {m}
                        </option>
                      ))}
                    </SelectDropdown>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[var(--text-brand-alt)] font-bold text-[15px] tracking-wide">
                    ₹{feeTotalAmount.toLocaleString()}
                  </span>
                  <RefreshButton
                    loading={isRefreshing("feeAnalytics")}
                    onRefresh={() => refreshCard("feeAnalytics")}
                    ariaLabel="Refresh Fee Analytics"
                  />
                </div>
              </div>
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="bg-[var(--bg-table-header-soft)] flex items-center text-[9px] font-bold text-[var(--text-table-header-soft)] uppercase tracking-wider px-5 py-2.5 shrink-0">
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
                        className="flex items-center px-5 py-3.5 border-b border-[var(--border-card-subtle)] text-[11px] hover:bg-[var(--bg-table-row-hover)]"
                      >
                        <div className="w-[28%] font-semibold text-[var(--text-primary)] pl-2 truncate pr-2">
                          {r.student_name}
                        </div>
                        <div className="w-[20%] text-[var(--text-muted)] truncate pr-2">
                          {r.class}
                        </div>
                        <div className="w-[20%] text-[var(--text-muted)]">{r.time}</div>
                        <div className="w-[17%] text-[var(--text-secondary)] font-medium">
                          ₹{parseInt(r.amount).toLocaleString()}
                        </div>
                        <div className="w-[15%] flex justify-center">
                          <span
                            className={`px-3.5 py-1 rounded-full font-bold shadow-sm text-[9px] ${
                              r.status.toLowerCase() === "paid"
                                ? "bg-[var(--bg-success-soft)] text-[var(--text-success)]"
                                : "bg-[var(--bg-danger-soft)] text-[var(--text-danger)]"
                            }`}
                          >
                            {r.status}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-xs text-[var(--text-faint)] mt-10">
                      No fee records found.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* APPROVALS */}
            <div className="w-[34%] bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] flex flex-col overflow-hidden h-[300px]">
              <div className="bg-[var(--bg-card-muted)] px-5 border-b border-[var(--border-card-subtle)] h-[48px] flex items-center justify-between gap-2 shrink-0">
                <h2 className="text-sm font-bold text-[var(--text-muted)]">Approvals</h2>
                <RefreshButton
                  loading={isRefreshing("approvals")}
                  onRefresh={() => refreshCard("approvals")}
                  ariaLabel="Refresh Approvals"
                />
              </div>
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="bg-[var(--bg-table-header-soft)] flex items-center text-[9px] font-bold text-[var(--text-table-header-soft)] uppercase tracking-wider px-5 py-2.5 shrink-0">
                  <div className="flex-1 pl-2">Student Name</div>
                  <div className="w-20 text-center">Status</div>
                </div>
                <div className="flex-1 overflow-y-auto no-scrollbar pb-2">
                  {approvalsData.length > 0 ? (
                    approvalsData.map((r, i) => (
                      <div
                        key={r.id || i}
                        className="flex items-center px-5 py-3.5 border-b border-[var(--border-card-subtle)] text-[11px] hover:bg-[var(--bg-table-row-hover)]"
                      >
                        <div className="flex-1 font-semibold text-[var(--text-primary)] pl-2 truncate pr-2">
                          {r.student_name}
                        </div>
                        <div className="w-20 flex justify-center">
                          <button
                            onClick={() => setSelectedApproval(r)}
                            className="border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-muted)] rounded px-2.5 py-1 flex items-center gap-1.5 text-[9px] shadow-sm hover:bg-[var(--bg-table-row-hover)] font-bold transition-colors"
                          >
                            <FaEye size={10} className="text-[var(--text-faint)]" /> View
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-xs text-[var(--text-faint)] mt-10">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-modal-overlay)] backdrop-blur-sm">
          <div className="bg-[var(--bg-modal)] rounded-xl shadow-[var(--shadow-modal)] border border-[var(--border-modal)] w-[90%] max-w-[450px] overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-[var(--border-card-subtle)] flex justify-between items-center bg-[var(--bg-modal-header)]">
              <h3 className="font-bold text-[var(--text-body)]">Approval Details</h3>
              <button
                onClick={() => setSelectedApproval(null)}
                className="text-[var(--text-faint)] hover:text-[var(--text-muted)] font-bold text-xl leading-none"
              >
                &times;
              </button>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-[var(--text-subtle)]">Student Name:</span>
                <span className="font-bold text-[var(--text-primary)]">
                  {selectedApproval.student_name}
                </span>
              </div>

              <div className="w-full h-[250px] bg-[var(--bg-input-subtle)] rounded-lg flex flex-col items-center justify-center border border-dashed border-[var(--border-input)] relative overflow-hidden">
                {/* Fallback layout if specific file URL isn't defined explicitly */}
                {selectedApproval.file_url ? (
                  <img
                    src={selectedApproval.file_url}
                    alt="Payment Proof"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <>
                    <FaFileInvoice className="text-[var(--text-faint)] text-5xl mb-2" />
                    <span className="text-xs text-[var(--text-faint)] font-medium">
                      Payment Screenshot
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="px-5 py-4 bg-[var(--bg-modal-footer)] border-t border-[var(--border-card-subtle)] flex gap-4">
              <button
                onClick={() => handleApprovalAction("decline")}
                disabled={Boolean(approvalLoadingAction)}
                className="flex-1 bg-[var(--bg-card)] border border-red-500 text-red-500 font-bold py-2 rounded shadow-sm hover:bg-[var(--bg-danger-soft)] transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
              >
                {approvalLoadingAction === "decline" ? (
                  <ActionButtonLoader variant="save" label="Declining..." />
                ) : (
                  "DECLINE"
                )}
              </button>
              <button
                onClick={() => handleApprovalAction("accept")}
                disabled={Boolean(approvalLoadingAction)}
                className="flex-1 bg-[#22C55E] text-white font-bold py-2 rounded shadow-sm hover:bg-[#1DA851] transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
              >
                {approvalLoadingAction === "accept" ? (
                  <ActionButtonLoader variant="attendance" label="Accepting..." />
                ) : (
                  "ACCEPT"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Addashboard;
