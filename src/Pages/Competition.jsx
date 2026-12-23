import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "react-toastify";
import API from "../API/axiosConfig";
import Sidemenu from "./Sidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { useCardRefresh } from "../hooks/useCardRefresh";

const DAY_NAMES = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const formatDateDDMMYYYY = (dateObj) => {
  const dd = String(dateObj.getDate()).padStart(2, "0");
  const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
  const yyyy = dateObj.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
};

const formatDateYYYYMMDD = (dateObj) => {
  const dd = String(dateObj.getDate()).padStart(2, "0");
  const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
  const yyyy = dateObj.getFullYear();
  return `${yyyy}-${mm}-${dd}`;
};

const getWeekDays = (anchorDate) => {
  const startOfWeek = new Date(anchorDate);
  startOfWeek.setHours(0, 0, 0, 0);
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    return d;
  });
};

const Competition = () => {
  const [student, setStudent] = useState({
    id: "",
    name: "",
    phone: "",
    class: "",
    classname: "",
    class_id: "",
    rollNo: "",
    photo: "",
  });

  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [tasks, setTasks] = useState([]);
  const [goalPercentage, setGoalPercentage] = useState(0);
  const [togglingTaskId, setTogglingTaskId] = useState(null);

  const pageScopeRef = useRef(null);
  const goalCircleRef = useRef(null);
  const taskBtnRefs = useRef({});

  const selectedDateISO = useMemo(
    () => formatDateYYYYMMDD(selectedDate),
    [selectedDate]
  );

  const fetchStudentHeader = useCallback(async () => {
    try {
      const res = await API.get("/api/student/homework", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (res.data?.student) {
        setStudent(res.data.student);
      }
    } catch (err) {
      console.log("Error fetching student header info", err);
    }
  }, []);

  const fetchDailyPerformance = useCallback(async (dateStr) => {
    try {
      const res = await API.get("/api/student/daily-performance", {
        params: { date: dateStr },
      });
      if (res.data?.success) {
        setTasks(Array.isArray(res.data.tasks) ? res.data.tasks : []);
        setGoalPercentage(
          typeof res.data.percentage === "number" ? res.data.percentage : 0
        );
      } else {
        setTasks([]);
        setGoalPercentage(0);
      }
    } catch (err) {
      console.error("DAILY PERFORMANCE ERROR:", err.response?.data || err.message);
      toast.error(
        err.response?.data?.message || "Unable to fetch daily performance"
      );
      setTasks([]);
      setGoalPercentage(0);
    }
  }, []);

  const refreshGoalAndTasks = useCallback(async () => {
    await Promise.all([
      fetchStudentHeader(),
      fetchDailyPerformance(selectedDateISO),
    ]);
  }, [fetchStudentHeader, fetchDailyPerformance, selectedDateISO]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    dailyGoal: refreshGoalAndTasks,
  });

  useEffect(() => {
    fetchStudentHeader();
  }, [fetchStudentHeader]);

  useEffect(() => {
    fetchDailyPerformance(selectedDateISO);
  }, [fetchDailyPerformance, selectedDateISO]);

  // Smooth GSAP entrance animation for cards & task items
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-student-daily", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, pageScopeRef);

    return () => ctx.revert();
  }, []);

  const weekDays = useMemo(() => getWeekDays(selectedDate), [selectedDate]);

  // Smooth GSAP ring progress update
  useEffect(() => {
    const circle = goalCircleRef.current;
    if (!circle) return;
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const targetOffset = circumference - (goalPercentage / 100) * circumference;

    gsap.to(circle, {
      strokeDashoffset: targetOffset,
      duration: 0.65,
      ease: "power2.out",
    });
  }, [goalPercentage]);

  const handleShiftWeek = (days) => {
    setSelectedDate((prev) => {
      const next = new Date(prev);
      next.setDate(next.getDate() + days);
      return next;
    });
  };

  const handleToggleTask = async (taskId) => {
    if (togglingTaskId === taskId) return;
    const current = tasks.find((t) => t.id === taskId);

    setTogglingTaskId(taskId);
    try {
      const res = await API.post(
        `/api/student/daily-performance/${taskId}/complete`,
        { date: selectedDateISO }
      );

      if (res.data?.success) {
        const nextCompleted = Boolean(res.data.is_completed);

        setTasks((prev) =>
          prev.map((t) =>
            t.id === taskId ? { ...t, is_completed: nextCompleted } : t
          )
        );

        if (typeof res.data.percentage === "number") {
          setGoalPercentage(res.data.percentage);
        }

        const btnEl = taskBtnRefs.current[taskId];
        if (btnEl) {
          const iconEl = btnEl.querySelector(".gsap-task-check-icon");
          const tl = gsap.timeline();
          if (nextCompleted) {
            tl.fromTo(
              btnEl,
              { scale: 0.85 },
              { scale: 1.15, duration: 0.18, ease: "power2.out" }
            ).to(btnEl, { scale: 1, duration: 0.25, ease: "back.out(2.2)" });

            if (iconEl) {
              gsap.fromTo(
                iconEl,
                { rotate: -25, scale: 0.7 },
                { rotate: 0, scale: 1, duration: 0.35, ease: "back.out(2.4)" }
              );
            }
          } else {
            tl.fromTo(
              btnEl,
              { scale: 0.92 },
              { scale: 1, duration: 0.22, ease: "power2.out" }
            );
          }
        }

        if (nextCompleted && current) {
          toast.success(`${current.header} completed!`);
        } else {
          toast.info(res.data.message || "Task status updated");
        }
      } else {
        toast.error(res.data?.message || "Unable to update task");
      }
    } catch (err) {
      console.error("TOGGLE TASK ERROR:", err.response?.data || err.message);
      toast.error(err.response?.data?.message || "Unable to update task");
    } finally {
      setTogglingTaskId(null);
    }
  };

  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex h-screen bg-[var(--bg-app-alt)] text-[var(--text-primary)] font-['Poppins',sans-serif] overflow-hidden">
      {/* Sidebar */}
      <Sidemenu />

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto w-full bg-[var(--bg-app)]">
        {/* ===== Desktop Header (existing Student header logic & style) ===== */}
        <div className="hidden sm:flex flex-row justify-between items-center pr-8">
          <div className="flex flex-row gap-[30px]">
            <img
              src={student.photo || "/men.png"}
              alt="Student"
              className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
            />
            <div className="flex mt-[30px] gap-[30px]">
              <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                Name: {student.name}
              </p>
              <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                Class: {student.classname || student.class || student.class_id}
              </p>
              <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                Roll No: {student.rollNo}
              </p>
              <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                Ph No: {student.phone}
              </p>
            </div>
          </div>
          <ThemeToggle className="mt-3" />
        </div>

        {/* ===== Mobile Header ===== */}
        <div className="sm:hidden flex items-start justify-between mb-[10px] mt-[22px] px-3">
          <div className="flex items-start flex-1 min-w-0">
            <img
              src={student.photo || "/men.png"}
              alt="Student"
              className="w-[64px] h-[84px] rounded-full object-cover"
            />
            <div className="ml-[20px] space-y-1 flex-1 min-w-0">
              <div className="flex items-start w-full">
                <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">
                  Name :
                </span>
                <span className="flex-1 min-w-0 font-semibold text-xs font-[Poppins] text-[var(--text-primary)] truncate">
                  {student.name}
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">
                  Class :
                </span>
                <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">
                  {student.classname || student.class || student.class_id}
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-[52px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">
                  Roll No :
                </span>
                <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">
                  {student.rollNo}
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">
                  Ph No :
                </span>
                <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">
                  {student.phone}
                </span>
              </div>
            </div>
          </div>
          <ThemeToggle className="ml-2" />
        </div>

        <div className="border-b sm:mt-[5.7px] mb-[24px] border-[var(--border-divider)]" />

        {/* Page Body */}
        <div ref={pageScopeRef} className="px-4 sm:px-8 pb-10 max-w-[1380px] mx-auto">
          <h1 className="text-[26px] sm:text-[34px] font-bold uppercase tracking-wide text-[var(--text-primary)] mb-4">
            DAILY PERFORMANCE
          </h1>

          {/* Top-left Week Calendar Block */}
          <div className="lg:w-[58%] mb-6">
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--text-primary)] mb-2 px-1">
              <span>Today&apos;s Task</span>
              <span>{formatDateDDMMYYYY(selectedDate)}</span>
            </div>

            <div className="gsap-student-daily bg-[var(--bg-card)] border border-[var(--border-card-strong)] rounded-xl px-2 sm:px-4 py-2.5 flex items-center justify-between gap-1 shadow-[var(--shadow-card)]">
              <button
                type="button"
                onClick={() => handleShiftWeek(-7)}
                aria-label="Previous week"
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-table-row-hover)] transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="grid grid-cols-7 flex-1 gap-1 sm:gap-2">
                {weekDays.map((dayObj) => {
                  const isSelected =
                    dayObj.toDateString() === selectedDate.toDateString();
                  return (
                    <button
                      key={dayObj.toISOString()}
                      type="button"
                      onClick={() => setSelectedDate(dayObj)}
                      className={`flex flex-col items-center justify-center py-1.5 px-1 sm:px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[var(--bg-brand-strong)] text-white shadow-xs"
                          : "text-[var(--text-primary)] hover:bg-[var(--bg-table-row-hover)]"
                      }`}
                    >
                      <span className="text-[10px] sm:text-[11px] tracking-wide">
                        {DAY_NAMES[dayObj.getDay()]}
                      </span>
                      <span className="text-xs sm:text-sm mt-0.5">
                        {dayObj.getDate()}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleShiftWeek(7)}
                aria-label="Next week"
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-table-row-hover)] transition-colors cursor-pointer shrink-0"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* 2-Column Tasks & Goal Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Task List */}
            <div className="lg:col-span-7 space-y-3">
              {tasks.length > 0 ? (
                tasks.map((task, idx) => (
                  <div
                    key={task.id}
                    className="gsap-student-daily flex items-center gap-3"
                  >
                    <span className="font-bold text-base sm:text-lg text-[var(--text-primary)] w-7 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="flex-1 flex items-center justify-between gap-4 bg-[var(--bg-card)] border border-[var(--border-card-subtle)] border-l-4 border-l-[var(--border-brand)] rounded-lg px-4 py-3 shadow-[var(--shadow-card)]">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[var(--text-primary)] truncate">
                          {task.header}
                        </p>
                        <p className="text-xs text-[var(--text-subtle)] truncate">
                          {task.description}
                        </p>
                      </div>

                      {/* Single Task Completion Button: Grey by default -> Animates & turns Blue when completed */}
                      <button
                        ref={(el) => {
                          taskBtnRefs.current[task.id] = el;
                        }}
                        type="button"
                        onClick={() => handleToggleTask(task.id)}
                        disabled={togglingTaskId === task.id}
                        aria-pressed={Boolean(task.is_completed)}
                        aria-label={
                          task.is_completed
                            ? `${task.header} completed`
                            : `Mark ${task.header} as completed`
                        }
                        className={`w-10 h-10 rounded-[10px] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed ${
                          task.is_completed
                            ? "bg-[var(--bg-btn-blue)] hover:bg-[var(--bg-btn-blue-hover)] text-white shadow-sm"
                            : "bg-[var(--bg-btn-disabled)] text-[var(--text-btn-disabled)] hover:opacity-90"
                        }`}
                      >
                        {togglingTaskId === task.id ? (
                          <ActionButtonLoader variant="attendance" compact />
                        ) : (
                          <CheckCircle2
                            size={20}
                            className="gsap-task-check-icon"
                          />
                        )}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-[var(--bg-card)] border border-[var(--border-card-subtle)] rounded-xl p-6 text-center text-sm text-[var(--text-faint)] shadow-[var(--shadow-card)]">
                  No tasks found for {formatDateDDMMYYYY(selectedDate)}.
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Goal + Productivity & Hustle Card */}
            <div className="lg:col-span-5">
              <div className="gsap-student-daily bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] p-5 sm:p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-7" aria-hidden="true" />
                  <h2 className="text-sm font-bold text-[var(--text-primary)] text-center">
                    Goal
                  </h2>
                  <RefreshButton
                    loading={isRefreshing("dailyGoal")}
                    onRefresh={() => refreshCard("dailyGoal")}
                    ariaLabel="Refresh Daily Goal"
                  />
                </div>

                {/* Circular Goal Ring */}
                <div className="flex flex-col items-center">
                  <div className="relative w-32 h-32 mb-3 flex items-center justify-center">
                    <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                      <circle
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="none"
                        stroke="var(--bg-card-sage-bar)"
                        strokeWidth="9"
                      />
                      <circle
                        ref={goalCircleRef}
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="none"
                        stroke="var(--bg-brand-strong)"
                        strokeWidth="9"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference}
                      />
                    </svg>
                    <span className="absolute text-2xl font-semibold text-[var(--text-primary)]">
                      {goalPercentage}%
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-[var(--text-subtle)]">
                    Till
                  </p>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    10:00 A.M
                  </p>
                </div>

                {/* Embedded Productivity & Hustle Card */}
                <div className="rounded-xl overflow-hidden bg-[var(--bg-brand-strong)] text-white p-5 flex items-center justify-between gap-3 min-h-[195px]">
                  <div className="self-start">
                    <h3 className="text-lg sm:text-xl font-bold leading-snug">
                      Productivity &amp;
                      <br />
                      Hustle
                    </h3>
                    <p className="text-xs text-[#FACC15] font-medium mt-1">
                      With Eduvilla
                    </p>
                  </div>

                  {/* Rocket & Study Productivity Illustration */}
                  <svg
                    viewBox="0 0 210 150"
                    className="w-44 sm:w-48 h-auto shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="95" cy="36" r="16" fill="#FDE047" />
                    <path
                      d="M126 18l14-4-4 14-7 6-9-9 6-7z"
                      fill="#FEF08A"
                    />
                    <path
                      d="M108 118c-4-32 4-62 20-84"
                      fill="none"
                      stroke="#FEF08A"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    <rect x="44" y="48" width="44" height="28" rx="4" fill="#FFFDF5" />
                    <rect x="50" y="54" width="26" height="5" rx="2" fill="#E5E7EB" />
                    <rect x="50" y="63" width="18" height="5" rx="2" fill="#FBBF24" />
                    <rect x="132" y="44" width="54" height="36" rx="5" fill="#FFFDF5" />
                    <rect x="139" y="51" width="14" height="14" rx="2" fill="#FDE047" />
                    <rect x="158" y="52" width="22" height="4" rx="2" fill="#E5E7EB" />
                    <rect x="158" y="60" width="18" height="4" rx="2" fill="#E5E7EB" />
                    <circle cx="108" cy="84" r="13" fill="#FBBF24" />
                    <path d="M90 132c2-18 10-28 18-28s16 10 18 28" fill="#F59E0B" />
                    <rect x="93" y="122" width="30" height="16" rx="3" fill="#1F2937" />
                    <rect x="166" y="96" width="6" height="18" rx="2" fill="#FDE047" />
                    <rect x="176" y="90" width="6" height="24" rx="2" fill="#FBBF24" />
                    <rect x="186" y="84" width="6" height="30" rx="2" fill="#FEF08A" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Competition;

