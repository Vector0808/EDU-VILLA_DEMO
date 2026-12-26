import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardList,
  Copy,
  Plus,
  School,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";
import { toast } from "react-toastify";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { useCardRefresh } from "../hooks/useCardRefresh";

const CLASS_OPTIONS = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);

const INITIAL_GROUPS = [
  {
    id: 1,
    name: "Syrians",
    classes: ["Class 1", "Class 2", "Class 3"],
    students: ["Aryan Ahmad", "Raihan Raza", "Farman Shakil"],
  },
  {
    id: 2,
    name: "Germans",
    classes: ["Class 5", "Class 6", "Class 7"],
    students: ["Ankur Thakur", "Shamshad", "Arhan Ahmad"],
  },
  {
    id: 3,
    name: "Spanish",
    classes: ["Class 9", "Class 10", "Class 11"],
    students: ["Ghulam Ahmad", "Zaid Khan", "Bilal Raza"],
  },
];

const INITIAL_RESULTS = [
  {
    id: 101,
    group: "Syrians",
    student: "Raihan Raza",
    competitionName: "Quran Recitation",
    position: "1st Position",
    link: "https://eduvilla.app/competition/result/101",
  },
  {
    id: 102,
    group: "Germans",
    student: "Shamshad",
    competitionName: "Debate Championship",
    position: "2nd Position",
    link: "https://eduvilla.app/competition/result/102",
  },
];

const POSITION_OPTIONS = [
  { value: "", label: "00" },
  { value: "1st Position", label: "01 - 1st Position" },
  { value: "2nd Position", label: "02 - 2nd Position" },
  { value: "3rd Position", label: "03 - 3rd Position" },
  { value: "Participant", label: "Participant" },
];

