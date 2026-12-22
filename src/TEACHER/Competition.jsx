import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CheckCircle2, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import API from "../API/axiosConfig";
import TSidemenu from "./TSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { useCardRefresh } from "../hooks/useCardRefresh";

const CLASS_OPTIONS = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);

const FALLBACK_STUDENTS = [
  { id: 1, name: "Sakhawat", classLabel: "1 A", mark: 71, percentage: 25, remarkPercentage: 70 },
  { id: 2, name: "Alice Smith", classLabel: "1 A", mark: 84, percentage: 65, remarkPercentage: 84 },
  { id: 3, name: "Bob Johnson", classLabel: "1 A", mark: 78, percentage: 50, remarkPercentage: 78 },
];

const Competition = () => {
  const [teacher, setTeacher] = useState({
    name: "",
    phone: "",
    email: "",
    photo: "",
  });

  // Add Tasks state
  const [taskClasses, setTaskClasses] = useState([]);
  const [taskClass, setTaskClass] = useState("");
  const [taskHeader, setTaskHeader] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [isAddingTask, setIsAddingTask] = useState(false);

  // Review Tasks state
  const [tasks, setTasks] = useState([]);
  const [deletingTaskId, setDeletingTaskId] = useState(null);

  // Marking (Behavioral mark) state
  const [markingClass, setMarkingClass] = useState("");
  const [markingStudents, setMarkingStudents] = useState(FALLBACK_STUDENTS);
  const [markingStudentId, setMarkingStudentId] = useState("");
  const [behavioralMark, setBehavioralMark] = useState("");
  const [remarks, setRemarks] = useState("");
  const [isSubmittingMark, setIsSubmittingMark] = useState(false);

  // Progress state
  const [progressClass, setProgressClass] = useState("");
  const [progressStudents, setProgressStudents] = useState(FALLBACK_STUDENTS);
  const [progressStudentId, setProgressStudentId] = useState("");
  const [selectedProgress, setSelectedProgress] = useState({
    name: "Sakhawat",
    classLabel: "1 A",
    mark: 71,
    remarks: "",
    percentage: 25,
    completedTasks: 0,
    totalTasks: 0,
  });

  const progressCircleRef = useRef(null);
  const pageScopeRef = useRef(null);

  const fetchProfile = useCallback(async () => {
    try {
      const res = await API.get("/api/teachers/profile");
      setTeacher(res.data || {});
    } catch (error) {
      console.log("Error fetching profile", error);
    }
  }, []);

  const loadStudentsForClass = useCallback(async (clsName) => {
    if (!clsName) return FALLBACK_STUDENTS;
    try {
      const res = await API.get(
        `/api/teachers/class-students?classname=${encodeURIComponent(clsName)}&section=A`
      );
      const list = res.data?.students;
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

  const fetchTaskClasses = useCallback(async () => {
  try {
    const res = await API.post("/api/teacher/tasks", {
      action: "get_classes",
    });

    console.log("TASK CLASSES RESPONSE:", res.data);

    if (res.data?.success && Array.isArray(res.data.classes)) {
      setTaskClasses(res.data.classes);
    } else {
      setTaskClasses([]);
      toast.error("No classes found");
    }
  } catch (error) {
    console.error(
      "FETCH CLASSES ERROR:",
      error.response?.data || error.message
    );

    setTaskClasses([]);

    toast.error(
      error.response?.data?.message || "Unable to fetch classes"
    );
  }
}, []);

  const fetchTasks = useCallback(async () => {
    try {
      const res = await API.get("/api/teacher/showtask");
      if (res.data?.success && Array.isArray(res.data.tasks)) {
        setTasks(res.data.tasks);
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
      toast.error(error.response?.data?.message || "Unable to fetch tasks");
    }
  }, []);

  const fetchStudentProgress = useCallback(async (cls, stuId) => {
    if (!cls || !stuId) return;
    try {
      const res = await API.get("/api/teacher/progress", {
        params: {
          classname: String(cls).trim(),
          student_id: Number(stuId),
        },
      });
      if (res.data?.success) {
        const { student: stuInfo, progress, behavioral_mark } = res.data;
        setSelectedProgress({
          name: stuInfo?.name || "Student",
          classLabel: stuInfo?.classname || cls,
          mark: behavioral_mark?.mark ?? "N/A",
          remarks: behavioral_mark?.remarks || "",
          percentage: progress?.percentage ?? 0,
          completedTasks: progress?.completed_tasks ?? 0,
          totalTasks: progress?.total_tasks ?? 0,
        });
      }
    } catch (error) {
      console.error("Error fetching progress:", error);
      toast.error(error.response?.data?.message || "Unable to fetch student progress");
    }
  }, []);

  const refreshProgress = useCallback(async () => {
    const list = await loadStudentsForClass(progressClass);
    setProgressStudents(list);
    if (progressClass && progressStudentId) {
      await fetchStudentProgress(progressClass, progressStudentId);
    }
  }, [loadStudentsForClass, progressClass, progressStudentId, fetchStudentProgress]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    tasks: fetchTasks,
    progress: refreshProgress,
  });

  useEffect(() => {
    fetchProfile();
    fetchTaskClasses();
    fetchTasks();
  }, [fetchProfile, fetchTaskClasses, fetchTasks]);

  useEffect(() => {
    let active = true;
    loadStudentsForClass(markingClass).then((list) => {
      if (active) setMarkingStudents(list);
    });
    return () => {
      active = false;
    };
  }, [markingClass, loadStudentsForClass]);

  useEffect(() => {
    let active = true;
    loadStudentsForClass(progressClass).then((list) => {
      if (active) setProgressStudents(list);
    });
    return () => {
      active = false;
    };
  }, [progressClass, loadStudentsForClass]);

  // Smooth GSAP progress ring animation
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

  // Smooth initial card entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-daily-card", {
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

  const handleAddTask = async () => {
  if (!taskClass || !taskHeader.trim() || !taskDescription.trim()) {
    toast.warning("Class, header and description are required");
    return;
  }

  setIsAddingTask(true);

  try {
    const payload = {
      action: "add",
      classname: taskClass,
      header: taskHeader.trim(),
      description: taskDescription.trim(),
    };

    console.log("ADD TASK PAYLOAD:", payload);

    const res = await API.post("/api/teacher/tasks", payload);

    if (res.data?.success) {
      setTasks((prev) => [
        res.data.task,
        ...prev,
      ]);

      setTaskHeader("");
      setTaskDescription("");

      toast.success(res.data.message || "Task added successfully");
    } else {
      toast.error(res.data?.message || "Failed to add task");
    }
  } catch (error) {
    console.error(
      "ADD TASK ERROR:",
      error.response?.data || error.message
    );

    toast.error(
      error.response?.data?.message || "Failed to add task"
    );
  } finally {
    setIsAddingTask(false);
  }
};

  const handleDeleteTask = async (id) => {
    setDeletingTaskId(id);
    try {
      const res = await API.delete(`/api/teacher/deletetasks/${id}`);
      if (res.data?.success) {
        setTasks((prev) => prev.filter((t) => t.id !== id));
        toast.success(res.data.message || "Task deleted successfully");
      } else {
        toast.error(res.data?.message || "Unable to delete task");
      }
    } catch (error) {
      console.error("Delete task error:", error);
      toast.error(error.response?.data?.message || "Unable to delete task");
    } finally {
      setDeletingTaskId(null);
    }
  };

  const handleSubmitBehavioralMark = async () => {
    if (!markingClass || !markingStudentId) {
      toast.warning("Please select class and student.");
      return;
    }

    const numericMark = Number(behavioralMark);
    if (
      behavioralMark === "" ||
      Number.isNaN(numericMark) ||
      numericMark < 0 ||
      numericMark > 100
    ) {
      toast.warning("Mark must be between 0 and 100.");
      return;
    }

    setIsSubmittingMark(true);
    try {
      const res = await API.post("/api/teacher/behavior-mark", {
        student_id: Number(markingStudentId),
        classname: String(markingClass).trim(),
        mark: numericMark,
        remarks: remarks.trim(),
      });

      if (res.data?.success) {
        toast.success(
          res.data.message || "Behavioral mark submitted successfully"
        );
        setBehavioralMark("");
        setRemarks("");

        if (
          String(progressClass).trim() === String(markingClass).trim() &&
          String(progressStudentId) === String(markingStudentId)
        ) {
          await fetchStudentProgress(progressClass, progressStudentId);
        }
      } else {
        toast.error(res.data?.message || "Failed to submit behavioral mark.");
      }
    } catch (error) {
      console.error(
        "BEHAVIOR MARK ERROR:",
        error.response?.data || error.message
      );
      toast.error(
        error.response?.data?.message || "Failed to submit behavioral mark."
      );
    } finally {
      setIsSubmittingMark(false);
    }
  };

  const handleProgressStudentChange = (studentId) => {
    setProgressStudentId(studentId);
    if (progressClass && studentId) {
      fetchStudentProgress(progressClass, studentId);
    }
  };

  const availableClasses = taskClasses.length > 0 ? taskClasses : CLASS_OPTIONS;

  const visibleTasks = taskClass
  ? tasks.filter(
      (t) => String(t.classname).trim() === String(taskClass).trim()
    )
  : tasks;

  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex h-screen bg-[var(--bg-app-alt)] text-[var(--text-primary)] font-['Poppins',sans-serif] overflow-hidden">
      {/* Teacher Sidebar */}
      <TSidemenu />

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto w-full bg-[var(--bg-app)]">
        {/* Desktop Header (same logic & style as other Teacher components) */}
        <div className="hidden sm:flex flex-row justify-between items-center pr-8">
          <div className="flex flex-row gap-[30px]">
            <img
              src={teacher?.photo || "/men.png"}
              alt="Teacher"
              className="w-[40px] h-[51px] mt-[9px] ml-[30px] object-cover rounded-full"
            />
            <div className="flex mt-[20px] gap-[30px]">
              <p className="text-[var(--text-primary)] text-sm font-semibold font-['Poppins'] capitalize">
                Name: {teacher?.name}
              </p>
              <p className="text-[var(--text-primary)] text-sm font-semibold font-['Poppins'] capitalize">
                Ph No: {teacher?.phone}
              </p>
              <p className="text-[var(--text-primary)] text-sm font-semibold font-['Poppins']">
                Email ID: {teacher?.email}
              </p>
            </div>
          </div>
          <ThemeToggle className="mt-2" />
        </div>

        {/* Mobile Header (same logic & style as other Teacher components) */}
        <div className="sm:hidden flex items-center justify-between mb-4 mt-2 px-3">
          <div className="flex items-center flex-1 min-w-0">
            <img
              src={teacher?.photo || "/men.png"}
              alt="Teacher"
              className="w-[64px] h-[84px] rounded-md object-cover"
            />
            <div className="ml-4 space-y-1 flex-1 min-w-0">
              <div className="flex items-start">
                <span className="w-[70px] font-semibold text-xs text-[var(--text-primary)]">
                  Name :
                </span>
                <span className="font-semibold text-xs text-[var(--text-primary)] truncate">
                  {teacher?.name}
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-[70px] font-semibold text-xs text-[var(--text-primary)]">
                  Email ID :
                </span>
                <span className="font-semibold text-xs text-[var(--text-primary)] truncate">
                  {teacher?.email}
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-[70px] font-semibold text-xs text-[var(--text-primary)]">
                  Ph No :
                </span>
                <span className="font-semibold text-xs text-[var(--text-primary)]">
                  {teacher?.phone}
                </span>
              </div>
            </div>
          </div>
          <ThemeToggle className="ml-2" />
        </div>

        <div className="border-b mt-[6px] mb-[24px] border-[var(--border-divider)]" />

        {/* Page Body */}
        <div ref={pageScopeRef} className="px-4 sm:px-8 pb-8 max-w-[1380px] mx-auto">
          <h1 className="text-[26px] sm:text-[34px] font-bold uppercase tracking-wide text-[var(--text-primary)] mb-6">
            MANAGE DAILY TASK
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Add Tasks, Review Tasks, Marking */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Card 1: Add Tasks */}
              <div className="gsap-daily-card bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] p-5 sm:p-6">
                <h2 className="text-sm font-medium text-[var(--text-subtle)] mb-3">
                  Add Tasks
                </h2>

                <SelectDropdown
                  size="md"
                  wrapperClassName="w-full mb-4"
                  value={taskClass}
                  onChange={(e) => setTaskClass(e.target.value)}
                >
                  <option value="">Select Class</option>
                  {taskClasses.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </SelectDropdown>

                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    placeholder="Header"
                    value={taskHeader}
                    onChange={(e) => setTaskHeader(e.target.value)}
                    className="w-44 sm:w-52 border-b border-[var(--border-card-strong)] bg-transparent py-1 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--placeholder-input)] outline-none focus:border-[var(--border-brand)] transition-colors"
                  />

                  <div className="flex items-end gap-3">
                    <input
                      type="text"
                      placeholder="Description"
                      value={taskDescription}
                      onChange={(e) => setTaskDescription(e.target.value)}
                      className="flex-1 sm:max-w-[320px] border-b border-[var(--border-card-strong)] bg-transparent py-1 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--placeholder-input)] outline-none focus:border-[var(--border-brand)] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={handleAddTask}
                      disabled={isAddingTask}
                      aria-label="Add task"
                      className="w-10 h-10 bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] text-white rounded-[10px] inline-flex items-center justify-center shrink-0 transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isAddingTask ? (
                        <ActionButtonLoader variant="attendance" compact />
                      ) : (
                        <CheckCircle2 size={20} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 2: Review Tasks */}
              <div className="gsap-daily-card bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-sm font-medium text-[var(--text-subtle)]">
                    Review Tasks
                  </h2>
                  <RefreshButton
                    loading={isRefreshing("tasks")}
                    onRefresh={() => refreshCard("tasks")}
                    ariaLabel="Refresh Review Tasks"
                  />
                </div>

                <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
                  {visibleTasks.length > 0 ? (
                    visibleTasks.map((task, idx) => (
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
                    <p className="text-sm text-[var(--text-faint)] text-center py-4">
                      No tasks found for this class.
                    </p>
                  )}
                </div>
              </div>

              {/* Card 3: Marking */}
              <div className="gsap-daily-card bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] p-5 sm:p-6">
                <h2 className="text-sm font-medium text-[var(--text-subtle)] mb-2">
                  Marking
                </h2>
                <h3 className="text-base font-bold text-[var(--text-primary)] mb-3">
                  Behavioral mark
                </h3>

                <SelectDropdown
                  size="md"
                  wrapperClassName="w-full mb-3"
                  value={markingClass}
                  onChange={(e) => {
                    setMarkingClass(e.target.value);
                    setMarkingStudentId("");
                  }}
                >
                  <option value="">Select Class</option>
                  {availableClasses.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </SelectDropdown>

                <SelectDropdown
                  size="md"
                  wrapperClassName="w-full mb-4"
                  value={markingStudentId}
                  onChange={(e) => setMarkingStudentId(e.target.value)}
                >
                  <option value="">Select Student</option>
                  {markingStudents.map((stu) => (
                    <option key={stu.id} value={stu.id}>
                      {stu.name}
                    </option>
                  ))}
                </SelectDropdown>

                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    placeholder="Mark (0-100)"
                    value={behavioralMark}
                    onChange={(e) => setBehavioralMark(e.target.value)}
                    className="h-10 px-3 w-32 rounded-[10px] border border-[var(--border-brand)] bg-[var(--bg-input)] text-[var(--text-primary)] font-semibold text-sm text-center placeholder:text-[var(--placeholder-input)] outline-none focus:ring-2 focus:ring-[var(--border-brand)]/20"
                  />
                  <input
                    type="text"
                    placeholder="Remarks"
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    className="h-10 px-4 w-44 sm:w-52 rounded-[10px] border border-[var(--border-brand)] bg-[var(--bg-input)] text-[var(--text-primary)] font-semibold text-sm text-center placeholder:text-[var(--placeholder-input)] outline-none focus:ring-2 focus:ring-[var(--border-brand)]/20"
                  />
                  <button
                    type="button"
                    onClick={handleSubmitBehavioralMark}
                    disabled={isSubmittingMark}
                    aria-label="Submit behavioral mark"
                    className="w-10 h-10 bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] text-white rounded-[10px] inline-flex items-center justify-center shrink-0 transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmittingMark ? (
                      <ActionButtonLoader variant="attendance" compact />
                    ) : (
                      <CheckCircle2 size={20} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Progress + Productivity & Hustle */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Card 4: Progress */}
              <div className="gsap-daily-card bg-[var(--bg-card)] rounded-xl shadow-[var(--shadow-card)] border border-[var(--border-card-subtle)] p-5 sm:p-6 flex flex-col">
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
                    {availableClasses.map((cls) => (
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
                  <p>Percentage: {selectedProgress.percentage}%</p>
                  {selectedProgress.totalTasks > 0 && (
                    <p>
                      Tasks Completed: {selectedProgress.completedTasks}/
                      {selectedProgress.totalTasks}
                    </p>
                  )}
                  {selectedProgress.remarks && (
                    <p>Remarks: {selectedProgress.remarks}</p>
                  )}
                </div>
              </div>

              {/* Card 5: Productivity & Hustle */}
              <div className="gsap-daily-card rounded-xl overflow-hidden bg-[var(--bg-brand-strong)] text-white p-5 sm:p-6 shadow-[var(--shadow-card)] flex items-center justify-between gap-4 min-h-[215px]">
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
      </div>
    </div>
  );
};

export default Competition;

