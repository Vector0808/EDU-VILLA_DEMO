import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ClipboardList, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import API from "../API/axiosConfig";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { useCardRefresh } from "../hooks/useCardRefresh";

const CLASS_TABS = ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"];
const CLASS_OPTIONS = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);

const DEFAULT_TASKS_BY_CLASS = {
  "Class 1": [
    {
      id: 1,
      header: "Brush",
      description: "Brush your teeth atleast 5 minutes.",
    },
    {
      id: 2,
      header: "Tidy up",
      description: "Put your toys back in their places.",
    },
    {
      id: 3,
      header: "Wash hands",
      description: "Use soap and water before you eat.",
    },
    {
      id: 4,
      header: "Pack",
      description: "Pack your school bag for tomorrow.",
    },
  ],
  "Class 2": [
    {
      id: 201,
      header: "Read 15 mins",
      description: "Read your favorite storybook chapter aloud.",
    },
    {
      id: 202,
      header: "Organize desk",
      description: "Arrange notebooks and stationery neatly.",
    },
  ],
  "Class 3": [
    {
      id: 301,
      header: "Math practice",
      description: "Solve 5 multiplication exercises.",
    },
  ],
  "Class 4": [
    {
      id: 401,
      header: "Science journal",
      description: "Write 3 observations about plants around home.",
    },
  ],
  "Class 5": [
    {
      id: 501,
      header: "Vocabulary",
      description: "Learn 5 new English words and use them in sentences.",
    },
  ],
};

const FALLBACK_STUDENTS = [
  { id: 1, name: "Sakhawat", classLabel: "1 A", mark: 71, percentage: 25, remarkPercentage: 70 },
  { id: 2, name: "Alice Smith", classLabel: "1 A", mark: 84, percentage: 65, remarkPercentage: 84 },
  { id: 3, name: "Bob Johnson", classLabel: "1 A", mark: 78, percentage: 50, remarkPercentage: 78 },
];