const Competition = () => {
  const admininfo = JSON.parse(localStorage.getItem("adminInfo")) || {
    name: "ADMIN USER",
    email: "admin@example.com",
  };

  // Top KPI Metrics
  const [totalCompetitions, setTotalCompetitions] = useState(12);
  const [activityThisMonth, setActivityThisMonth] = useState(3);
  const [totalParticipants, setTotalParticipants] = useState(120);

  // Middle Wizard State
  const [wizardTab, setWizardTab] = useState("classes"); // "classes" | "groups" | "details"
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [newGroupName, setNewGroupName] = useState("");
  const [competitionTitle, setCompetitionTitle] = useState("");
  const [competitionDate, setCompetitionDate] = useState("");
  const [competitionDescription, setCompetitionDescription] = useState("");
  const [isSavingCompetition, setIsSavingCompetition] = useState(false);

  // Bottom Results / Poll State
  const [bottomTab, setBottomTab] = useState("add_results"); // "add_results" | "result_poll"
  const [resultGroup, setResultGroup] = useState("");
  const [resultStudent, setResultStudent] = useState("");
  const [resultCompetitionName, setResultCompetitionName] = useState("");
  const [resultPosition, setResultPosition] = useState("");
  const [isGeneratingLink, setIsGeneratingLink] = useState(false);
  const [resultsList, setResultsList] = useState(INITIAL_RESULTS);

  const pageScopeRef = useRef(null);

  const refreshOverview = useCallback(async () => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    setGroups((prev) => [...prev]);
  }, []);

  const refreshResults = useCallback(async () => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    setResultsList((prev) => [...prev]);
  }, []);

  const { refreshCard, isRefreshing } = useCardRefresh({
    overview: refreshOverview,
    results: refreshResults,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-comp-card", {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, pageScopeRef);
    return () => ctx.revert();
  }, []);

  const availableStudents = useMemo(() => {
    if (!resultGroup) return [];
    const found = groups.find((g) => g.name === resultGroup);
    return found?.students || [];
  }, [groups, resultGroup]);

  const toggleClassSelection = (cls) => {
    setSelectedClasses((prev) =>
      prev.includes(cls) ? prev.filter((item) => item !== cls) : [...prev, cls]
    );
  };

  const handleAddGroup = () => {
    const trimmed = newGroupName.trim();
    if (!trimmed) {
      toast.warning("Please enter a group name.");
      return;
    }
    if (groups.some((g) => g.name.toLowerCase() === trimmed.toLowerCase())) {
      toast.warning("This group already exists.");
      return;
    }
    const created = {
      id: Date.now(),
      name: trimmed,
      classes: [...selectedClasses],
      students: ["Aryan Ahmad", "Raihan Raza", "Ankur Thakur"],
    };
    setGroups((prev) => [...prev, created]);
    setNewGroupName("");
    toast.success(`Group "${trimmed}" added.`);
  };

  const handleRemoveGroup = (groupId) => {
    setGroups((prev) => prev.filter((g) => g.id !== groupId));
    toast.info("Group removed.");
  };

  const handleSaveCompetition = async () => {
    if (!competitionTitle.trim()) {
      toast.warning("Please enter a competition title.");
      return;
    }
    setIsSavingCompetition(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 350));
      setTotalCompetitions((prev) => prev + 1);
      setActivityThisMonth((prev) => prev + 1);
      setTotalParticipants((prev) => prev + Math.max(10, selectedClasses.length * 10));
      toast.success(`Competition "${competitionTitle.trim()}" created!`);
      setCompetitionTitle("");
      setCompetitionDate("");
      setCompetitionDescription("");
      setSelectedClasses([]);
      setWizardTab("classes");
    } finally {
      setIsSavingCompetition(false);
    }
  };

  const handleManageCompetition = (group) => {
    setBottomTab("add_results");
    setResultGroup(group.name);
    setResultStudent("");
  };

  const handleGenerateLinks = async () => {
    if (!resultGroup || !resultStudent || !resultCompetitionName.trim() || !resultPosition) {
      toast.warning("Please select group, student, competition name, and position.");
      return;
    }
    setIsGeneratingLink(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 350));
      const newId = Date.now();
      const entry = {
        id: newId,
        group: resultGroup,
        student: resultStudent,
        competitionName: resultCompetitionName.trim(),
        position: resultPosition,
        link: `https://eduvilla.app/competition/result/${newId}`,
      };
      setResultsList((prev) => [entry, ...prev]);
      toast.success("Result link generated!");
      setResultCompetitionName("");
      setResultPosition("");
      setResultStudent("");
    } finally {
      setIsGeneratingLink(false);
    }
  };

  const handleCopyLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Result link copied to clipboard!");
    } catch {
      toast.info(url);
    }
  };

  return (
    <div className="flex h-screen bg-[var(--bg-app)] text-[var(--text-primary)] font-['Poppins',sans-serif] overflow-hidden">
      <aside className="w-[270px] h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0 shrink-0">
        <ADSidemenu />
      </aside>

      <main className="flex-1 overflow-y-auto h-screen bg-[var(--bg-app)]">
        {/* Header */}
        <div className="h-[50px] flex items-center justify-between ml-[30px] pt-[20px] pr-8 shrink-0">
          <h1 className="text-4xl font-['Poppins'] font-semibold text-[var(--text-brand-alt)] uppercase">
            COMPETITION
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
        <div ref={pageScopeRef} className="px-[30px] pb-10 space-y-6">
          {/* Top 3 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="gsap-comp-card bg-[var(--bg-app-warm)] border border-[var(--border-secondary)] rounded-[12px] px-5 py-4 shadow-[var(--shadow-card)] flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-[#1B3554] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Trophy size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-[var(--text-primary)] truncate">
                  Total Competition
                </p>
                <p className="text-[24px] font-bold text-[var(--text-primary)] leading-tight mt-0.5">
                  {String(totalCompetitions).padStart(2, "0")}
                </p>
              </div>
            </div>

            <div className="gsap-comp-card bg-[var(--bg-app-warm)] border border-[var(--border-secondary)] rounded-[12px] px-5 py-4 shadow-[var(--shadow-card)] flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-[#094A34] text-white flex items-center justify-center shrink-0 shadow-xs">
                <CalendarDays size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-[var(--text-primary)] truncate">
                  Activity This Month
                </p>
                <p className="text-[24px] font-bold text-[var(--text-primary)] leading-tight mt-0.5">
                  {String(activityThisMonth).padStart(2, "0")}
                </p>
              </div>
            </div>

            <div className="gsap-comp-card bg-[var(--bg-app-warm)] border border-[var(--border-secondary)] rounded-[12px] px-5 py-4 shadow-[var(--shadow-card)] flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-[#2E236C] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Users size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-[var(--text-primary)] truncate">
                  Total Participant
                </p>
                <p className="text-[24px] font-bold text-[var(--text-primary)] leading-tight mt-0.5">
                  {totalParticipants}
                </p>
              </div>
            </div>
          </div>

          {/* Middle Section: 3-Step Competition Builder */}
          <div className="gsap-comp-card bg-[var(--bg-app-warm)] border border-[var(--border-secondary)] rounded-[14px] p-5 sm:p-6 shadow-[var(--shadow-card)]">
            {/* Step Tabs Header */}
            <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
              <div className="inline-flex rounded-[8px] overflow-hidden border border-[var(--border-card)] shadow-2xs">
                {[
                  { key: "classes", label: "Select Classes" },
                  { key: "groups", label: "Create Groups" },
                  { key: "details", label: "Competition Details" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setWizardTab(tab.key)}
                    className={`px-4 sm:px-5 py-2 text-[12px] sm:text-[13px] font-semibold transition-colors cursor-pointer border-r last:border-r-0 border-[var(--border-card)] ${
                      wizardTab === tab.key
                        ? "bg-[var(--bg-brand-strong)] text-white"
                        : "bg-[var(--bg-card)] text-[var(--text-subtle)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <RefreshButton
                loading={isRefreshing("overview")}
                onRefresh={() => refreshCard("overview")}
                ariaLabel="Refresh Competition Setup"
              />
            </div>

            {/* Inner White Card */}
            <div className="bg-[var(--bg-card)] rounded-[12px] border border-[var(--border-card)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
              {wizardTab === "classes" && (
                <>
                  <h2 className="text-[14px] font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <School size={17} className="text-[var(--text-brand-alt)]" />
                    <span>Select classes for this competition</span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
                    {CLASS_OPTIONS.map((cls) => {
                      const isSelected = selectedClasses.includes(cls);
                      return (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => toggleClassSelection(cls)}
                          className={`h-[40px] rounded-[8px] border text-[13px] font-medium px-4 transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[var(--bg-card-sage-soft)] border-[var(--border-brand)] text-[var(--text-primary)] font-semibold shadow-2xs"
                              : "bg-[var(--bg-card)] border-[var(--border-input)] text-[var(--text-subtle)] hover:border-[var(--border-brand)]"
                          }`}
                        >
                          {cls}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="text-[12px] text-[var(--text-subtle)]">
                      {selectedClasses.length}{" "}
                      {selectedClasses.length === 1 ? "class" : "classes"} selected
                    </span>

                    <button
                      type="button"
                      onClick={() => setWizardTab("groups")}
                      className={`px-5 py-2 rounded-[8px] text-[13px] font-semibold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        selectedClasses.length > 0
                          ? "bg-[var(--bg-brand-strong)] hover:bg-[var(--bg-brand-hover)]"
                          : "bg-[var(--bg-card-olive-soft)] hover:bg-[var(--bg-brand-strong)]"
                      }`}
                    >
                      <span>Next: Create Groups</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </>
              )}

              {wizardTab === "groups" && (
                <>
                  <h2 className="text-[14px] font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <Users size={17} className="text-[var(--text-brand-alt)]" />
                    <span>Create competition groups</span>
                  </h2>

                  <div className="flex flex-col sm:flex-row gap-3 mb-5">
                    <input
                      type="text"
                      value={newGroupName}
                      onChange={(e) => setNewGroupName(e.target.value)}
                      placeholder="Enter group name (e.g. Syrians)"
                      className="flex-1 h-[40px] rounded-[8px] border border-[var(--border-input)] bg-[var(--bg-input-card)] px-3.5 text-[13px] text-[var(--text-input)] placeholder:text-[var(--placeholder-input)] focus:outline-none focus:border-[var(--border-brand)]"
                    />
                    <button
                      type="button"
                      onClick={handleAddGroup}
                      className="h-[40px] px-4 rounded-[8px] bg-[var(--bg-brand-strong)] hover:bg-[var(--bg-brand-hover)] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      <Plus size={15} />
                      <span>Add Group</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2.5 mb-6">
                    {groups.map((grp) => (
                      <div
                        key={grp.id}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-card-sage-soft)] text-[var(--text-brand-alt)] text-[12px] font-semibold border border-[var(--border-secondary)]"
                      >
                        <span>{grp.name}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveGroup(grp.id)}
                          aria-label={`Remove ${grp.name}`}
                          className="hover:text-[var(--text-danger)] transition-colors cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setWizardTab("classes")}
                      className="px-4 py-2 rounded-[8px] border border-[var(--border-input)] bg-[var(--bg-card)] hover:bg-[var(--bg-app)] text-[var(--text-secondary)] text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={14} />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setWizardTab("details")}
                      className="px-5 py-2 rounded-[8px] bg-[var(--bg-brand-strong)] hover:bg-[var(--bg-brand-hover)] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Next: Competition Details</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </>
              )}

              {wizardTab === "details" && (
                <>
                  <h2 className="text-[14px] font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <Trophy size={17} className="text-[var(--text-brand-alt)]" />
                    <span>Competition details</span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-[12px] font-medium text-[var(--text-muted)] mb-1.5">
                        Competition Title
                      </label>
                      <input
                        type="text"
                        value={competitionTitle}
                        onChange={(e) => setCompetitionTitle(e.target.value)}
                        placeholder="e.g. Quran Recitation"
                        className="w-full h-[40px] rounded-[8px] border border-[var(--border-input)] bg-[var(--bg-input-card)] px-3.5 text-[13px] text-[var(--text-input)] placeholder:text-[var(--placeholder-input)] focus:outline-none focus:border-[var(--border-brand)]"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-[var(--text-muted)] mb-1.5">
                        Competition Date
                      </label>
                      <input
                        type="date"
                        value={competitionDate}
                        onChange={(e) => setCompetitionDate(e.target.value)}
                        className="w-full h-[40px] rounded-[8px] border border-[var(--border-input)] bg-[var(--bg-input-card)] px-3.5 text-[13px] text-[var(--text-input)] focus:outline-none focus:border-[var(--border-brand)]"
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block text-[12px] font-medium text-[var(--text-muted)] mb-1.5">
                      Description / Rules
                    </label>
                    <textarea
                      rows={3}
                      value={competitionDescription}
                      onChange={(e) => setCompetitionDescription(e.target.value)}
                      placeholder="Write guidelines or instructions for participants..."
                      className="w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--bg-input-card)] px-3.5 py-2.5 text-[13px] text-[var(--text-input)] placeholder:text-[var(--placeholder-input)] focus:outline-none focus:border-[var(--border-brand)] resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setWizardTab("groups")}
                      className="px-4 py-2 rounded-[8px] border border-[var(--border-input)] bg-[var(--bg-card)] hover:bg-[var(--bg-app)] text-[var(--text-secondary)] text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={14} />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSavingCompetition}
                      onClick={handleSaveCompetition}
                      className="px-5 py-2 rounded-[8px] bg-[var(--bg-brand-strong)] hover:bg-[var(--bg-brand-hover)] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {isSavingCompetition ? (
                        <ActionButtonLoader variant="save" compact />
                      ) : (
                        <>
                          <Check size={14} />
                          <span>Save Competition</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Bottom Section: Add Results & Result Poll */}
          <div className="gsap-comp-card bg-[var(--bg-app-warm)] border border-[var(--border-secondary)] rounded-[14px] p-5 sm:p-6 shadow-[var(--shadow-card)]">
            {/* Bottom Section Tabs */}
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <div className="inline-flex rounded-[8px] overflow-hidden border border-[var(--border-card)] shadow-2xs">
                <button
                  type="button"
                  onClick={() => setBottomTab("add_results")}
                  className={`px-4 sm:px-5 py-2 text-[12px] sm:text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    bottomTab === "add_results"
                      ? "bg-[var(--bg-brand-strong)] text-white"
                      : "bg-[var(--bg-card-sage-soft)] text-[var(--text-brand-alt)] hover:opacity-90"
                  }`}
                >
                  <Check size={14} />
                  <span>Add Results</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBottomTab("result_poll")}
                  className={`px-4 sm:px-5 py-2 text-[12px] sm:text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    bottomTab === "result_poll"
                      ? "bg-[var(--bg-brand-strong)] text-white"
                      : "bg-[var(--bg-card-sage-soft)] text-[var(--text-brand-alt)] hover:opacity-90"
                  }`}
                >
                  <span>Result Poll</span>
                </button>
              </div>

              <RefreshButton
                loading={isRefreshing("results")}
                onRefresh={() => refreshCard("results")}
                ariaLabel="Refresh Competition Results"
              />
            </div>

            {/* 2-Column Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              {/* Left Card: Groups */}
              <div className="bg-[var(--bg-card)] rounded-[12px] border border-[var(--border-card)] p-5 shadow-[var(--shadow-card)] flex flex-col">
                <h2 className="text-[15px] font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <ClipboardList size={17} className="text-[var(--text-brand-alt)]" />
                  <span>Groups</span>
                </h2>

                <div className="space-y-3 flex-1">
                  {groups.length > 0 ? (
                    groups.map((group) => (
                      <div
                        key={group.id}
                        className="flex items-center justify-between gap-3 rounded-[10px] bg-[var(--bg-app-warm)] border border-[var(--border-secondary)]/70 px-3.5 py-2.5"
                      >
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold bg-[var(--bg-card-sage-soft)] text-[var(--text-brand-alt)]">
                          {group.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleManageCompetition(group)}
                          className="bg-[var(--bg-brand-strong)] hover:bg-[var(--bg-brand-hover)] text-white text-[12px] font-semibold px-4 py-2 rounded-[8px] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                        >
                          <span>Manage Competition</span>
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="text-[13px] text-[var(--text-faint)] text-center py-6">
                      No groups created yet.
                    </p>
                  )}
                </div>
              </div>

              {/* Right Card: Add Details OR Result Poll */}
              {bottomTab === "add_results" ? (
                <div className="bg-[var(--bg-card)] rounded-[12px] border border-[var(--border-card)] p-5 shadow-[var(--shadow-card)] flex flex-col">
                  <h2 className="text-[15px] font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <Trophy size={17} className="text-[var(--text-warm-accent)]" />
                    <span>Add Details</span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    <SelectDropdown
                      size="sm"
                      wrapperClassName="w-full"
                      value={resultGroup}
                      onChange={(e) => {
                        setResultGroup(e.target.value);
                        setResultStudent("");
                      }}
                    >
                      <option value="">Select Group</option>
                      {groups.map((grp) => (
                        <option key={grp.id} value={grp.name}>
                          {grp.name}
                        </option>
                      ))}
                    </SelectDropdown>

                    <SelectDropdown
                      size="sm"
                      wrapperClassName="w-full"
                      value={resultStudent}
                      disabled={!resultGroup}
                      onChange={(e) => setResultStudent(e.target.value)}
                    >
                      <option value="">Select Student</option>
                      {availableStudents.map((stu) => (
                        <option key={stu} value={stu}>
                          {stu}
                        </option>
                      ))}
                    </SelectDropdown>
                  </div>

                  <div className="mb-4">
                    <label className="block text-[12px] font-medium text-[var(--text-muted)] mb-1.5">
                      Competition name
                    </label>
                    <input
                      type="text"
                      value={resultCompetitionName}
                      onChange={(e) => setResultCompetitionName(e.target.value)}
                      placeholder="e.g. Quran Recitation"
                      className="w-full h-[42px] rounded-[8px] border border-[var(--border-input)] bg-[var(--bg-input-card)] px-3.5 text-[13px] text-[var(--text-input)] placeholder:text-[var(--placeholder-input)] focus:outline-none focus:border-[var(--border-brand)]"
                    />
                  </div>

                  <div className="mb-5">
                    <label className="block text-[12px] font-medium text-[var(--text-muted)] mb-1.5">
                      Set Position
                    </label>
                    <SelectDropdown
                      size="md"
                      wrapperClassName="w-full"
                      value={resultPosition}
                      onChange={(e) => setResultPosition(e.target.value)}
                    >
                      {POSITION_OPTIONS.map((opt) => (
                        <option key={opt.label} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </SelectDropdown>
                  </div>

                  <div className="flex items-center gap-3 mt-auto">
                    <button
                      type="button"
                      disabled={isGeneratingLink}
                      onClick={handleGenerateLinks}
                      className="bg-[var(--bg-brand-strong)] hover:bg-[var(--bg-brand-hover)] text-white text-[13px] font-semibold px-5 py-2.5 rounded-[8px] inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {isGeneratingLink ? (
                        <ActionButtonLoader variant="save" compact />
                      ) : (
                        <span>Generate links</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setResultGroup("");
                        setResultStudent("");
                        setResultCompetitionName("");
                        setResultPosition("");
                      }}
                      className="bg-[var(--bg-card)] border border-[var(--border-input)] hover:bg-[var(--bg-app)] text-[var(--text-secondary)] text-[13px] font-medium px-4 py-2.5 rounded-[8px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={14} />
                      <span>Back</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-[var(--bg-card)] rounded-[12px] border border-[var(--border-card)] p-5 shadow-[var(--shadow-card)] flex flex-col">
                  <h2 className="text-[15px] font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <Trophy size={17} className="text-[var(--text-warm-accent)]" />
                    <span>Result Poll</span>
                  </h2>

                  <div className="space-y-3 flex-1 max-h-[270px] overflow-y-auto pr-1">
                    {resultsList.length > 0 ? (
                      resultsList.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-[10px] bg-[var(--bg-app-warm)] border border-[var(--border-secondary)]/70 p-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--bg-card-sage-soft)] text-[var(--text-brand-alt)]">
                                {item.group}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--bg-brand-strong)] text-white">
                                {item.position}
                              </span>
                            </div>
                            <p className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                              {item.student} — {item.competitionName}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopyLink(item.link)}
                            className="px-3 py-1.5 rounded-[8px] border border-[var(--border-input)] bg-[var(--bg-card)] hover:bg-[var(--bg-app)] text-[var(--text-secondary)] text-[12px] font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                          >
                            <Copy size={13} />
                            <span>Copy Link</span>
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-[13px] text-[var(--text-faint)] text-center py-8">
                        No competition results published yet.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Competition;

