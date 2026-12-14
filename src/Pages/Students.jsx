/* eslint-disable no-unused-vars */
import React, { useCallback, useEffect, useState } from 'react';
import Sidemenu from './Sidemenu';
import ThemeToggle from '../components/ThemeToggle';
import RefreshButton from '../components/RefreshButton';
import { FaPlus, FaPaperPlane, FaRegImage, FaTrophy } from 'react-icons/fa';
import { Loader2 } from 'lucide-react';
import API from '../API/axiosConfig';
import { Download } from "lucide-react";
const Students = () => {
  const [student, setStudent] = useState({
    id: "",
    name: "",
    phone: "", 
    class: "",
    rollNo: "",
  });
  const [activeTabLeft, setActiveTabLeft] = useState('Live Classes');
  const [activeTabRight, setActiveTabRight] = useState('Links');

  const [liveClasses, setLiveClasses] = useState([]);
  const [examLinks, setExamLinks] = useState([]);
  const [notices, setNotices] = useState([]);
  const [links, setLinks] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  const [adminIssueSubject, setAdminIssueSubject] = useState('');
  const [adminIssueMsg, setAdminIssueMsg] = useState('');
  const [adminIssueFile, setAdminIssueFile] = useState(null);
  const [selectedAdmin, setSelectedAdmin] = useState('');

  const [teacherIssueSubject, setTeacherIssueSubject] = useState('');
  const [teacherIssueMsg, setTeacherIssueMsg] = useState('');
  const [teacherIssueFile, setTeacherIssueFile] = useState(null);
  const [selectedTeacher, setSelectedTeacher] = useState('');
  const [teachersList, setTeachersList] = useState([]);

  const [isSendingAdmin, setIsSendingAdmin] = useState(false);
  const [isSendingTeacher, setIsSendingTeacher] = useState(false);
  const [refreshingCards, setRefreshingCards] = useState({
    liveExam: false,
    notices: false,
    issue: false,
    linksLeaderboard: false,
  });

  const fetchStudentProfile = useCallback(async () => {
    try {
      const studentRes = await API.get("/api/student/homework", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (studentRes.data && studentRes.data.student) {
        setStudent(studentRes.data.student);
      }
    } catch (e) { console.log("Error fetching student profile", e); }
  }, []);

  const fetchClassesAndExams = useCallback(async () => {
    const [liveResult, examResult] = await Promise.allSettled([
      API.get("/api/student/dashboard/live-classes-view"),
      API.get("/api/student/dashboard/exam-links"),
    ]);

    if (liveResult.status === "fulfilled") {
      setLiveClasses(liveResult.value.data);
    } else {
      console.log("Error fetching live classes", liveResult.reason);
    }

    if (examResult.status === "fulfilled") {
      setExamLinks(examResult.value.data);
    } else {
      console.log("Error fetching exam links", examResult.reason);
    }
  }, []);

  const fetchNotices = useCallback(async () => {
    try {
      const noticeRes = await API.get("/api/student/dashboard/notices");
      setNotices(noticeRes.data);
    } catch (e) { console.log("Error fetching notices", e); }
  }, []);

  const fetchTeachersList = useCallback(async () => {
    try {
      const teacherRes = await API.get("/api/teachers", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const fetchedTeachers = teacherRes.data.teachers || teacherRes.data || [];
      setTeachersList(fetchedTeachers);
    } catch (e) { console.log("Error fetching teachers", e); }
  }, []);

  const refreshLinksLeaderboard = useCallback(async () => {
    // Re-syncs the Links / Leaderboard card state independently without touching other cards.
    await new Promise((resolve) => setTimeout(resolve, 250));
    setLinks((prev) => [...prev]);
    setLeaderboard((prev) => [...prev]);
  }, []);

  const cardRefreshers = {
    liveExam: fetchClassesAndExams,
    notices: fetchNotices,
    issue: fetchTeachersList,
    linksLeaderboard: refreshLinksLeaderboard,
  };

  const refreshCard = async (cardKey) => {
    const refresher = cardRefreshers[cardKey];
    if (!refresher || refreshingCards[cardKey]) return;

    setRefreshingCards((prev) => ({ ...prev, [cardKey]: true }));
    try {
      await refresher();
    } finally {
      setRefreshingCards((prev) => ({ ...prev, [cardKey]: false }));
    }
  };

  useEffect(() => {
    fetchStudentProfile();
    fetchClassesAndExams();
    fetchNotices();
    fetchTeachersList();
  }, [fetchStudentProfile, fetchClassesAndExams, fetchNotices, fetchTeachersList]);

  const handleRaiseIssueAdmin = async () => {
    if (!adminIssueSubject || !adminIssueMsg) {
      alert("Please fill subject and message");
      return;
    }
    setIsSendingAdmin(true);
    const formData = new FormData();
    formData.append('receiver_role', 'admin');
    formData.append('subject', adminIssueSubject);
    formData.append('message', adminIssueMsg);
    if (adminIssueFile) {
      formData.append('attachment', adminIssueFile);
    }
    try {
      await API.post('/api/student/dashboard/raise-issue', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Issue raised to Admin successfully!');
      setAdminIssueSubject('');
      setAdminIssueMsg('');
      setAdminIssueFile(null);
    } catch(e) {
      console.log(e ||e.response?.data?.error || 'Error raising issue');
      alert(e.response?.data?.error || 'Error raising issue');
    } finally {
      setIsSendingAdmin(false);
    }
  };

  const handleRaiseIssueTeacher = async () => {
    if (!teacherIssueSubject || !teacherIssueMsg || !selectedTeacher) {
      alert("Please select a teacher, fill subject and message");
      return;
    }
    setIsSendingTeacher(true);
    const formData = new FormData();
    formData.append('receiver_role', 'teacher');
    formData.append('receiver_id', selectedTeacher);
    formData.append('subject', teacherIssueSubject);
    formData.append('message', teacherIssueMsg);
    if (teacherIssueFile) {
      formData.append('attachment', teacherIssueFile);
    }
    try {
      await API.post('/api/student/dashboard/raise-issue', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Issue raised to Teacher successfully!');
      setTeacherIssueSubject('');
      setTeacherIssueMsg('');
      setTeacherIssueFile(null);
      setSelectedTeacher('');
    } catch(e) {
      console.log(e);
      alert(e.response?.data?.error || 'Error raising issue');
    } finally {
      setIsSendingTeacher(false);
    }
  };

  return (
    <div className="flex h-screen bg-[var(--bg-app-alt)] text-[var(--text-primary)] font-['Poppins',sans-serif] overflow-hidden">
      {/* Sidebar */}
      <Sidemenu />

      {/* Main Content Area */}
     <div className="flex-1 overflow-y-auto w-full">
        
        {/* Header Information */}
        {/* ===== Desktop Header ===== */}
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
        Class: {student.classname || student.class_id}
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

        <div className="sm:hidden flex items-start justify-between mb-[10px] mt-[22px] px-3">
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

        <div className="border-b sm:mt-[5.7px] mb-[30px] border-[var(--border-divider)]" />

        {/* Dashboard Grid - 2x2 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mx-[10px] lg:mx-[30px] mb-[30px]">
          
          {/* ----- Top Left: Live Classes / Exam Links ----- */}
          <div className="bg-[var(--bg-card)] flex flex-col overflow-hidden min-h-[300px] lg:h-[340px]">
            <div className="flex items-center justify-between gap-2 bg-[var(--bg-card-soft)] shrink-0 pr-3">
              <div className="flex flex-1 sm:flex-none min-w-0">
                <button 
                  className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 font-bold text-[12px] sm:text-[13px] ${activeTabLeft === 'Live Classes' ? 'bg-[var(--bg-tab-purple-active)] text-[var(--text-primary)]' : 'text-[var(--text-subtle)] hover:bg-[var(--bg-card-soft-hover)]'}`}
                  onClick={() => setActiveTabLeft('Live Classes')}
                >
                  Live Classes
                </button>
                <button  
                  className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 font-bold text-[12px] sm:text-[13px] ${activeTabLeft === 'Exam Links' ? 'bg-[var(--bg-tab-purple-active)] text-[var(--text-primary)]' : 'text-[var(--text-subtle)] hover:bg-[var(--bg-card-soft-hover)]'}`}
                  onClick={() => setActiveTabLeft('Exam Links')}
                >
                  Exam Links
                </button>
              </div>
              <RefreshButton
                loading={refreshingCards.liveExam}
                onRefresh={() => refreshCard('liveExam')}
                ariaLabel="Refresh Live Classes and Exam Links"
              />
            </div>
            
            <div className="p-5 flex-1 min-h-0 flex flex-col space-y-4 overflow-y-auto">
               {(activeTabLeft === 'Live Classes' ? liveClasses : examLinks).map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-1 border-b sm:border-none border-[var(--border-card-subtle)] pb-3 sm:pb-0 shrink-0">
                     <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-1 sm:gap-2 w-full sm:flex-1 min-w-0 overflow-hidden">
                        <span className="font-bold text-[var(--text-primary)] text-[13px] whitespace-nowrap shrink-0">Class {item.class_id} - {item.subject}</span>
                        <span className="text-[var(--text-link)] text-[13px] tracking-widest font-semibold truncate w-full sm:flex-1 sm:min-w-0">'{item.link}'</span>
                     </div>
                     <button onClick={() => window.open(item.link, '_blank')} className="bg-[var(--bg-brand)] text-white rounded-[10px] px-5 py-1.5 h-[32px] text-[12px] font-semibold hover:bg-[var(--bg-brand-hover)] transition-colors w-full sm:w-[104px] inline-flex items-center justify-center whitespace-nowrap shrink-0 mt-2 sm:mt-0 cursor-pointer">
                       Join Now
                     </button>
                  </div>
               ))}
               {(activeTabLeft === 'Live Classes' ? liveClasses : examLinks).length === 0 && (
                 <div className="text-[var(--text-faint)] text-sm text-center py-4">No links found.</div>
               )}
            </div>
          </div>

          {/* ----- Top Right: Admin Notices ----- */}
          <div className="bg-[var(--bg-card)] flex flex-col overflow-hidden min-h-[300px] lg:h-[340px]">
            <div className="flex items-center justify-between gap-2 shrink-0 pr-3">
              <div className="bg-[var(--bg-tab-purple-strong)] text-white font-bold text-[14px] px-5 py-2.5 w-max shrink-0">
                Admin
              </div>
              <RefreshButton
                loading={refreshingCards.notices}
                onRefresh={() => refreshCard('notices')}
                ariaLabel="Refresh Admin Notices"
              />
            </div>
            <div className="p-5 flex-1 min-h-0 flex flex-col space-y-3 overflow-y-auto">
               {notices.map((item, i) => (
                 <div key={i} className="flex gap-4 border border-[var(--border-card)] rounded p-3 shrink-0">
                   <div className="w-10 h-10 bg-white rounded-full flex-shrink-0 flex items-center justify-center border border-[var(--border-input)] overflow-hidden p-0.5">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.title}&backgroundColor=ffffff`} className="w-full h-full object-cover" alt="Admin" />
                   </div>
                   <div className="flex-1">
                     <div className="flex justify-between w-full mb-1">
                       <h4 className="font-bold text-[var(--text-primary)] text-[12px]">{item.title || "NOTICE"}</h4>
                       <span className="text-[9px] text-[var(--text-faint)] font-semibold">{item.created_at}</span>
                     </div>
                     <p className="text-[10px] font-bold text-[var(--text-body)] leading-tight">
                       {item.message}
                     </p>
                     {item.attachment && (
    <a
        href={
            item.attachment.startsWith("http")
                ? item.attachment
                : `https://erp2-0-2.onrender.com/${item.attachment.replace(/^\/+/, "")}`
        }
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 border 
        border-[var(--border-input)] px-3 py-1.5 rounded-md text-xs 
        font-semibold text-[var(--text-body)] hover:bg-[var(--bg-table-row-hover)]"
    >
        <Download size={14} />
        View Attachment
    </a>
)}
                   </div>
                 </div>
               ))}
               {notices.length === 0 && (
                 <div className="text-[var(--text-faint)] text-sm text-center py-4">No notices found.</div>
               )}
            </div>
          </div>

          {/* ----- Bottom Left: Raise an Issue ----- */}
          <div className="bg-[var(--bg-card)] flex flex-col overflow-hidden min-h-[300px]">
            <div className="flex items-center justify-between gap-2 bg-[var(--bg-card-soft)] text-[var(--text-primary)] font-bold text-[14px] px-5 py-2.5 shrink-0">
              <span>Raise an Issue</span>
              <RefreshButton
                loading={refreshingCards.issue}
                onRefresh={() => refreshCard('issue')}
                ariaLabel="Refresh Raise an Issue"
              />
            </div>
            <div className="p-5 flex flex-col sm:flex-row gap-6 sm:gap-4">
               {/* Admin Form */}
               <div className="flex-1 flex flex-col gap-3">
                 <div className="relative">
                   <select value={selectedAdmin} onChange={(e) => setSelectedAdmin(e.target.value)} className="border border-[var(--border-input)] rounded p-2 text-[11px] font-semibold text-[var(--text-subtle)] w-full outline-none bg-[var(--bg-input-card)] appearance-none">
                     <option value="">Select Admin</option>
                     <option value="1">Admin 1</option>
                     <option value="2">Admin 2</option>
                   </select>
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[var(--text-subtle)]">
                     <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                   </div>
                 </div>
                 <input type="text" placeholder="Subject" value={adminIssueSubject} onChange={(e) => setAdminIssueSubject(e.target.value)} className="border border-[var(--border-input)] bg-[var(--bg-input-card)] text-[var(--text-input)] rounded p-2 text-[11px] font-semibold w-full outline-none placeholder:text-[var(--placeholder-input)]" />
                 <textarea placeholder="Type here..." value={adminIssueMsg} onChange={(e) => setAdminIssueMsg(e.target.value)} className="border border-[var(--border-input)] bg-[var(--bg-input-card)] text-[var(--text-input)] rounded p-2 text-[11px] font-semibold w-full h-[60px] outline-none resize-none placeholder:text-[var(--placeholder-input)]"></textarea>
                 
                 <label className="border-2 border-dashed border-[var(--border-input)] rounded p-2.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-[var(--bg-table-row-hover)]">
                    <span className="text-[12px] font-bold text-[var(--text-body)] truncate">{adminIssueFile ? adminIssueFile.name : 'Select Attachment'}</span>
                    <FaRegImage className="text-[var(--text-subtle)] text-sm flex-shrink-0" />
                    <input type="file" className="hidden" onChange={(e) => setAdminIssueFile(e.target.files[0])} />
                 </label>
                 
                 <button onClick={handleRaiseIssueAdmin} disabled={isSendingAdmin} className="bg-[var(--bg-tab-slate-active)] text-white py-2 rounded text-[12px] flex items-center justify-center gap-2 font-bold hover:bg-[var(--bg-tab-slate-hover)] transition-colors mt-1 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isSendingAdmin ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                    ) : (
                      <>Send To Admin <FaPaperPlane className="text-[10px]" /></>
                    )}
                 </button>
               </div>

               {/* Teacher Form */}
               <div className="flex-1 flex flex-col gap-3">
                 <div className="relative">
                   <select value={selectedTeacher} onChange={(e) => setSelectedTeacher(e.target.value)} className="border border-[var(--border-input)] rounded p-2 text-[11px] font-semibold text-[var(--text-subtle)] w-full outline-none bg-[var(--bg-input-card)] appearance-none">
                     <option value="">Select Teacher</option>
                     {teachersList.map((t, i) => <option key={i} value={t.id}>{t.name}</option>)}
                   </select>
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[var(--text-subtle)]">
                     <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                   </div>
                 </div>
                 <input type="text" placeholder="Subject" value={teacherIssueSubject} onChange={(e) => setTeacherIssueSubject(e.target.value)} className="border border-[var(--border-input)] bg-[var(--bg-input-card)] text-[var(--text-input)] rounded p-2 text-[11px] font-semibold w-full outline-none placeholder:text-[var(--placeholder-input)]" />
                 <textarea placeholder="Type here..." value={teacherIssueMsg} onChange={(e) => setTeacherIssueMsg(e.target.value)} className="border border-[var(--border-input)] bg-[var(--bg-input-card)] text-[var(--text-input)] rounded p-2 text-[11px] font-semibold w-full h-[60px] outline-none resize-none placeholder:text-[var(--placeholder-input)]"></textarea>
                 
                 <label className="border-2 border-dashed border-[var(--border-input)] rounded p-2.5 flex items-center justify-center gap-2 cursor-pointer hover:bg-[var(--bg-table-row-hover)]">
                    <span className="text-[12px] font-bold text-[var(--text-body)] truncate">{teacherIssueFile ? teacherIssueFile.name : 'Select Attachment'}</span>
                    <FaRegImage className="text-[var(--text-subtle)] text-sm flex-shrink-0" />
                    <input type="file" className="hidden" onChange={(e) => setTeacherIssueFile(e.target.files[0])} />
                 </label>
                 
                 <button onClick={handleRaiseIssueTeacher} disabled={isSendingTeacher} className="bg-[var(--bg-tab-slate-active)] text-white py-2 rounded text-[12px] flex items-center justify-center gap-2 font-bold hover:bg-[var(--bg-tab-slate-hover)] transition-colors mt-1 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isSendingTeacher ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                    ) : (
                      <>Send To Teacher <FaPaperPlane className="text-[10px]" /></>
                    )}
                 </button>
               </div>
            </div>
          </div>

          {/* ----- Bottom Right: Links / Leaderboard ----- */}
          <div className="bg-[var(--bg-card-soft)] flex flex-col overflow-hidden min-h-[300px]">
            <div className="flex items-center justify-between gap-2 p-4 pb-0 shrink-0">
              <div className="flex flex-1 sm:flex-none min-w-0">
                <button 
                  className={`flex-1 sm:flex-none px-4 sm:px-5 py-1.5 font-bold text-[12px] sm:text-[13px] ${activeTabRight === 'Links' ? 'bg-[var(--bg-tab-slate-active)] text-white' : 'bg-[var(--bg-tab-slate-inactive)] text-[var(--text-muted)]'} rounded-tl`}
                  onClick={() => setActiveTabRight('Links')}
                >
                  Links
                </button>
                <button 
                  className={`flex-1 sm:flex-none px-4 sm:px-5 py-1.5 font-bold text-[12px] sm:text-[13px] ${activeTabRight === 'Leaderboard' ? 'bg-[var(--bg-tab-slate-active)] text-white' : 'bg-[var(--bg-tab-slate-inactive)] text-[var(--text-muted)]'} rounded-tr`}
                  onClick={() => setActiveTabRight('Leaderboard')}
                >
                  Leaderboard
                </button>
              </div>
              <RefreshButton
                loading={refreshingCards.linksLeaderboard}
                onRefresh={() => refreshCard('linksLeaderboard')}
                ariaLabel="Refresh Links and Leaderboard"
                className="mb-1"
              />
            </div>
            
            <div className="p-4 pt-0 flex-1 overflow-y-auto">
              <div className="bg-[var(--bg-card)] border border-[var(--border-input)] p-5 h-full flex flex-col space-y-4 rounded">
                 {activeTabRight === 'Links' ? (
                   links.length > 0 ? links.map((item, i) => (
                      <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-1 border-b sm:border-none border-[var(--border-card-subtle)] pb-3 sm:pb-0 last:border-0 last:pb-0 shrink-0">
                         <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-1 sm:gap-2 w-full sm:flex-1 min-w-0 overflow-hidden">
                            <span className="font-bold text-[var(--text-primary)] text-[13px] whitespace-nowrap shrink-0">{item.name}</span>
                            <span className="text-[var(--text-link)] text-[13px] tracking-widest font-semibold truncate w-full sm:flex-1 sm:min-w-0">'{item.link}'</span>
                         </div>
                         <button onClick={() => window.open(item.link, '_blank')} className="bg-[var(--bg-brand)] text-white rounded-[10px] px-5 py-1.5 h-[32px] text-[12px] font-semibold hover:bg-[var(--bg-brand-hover)] transition-colors w-full sm:w-[104px] inline-flex items-center justify-center whitespace-nowrap shrink-0 mt-2 sm:mt-0 cursor-pointer">
                           Join Now
                         </button>
                      </div>
                   )) : (
                     <div className="text-[var(--text-faint)] text-sm text-center py-4">No links found.</div>
                   )
                 ) : (
                   <div>
                     <h4 className="font-bold text-[14px] text-[var(--text-primary)] mb-4">Quran Recitation</h4>
                     <div className="flex flex-col gap-3">
                       {leaderboard.map((item, i) => (
                         <div key={i} className="flex items-center gap-4 border border-[var(--border-card-subtle)] shadow-sm rounded px-4 py-3">
                           <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                              <span className="absolute pb-2 flex justify-center items-center font-bold text-yellow-600 z-10 text-[14px]">{i + 1}</span>
                              <FaTrophy className="text-yellow-400 w-full h-full drop-shadow pb-1" />
                              <div className="absolute bottom-0 w-8 h-2 bg-blue-800 rounded self-center"></div>
                           </div>
                           <div className="font-bold text-[16px] text-[var(--text-primary)]">
                             {item.rank}: {item.name}
                           </div>
                         </div>
                       ))}
                     </div>
                   </div>
                 )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Students;