const Competition = () => {
  const admininfo = JSON.parse(localStorage.getItem("adminInfo")) || {
    name: "ADMIN USER",
    email: "admin@example.com",
  };

  const [activeClassTab, setActiveClassTab] = useState("Class 1");
  const [tasksByClass, setTasksByClass] = useState(DEFAULT_TASKS_BY_CLASS);
  const [deletingTaskId, setDeletingTaskId] = useState(null);

  const [progressClass, setProgressClass] = useState("");
  const [progressStudents, setProgressStudents] = useState(FALLBACK_STUDENTS);
  const [progressStudentId, setProgressStudentId] = useState("");
  const [selectedProgress, setSelectedProgress] = useState({
    name: "Sakhawat",
    classLabel: "1 A",
    mark: 71,
    percentage: 25,
    remarkPercentage: 70,
  });

  const progressCircleRef = useRef(null);
  const pageScopeRef = useRef(null);

  const loadStudentsForClass = useCallback(async (clsName) => {
    if (!clsName) return FALLBACK_STUDENTS;
    try {
      const res = await API.get(
        `/api/admin/class/${encodeURIComponent(clsName)}/section/A/students`
      );
      const list = Array.isArray(res.data) ? res.data : res.data?.students;
      if (Array.isArray(list) && list.length > 0) {
        return list.map((s) => ({
          id: s.id,
          name: s.name || s.fullName || `Student ${s.id}`,
          classLabel: `${clsName.replace("Class ", "")} ${s.section || "A"}`,
          mark: s.mark ?? 75,
          percentage: s.progress ?? 50,
          remarkPercentage: s.percentage ?? 75,
        }));
      }
      return FALLBACK_STUDENTS;
    } catch {
      return FALLBACK_STUDENTS;
    }
  }, []);

  const refreshTasks = useCallback(async () => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    setTasksByClass((prev) => ({ ...prev }));
  }, []);

  const refreshProgress = useCallback(async () => {
    const list = await loadStudentsForClass(progressClass);
    setProgressStudents(list);
    if (progressStudentId) {
      const found = list.find((s) => String(s.id) === String(progressStudentId));
      if (found) setSelectedProgress(found);
    }
  }, [loadStudentsForClass, progressClass, progressStudentId]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    tasks: refreshTasks,
    progress: refreshProgress,
  });

  useEffect(() => {
    let active = true;
    loadStudentsForClass(progressClass).then((list) => {
      if (active) setProgressStudents(list);
    });
    return () => {
      active = false;
    };
  }, [progressClass, loadStudentsForClass]);

  // Smooth GSAP circular progress ring animation
  useEffect(() => {
    const circle = progressCircleRef.current;
    if (!circle) return;
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const pct = Math.max(0, Math.min(100, Number(selectedProgress.percentage) || 0));
    const targetOffset = circumference - (pct / 100) * circumference;

    gsap.to(circle, {
      strokeDashoffset: targetOffset,
      duration: 0.75,
      ease: "power2.out",
    });
  }, [selectedProgress.percentage]);

  // Smooth GSAP card entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-admin-task-card", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, pageScopeRef);
    return () => ctx.revert();
  }, []);

  const handleDeleteTask = async (taskId) => {
    setDeletingTaskId(taskId);
    try {
      await new Promise((resolve) => setTimeout(resolve, 200));
      setTasksByClass((prev) => ({
        ...prev,
        [activeClassTab]: (prev[activeClassTab] || []).filter((t) => t.id !== taskId),
      }));
      toast.success("Task deleted!");
    } finally {
      setDeletingTaskId(null);
    }
  };

  const handleProgressStudentChange = (studentId) => {
    setProgressStudentId(studentId);
    const found = progressStudents.find((s) => String(s.id) === String(studentId));
    if (found) {
      setSelectedProgress({
        ...found,
        classLabel: progressClass
          ? `${progressClass.replace("Class ", "")} A`
          : found.classLabel,
      });
    }
  };

  const activeTasks = tasksByClass[activeClassTab] || [];
  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex h-screen bg-[var(--bg-app)] text-[var(--text-primary)] font-['Poppins',sans-serif] overflow-hidden">
      <aside className="w-[270px] h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0 shrink-0">
        <ADSidemenu />
      </aside>

      <main className="flex-1 overflow-y-auto h-screen bg-[var(--bg-app)]">
        {/* Header (existing Admin header logic & style) */}
        <div className="h-[50px] flex items-center justify-between ml-[30px] pt-[20px] pr-8 shrink-0">
          <h1 className="text-4xl font-['Poppins'] font-semibold text-[var(--text-brand-alt)] uppercase">
            DAILY TASK PROGRESS
          </h1>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="flex items-center space-x-[15px]">
              <div className="bg-[var(--bg-brand)] text-white w-[40px] h-[40px] rounded-full flex items-center justify-center text-lg">
                👤
              </div>
              <div className="text-sm text-[var(--text-primary)]">
                <div className="font-semibold uppercase">{admininfo?.name}</div>
                <div className="text-xs text-[var(--text-muted)]">{admininfo?.email}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-b border-[var(--border-brand)] mt-[16px] mb-[26px]" />

        {/* Body */}
        <div ref={pageScopeRef} className="px-[30px] pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: DAILY TASK banner + Tabbed Review Tasks Card */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {/* Banner Pill */}
              <div className="gsap-admin-task-card bg-[var(--bg-card-sage-soft)] text-[var(--text-primary)] font-bold text-[18px] sm:text-[20px] rounded py-3 px-4 flex items-center justify-center gap-2.5 shadow-sm border border-[var(--border-input)] uppercase">
                <ClipboardList size={20} />
                <span>DAILY TASK</span>
              </div>

              {/* Tabbed Review Tasks Card (Teacher card style) */}
              <div className="gsap-admin-task-card rounded-xl border border-[var(--border-card-strong)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] flex flex-col overflow-hidden min-h-[420px]">
                {/* Tabs Row */}
                <div className="flex items-center justify-between gap-2 bg-[var(--bg-app-alt)] pt-3 px-4 border-b border-[var(--border-card-strong)]">
                  <div className="flex flex-1 min-w-0 overflow-x-auto no-scrollbar gap-1.5">
                    {CLASS_TABS.map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setActiveClassTab(cls)}
                        className={`px-5 py-2 font-bold text-[13px] border border-[var(--border-card-strong)] border-b-0 rounded-t-md whitespace-nowrap transition-colors cursor-pointer ${
                          activeClassTab === cls
                            ? "bg-[var(--bg-card)] text-[var(--text-primary)] translate-y-[1px] pb-[9px]"
                            : "bg-[var(--bg-card-sage-soft)] text-[var(--text-secondary)] hover:opacity-90"
                        }`}
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                  <RefreshButton
                    loading={isRefreshing("tasks")}
                    onRefresh={() => refreshCard("tasks")}
                    ariaLabel="Refresh Review Tasks"
                    className="mb-1.5"
                  />
                </div>

                {/* Review Tasks Body (matching Teacher card style) */}
                <div className="p-5 sm:p-6 flex-1 bg-[var(--bg-card)]">
                  <h2 className="text-sm font-medium text-[var(--text-subtle)] mb-4">
                    Review Tasks
                  </h2>

                  <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                    {activeTasks.length > 0 ? (
                      activeTasks.map((task, idx) => (
                        <div key={task.id} className="flex items-center gap-3">
                          <span className="font-bold text-base sm:text-lg text-[var(--text-primary)] w-7 shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="flex-1 flex items-center justify-between gap-3 bg-[var(--bg-card-olive-soft)] rounded-lg px-4 py-2.5 border-l-4 border-[var(--border-brand)]">
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[var(--text-primary)] truncate">
                                {task.header}
                              </p>
                              <p className="text-xs text-[var(--text-secondary)] truncate">
                                {task.description}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteTask(task.id)}
                              disabled={deletingTaskId === task.id}
                              aria-label={`Delete ${task.header}`}
                              className="p-1.5 rounded-md text-[var(--text-primary)] hover:bg-black/10 transition-colors shrink-0 disabled:opacity-60 cursor-pointer"
                            >
                              {deletingTaskId === task.id ? (
                                <ActionButtonLoader variant="delete" compact />
                              ) : (
                                <Trash2 size={18} />
                              )}
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-[var(--text-faint)] text-center py-8">
                        No daily tasks found for {activeClassTab}.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Progress + Productivity & Hustle */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Card 1: Progress */}
              <div className="gsap-admin-task-card bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] p-5 sm:p-6 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-7" aria-hidden="true" />
                  <h2 className="text-base font-bold text-[var(--text-primary)] text-center">
                    Progress
                  </h2>
                  <RefreshButton
                    loading={isRefreshing("progress")}
                    onRefresh={() => refreshCard("progress")}
                    ariaLabel="Refresh Student Progress"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <SelectDropdown
                    size="sm"
                    wrapperClassName="w-full"
                    value={progressClass}
                    onChange={(e) => {
                      setProgressClass(e.target.value);
                      setProgressStudentId("");
                    }}
                  >
                    <option value="">Select Class</option>
                    {CLASS_OPTIONS.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </SelectDropdown>

                  <SelectDropdown
                    size="sm"
                    wrapperClassName="w-full"
                    value={progressStudentId}
                    onChange={(e) => handleProgressStudentChange(e.target.value)}
                  >
                    <option value="">Select Student</option>
                    {progressStudents.map((stu) => (
                      <option key={stu.id} value={stu.id}>
                        {stu.name}
                      </option>
                    ))}
                  </SelectDropdown>
                </div>

                {/* Circular Progress Gauge */}
                <div className="relative w-32 h-32 mx-auto mb-6 flex items-center justify-center">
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
                      ref={progressCircleRef}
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
                    {selectedProgress.percentage}%
                  </span>
                </div>

                {/* Student Metrics */}
                <div className="space-y-1 text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  <p>Name: {selectedProgress.name}</p>
                  <p>Class: {selectedProgress.classLabel}</p>
                  <p>Mark: {selectedProgress.mark}</p>
                  <p>Percentage: {selectedProgress.remarkPercentage}%</p>
                </div>
              </div>

              {/* Card 2: Productivity & Hustle */}
              <div className="gsap-admin-task-card rounded-xl overflow-hidden bg-[var(--bg-brand-strong)] text-white p-5 sm:p-6 shadow-[var(--shadow-card)] flex items-center justify-between gap-4 min-h-[215px]">
                <div className="self-start">
                  <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                    Productivity &amp;
                    <br />
                    Hustle
                  </h3>
                  <p className="text-xs text-[#FACC15] font-medium mt-1">
                    With Eduvilla
                  </p>
                </div>

                {/* Clean Vector Productivity Illustration */}
                <svg
                  viewBox="0 0 220 150"
                  className="w-48 sm:w-52 h-auto shrink-0"
                  aria-hidden="true"
                >
                  <rect x="65" y="18" width="102" height="82" rx="8" fill="#FFFDF5" />
                  <rect x="65" y="18" width="102" height="16" rx="8" fill="#FDE68A" />
                  <circle cx="77" cy="26" r="2.5" fill="#576238" />
                  <circle cx="86" cy="26" r="2.5" fill="#576238" />
                  <circle cx="95" cy="26" r="2.5" fill="#576238" />
                  <rect x="75" y="42" width="44" height="8" rx="3" fill="#E5E7EB" />
                  <rect x="75" y="56" width="44" height="8" rx="3" fill="#E5E7EB" />
                  <rect x="75" y="70" width="44" height="8" rx="3" fill="#E5E7EB" />
                  <circle cx="145" cy="60" r="14" fill="none" stroke="#E5E7EB" strokeWidth="5" />
                  <circle
                    cx="145"
                    cy="60"
                    r="14"
                    fill="none"
                    stroke="#576238"
                    strokeWidth="5"
                    strokeDasharray="65 88"
                    strokeLinecap="round"
                  />
                  <rect x="14" y="52" width="38" height="32" rx="5" fill="#FEF3C7" />
                  <line x1="20" y1="63" x2="45" y2="63" stroke="#576238" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="20" y1="71" x2="40" y2="71" stroke="#576238" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="146" y="106" width="58" height="32" rx="6" fill="#FEFCE8" />
                  <rect x="155" y="122" width="7" height="10" rx="2" fill="#FBBF24" />
                  <rect x="166" y="116" width="7" height="16" rx="2" fill="#576238" />
                  <rect x="177" y="119" width="7" height="13" rx="2" fill="#F59E0B" />
                  <rect x="188" y="112" width="7" height="20" rx="2" fill="#576238" />
                  <circle cx="52" cy="112" r="14" fill="#FBBF24" />
                  <path d="M36 144c2-11 10-16 16-16s14 5 16 16" fill="#F59E0B" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Competition;
