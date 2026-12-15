import React, { useCallback, useState, useEffect } from 'react';
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import SelectDropdown from "../components/SelectDropdown";
import { useCardRefresh } from "../hooks/useCardRefresh";
import ButtonLoader from "../components/ButtonLoader";
import { toast } from "react-toastify";

const API_BASE = "https://erp2-0-2.onrender.com";

const Avatar = () => (
  <div className="w-12 h-12 rounded-full border border-[var(--border-input)] flex items-center justify-center overflow-hidden bg-[var(--bg-input-subtle)] shrink-0">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="var(--text-brand-alt)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="7" r="4" stroke="var(--text-brand-alt)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const ImagePlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"></path>
    <path d="M21 15l-5-5L5 21"></path>
    <path d="M16 5h6"></path>
    <path d="M19 2v6"></path>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
  </svg>
);

const CardHeader = ({
  leftTitle,
  rightTitle,
  highlightSide,
  onRefresh,
  loading,
  refreshAriaLabel,
}) => {
  return (
    <div className="flex justify-between items-center bg-[var(--bg-card-lavender)] h-[45px] text-base pr-3 shrink-0">
      <div className="flex justify-between items-center flex-1 min-w-0 h-full">
        <div className={`h-full flex items-center px-6 font-semibold truncate ${highlightSide === 'left' ? 'bg-[var(--bg-tab-lavender)] opacity-75 text-[var(--text-primary)]' : 'text-[var(--text-primary)] opacity-60'}`}>
          {leftTitle}
        </div>
        {rightTitle ? (
          <div className={`h-full flex items-center px-6 font-semibold truncate ${highlightSide === 'right' ? 'bg-[var(--bg-tab-lavender)] opacity-75 text-[var(--text-primary)]' : 'text-[var(--text-primary)] opacity-60'}`}>
            {rightTitle}
          </div>
        ) : null}
      </div>
      {onRefresh && (
        <RefreshButton
          loading={loading}
          onRefresh={onRefresh}
          ariaLabel={refreshAriaLabel}
          className="ml-2"
        />
      )}
    </div>
  )
}

const IssueCard = ({ title, time, desc, showDelete, attachmentUrl, onDelete, deleting }) => (
  <div className="flex border border-[var(--border-card)] rounded-md p-4 items-start bg-[var(--bg-card)]">
    <Avatar />
    <div className="flex-1 min-w-0 ml-4">
      <div className="flex justify-between items-center mb-1">
        <h3 className="font-semibold text-sm text-[var(--text-secondary)] truncate">{title}</h3>
        <div className="flex items-center gap-3 shrink-0 ml-2">
          <span className="text-[11px] text-[var(--text-faint)] font-medium">{time}</span>
          {showDelete && (
            <button 
              className="text-[var(--text-subtle)] hover:text-[var(--text-danger)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              onClick={onDelete}
              disabled={deleting}
            >
              {deleting ? <ButtonLoader size={15} /> : <TrashIcon />}
            </button>
          )}
        </div>
      </div>
      <p className="text-[13px] text-[var(--text-muted)] leading-snug pr-4">{desc}</p>
      {attachmentUrl && (
        <a 
          href={attachmentUrl.startsWith('http') ? attachmentUrl : `${API_BASE}${attachmentUrl}`} 
          target="_blank" 
          rel="noreferrer" 
          className="mt-3 inline-flex items-center gap-2 border border-[var(--border-input)] px-3 py-1.5 rounded-md text-xs font-semibold text-[var(--text-body)] hover:bg-[var(--bg-table-row-hover)] transition-colors"
        >
          <DownloadIcon /> Attachment
        </a>
      )}
    </div>
  </div>
);

const DownloadCard = ({ title, showDelete, url }) => (
  <div className="flex border border-[var(--border-card)] rounded-md p-4 items-center justify-between bg-[var(--bg-card)]">
    <div className="flex items-center">
      <Avatar />
      <h3 className="font-semibold text-sm text-[var(--text-secondary)] ml-4">{title}</h3>
    </div>
    <div className="flex items-center gap-4">
      {url && (
        <a 
          href={url.startsWith('http') ? url : `${API_BASE}${url}`} 
          target="_blank" 
          rel="noreferrer" 
          className="flex items-center gap-2 border border-[var(--border-input)] px-4 py-1.5 rounded-md text-sm font-semibold text-[var(--text-body)] hover:bg-[var(--bg-table-row-hover)] transition-colors"
        >
          <DownloadIcon /> Download
        </a>
      )}
      {showDelete && (
        <button className="text-gray-500 hover:text-red-500 transition-colors">
          <TrashIcon />
        </button>
      )}
    </div>
  </div>
);

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const now = new Date();
  const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
  if (diffInHours < 24 && diffInHours > 0) {
    return `${diffInHours} hrs ago`;
  }
  return date.toLocaleDateString();
};

const Notices = () => {
  const admininfo = JSON.parse(localStorage.getItem("adminInfo")) || { name: 'ADMIN USER', email: 'mdraihanraza@admin.com' };

  const [studentIssues, setStudentIssues] = useState([]);
  const [teacherIssues, setTeacherIssues] = useState([]);
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [studentNotices, setStudentNotices] = useState([]);
  const [teacherNotices, setTeacherNotices] = useState([]);

  const [studentNoticeData, setStudentNoticeData] = useState({
    title: '', classname: '', message: '', file: null
  });

  const [teacherNoticeData, setTeacherNoticeData] = useState({
    title: '', teacher_id: '', message: '', file: null
  });

  const [isSendingStudent, setIsSendingStudent] = useState(false);
  const [isSendingTeacher, setIsSendingTeacher] = useState(false);
  const [deletingNoticeId, setDeletingNoticeId] = useState(null);

  const fetchStudentIssues = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/notices/view-student/issues`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (data.success) setStudentIssues(data.issues || []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchTeacherIssues = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/notices/view-teachers/issue`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (data.success) setTeacherIssues(data.issues || []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchClasses = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/notices/classes`);
      const data = await res.json();
      if (Array.isArray(data)) setClasses(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchTeachers = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/notices/teachers`);
      const data = await res.json();
      if (Array.isArray(data)) setTeachers(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchStudentNotices = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/notices/get-notices?target=student`);
      const data = await res.json();
      if (Array.isArray(data)) setStudentNotices(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchTeacherNotices = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/notices/get-notices?target=teacher`);
      const data = await res.json();
      if (Array.isArray(data)) setTeacherNotices(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const { refreshCard, isRefreshing } = useCardRefresh({
    studentIssues: fetchStudentIssues,
    studentClasses: fetchClasses,
    studentNotices: fetchStudentNotices,
    teacherIssues: fetchTeacherIssues,
    teacherList: fetchTeachers,
    teacherNotices: fetchTeacherNotices,
  });

  useEffect(() => {
    fetchStudentIssues();
    fetchTeacherIssues();
    fetchClasses();
    fetchTeachers();
    fetchStudentNotices();
    fetchTeacherNotices();
  }, [
    fetchStudentIssues,
    fetchTeacherIssues,
    fetchClasses,
    fetchTeachers,
    fetchStudentNotices,
    fetchTeacherNotices,
  ]);

  const handleDeleteNotice = async (noticeId, target) => {
    if (!window.confirm("Are you sure you want to delete this notice?")) return;
    
    setDeletingNoticeId(noticeId);
    try {
      const res = await fetch(`${API_BASE}/api/admin/notices/delete-notice/${noticeId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Notice deleted successfully");
        if (target === 'student') fetchStudentNotices();
        else fetchTeacherNotices();
      } else {
        toast.error(data.message || data.error || "Failed to delete notice");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error deleting notice");
    } finally {
      setDeletingNoticeId(null);
    }
  };

  const handleSendNotice = async (target) => {
    const data = target === 'student' ? studentNoticeData : teacherNoticeData;
    
    if (!data.title) { toast.warning("Subject required"); return; }
    if (target === 'student' && !data.classname) { toast.warning("Class required"); return; }
    if (target === 'teacher' && !data.teacher_id) { toast.warning("Teacher required"); return; }
    if (!data.message && !data.file) { toast.warning("Message or attachment required"); return; }

    if (target === 'student') setIsSendingStudent(true);
    else setIsSendingTeacher(true);

    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('target', target);
    if (data.message) formData.append('message', data.message);
    
    if (target === 'student') {
      formData.append('classname', data.classname);
    } else {
      formData.append('teacher_id', data.teacher_id);
    }

    if (data.file) {
      formData.append('attachment', data.file);
    }

    try {
      const res = await fetch(`${API_BASE}/api/admin/notices/create-notice`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: formData,
      });
      const result = await res.json();
      if (res.ok || res.status === 201) {
        toast.success("Notice sent successfully");
        if (target === 'student') {
          setStudentNoticeData({ title: '', classname: '', message: '', file: null });
          fetchStudentNotices();
        } else {
          setTeacherNoticeData({ title: '', teacher_id: '', message: '', file: null });
          fetchTeacherNotices();
        }
      } else {
        toast.error(result.error || "Failed to send notice");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to send notice");
    } finally {
      if (target === 'student') setIsSendingStudent(false);
      else setIsSendingTeacher(false);
    }
  };

  return (
    <div className="mx-auto flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr] h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
        <ADSidemenu />
      </aside>

      <main className="overflow-y-auto w-[100vw] h-screen bg-[var(--bg-app)]">
        <div className="min-h-screen bg-[var(--bg-app)] pr-8 pl-[30px] font-sans pb-[30px]">
          {/* Header */}
          <div className="flex pt-[10px] flex-row justify-between items-center mb-[10px]">
            <h1 className="justify-start text-[var(--text-brand)] text-4xl font-[Poppins] font-semibold uppercase">
              NOTICES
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
          <div className="border-b border-[var(--border-brand)] mt-[16px] -mx-8 mb-[30px]"></div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Left Column (Student) */}
            <div className="space-y-8">
              {/* Student Issues */}
              <div className="bg-[var(--bg-card)] rounded-md shadow-sm overflow-hidden h-[400px] flex flex-col">
                <CardHeader
                  leftTitle="Student Issues"
                  rightTitle=""
                  highlightSide="left"
                  loading={isRefreshing("studentIssues")}
                  onRefresh={() => refreshCard("studentIssues")}
                  refreshAriaLabel="Refresh Student Issues"
                />
                <div className="p-5 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
                  {studentIssues.length > 0 ? studentIssues.map(issue => (
                    <IssueCard 
                      key={issue.id}
                      title={issue.subject || "Student Issue"} 
                      time={formatDate(issue.created_at)} 
                      desc={issue.message} 
                      attachmentUrl={issue.attachment}
                    />
                  )) : (
                    <p className="text-sm text-[var(--text-subtle)] text-center py-4">No issues found.</p>
                  )}
                </div>
              </div>

              {/* Send Notice Student */}
              <div className="bg-[var(--bg-card)] rounded-md shadow-sm overflow-hidden">
                <CardHeader
                  leftTitle="Send Notice"
                  rightTitle="Student"
                  highlightSide="right"
                  loading={isRefreshing("studentClasses")}
                  onRefresh={() => refreshCard("studentClasses")}
                  refreshAriaLabel="Refresh Classes List"
                />
                <div className="p-5 space-y-5">
                  <div className="flex gap-4">
                    <input 
                      type="text" 
                      placeholder="Write Subject" 
                      value={studentNoticeData.title}
                      onChange={e => setStudentNoticeData({...studentNoticeData, title: e.target.value})}
                      className="border border-[var(--border-card)] bg-[var(--bg-input-card)] text-[var(--text-primary)] placeholder:text-[var(--placeholder-input)] rounded px-4 py-2.5 text-sm flex-1 outline-none focus:border-[#CBA4FF]" 
                    />
                    <SelectDropdown
                      size="md"
                      wrapperClassName="w-[175px] shrink-0"
                      value={studentNoticeData.classname}
                      onChange={e => setStudentNoticeData({...studentNoticeData, classname: e.target.value})}
                    >
                      <option value="">Select Class</option>
                      <option value="All">All Classes</option>
                      {classes.map((cls, idx) => (
                        <option key={idx} value={cls}>{cls}</option>
                      ))}
                    </SelectDropdown>
                  </div>
                  <textarea 
                    placeholder="Type here..." 
                    value={studentNoticeData.message}
                    onChange={e => setStudentNoticeData({...studentNoticeData, message: e.target.value})}
                    className="w-full border border-[var(--border-card)] bg-[var(--bg-input-card)] text-[var(--text-primary)] placeholder:text-[var(--placeholder-input)] rounded px-4 py-3 text-sm h-28 resize-none outline-none focus:border-[#CBA4FF]"
                  ></textarea>
                  <label className="w-full cursor-pointer border-2 border-dashed border-[var(--border-card-strong)] rounded-md p-3.5 flex justify-center items-center gap-2 text-sm text-[var(--text-brand-alt)] font-semibold hover:bg-[var(--bg-table-row-hover)] transition-colors">
                    <span className="truncate max-w-[80%]">{studentNoticeData.file ? studentNoticeData.file.name : "Select Attachment"}</span> <ImagePlusIcon />
                    <input 
                      type="file" 
                      className="hidden" 
                      accept=".png,.jpg,.jpeg,.pdf"
                      onChange={e => setStudentNoticeData({...studentNoticeData, file: e.target.files[0]})} 
                    />
                  </label>
                  <button 
                    onClick={() => handleSendNotice('student')}
                    disabled={isSendingStudent}
                    className="w-full bg-[var(--bg-btn-primary)] text-white font-semibold py-3 rounded-md flex justify-center items-center gap-2 hover:bg-[var(--bg-btn-primary-hover)] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSendingStudent ? (
                      <ButtonLoader size={18} label="Sending..." />
                    ) : (
                      <>
                        Send To Student <SendIcon />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Uploaded Notices Admin - Student */}
              <div className="bg-[var(--bg-card)] rounded-md shadow-sm overflow-hidden h-[400px] flex flex-col">
                <CardHeader
                  leftTitle="Student"
                  rightTitle="Uploaded Notices by Admin"
                  highlightSide="left"
                  loading={isRefreshing("studentNotices")}
                  onRefresh={() => refreshCard("studentNotices")}
                  refreshAriaLabel="Refresh Student Notices"
                />
                <div className="p-5 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
                  {studentNotices.length > 0 ? studentNotices.map(notice => (
                    <IssueCard 
                      key={notice.id}
                      title={notice.title} 
                      time={formatDate(notice.created_at)} 
                      desc={notice.message} 
                      attachmentUrl={notice.attachment}
                      showDelete={true}
                      deleting={deletingNoticeId === notice.id}
                      onDelete={() => handleDeleteNotice(notice.id, 'student')}
                    />
                  )) : (
                    <p className="text-sm text-[var(--text-subtle)] text-center py-4">No notices found.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column (Teacher) */}
            <div className="space-y-8">
              {/* Teacher Issues */}
              <div className="bg-[var(--bg-card)] rounded-md shadow-sm overflow-hidden h-[400px] flex flex-col">
                <CardHeader
                  leftTitle="Teacher Issues"
                  rightTitle=""
                  highlightSide="left"
                  loading={isRefreshing("teacherIssues")}
                  onRefresh={() => refreshCard("teacherIssues")}
                  refreshAriaLabel="Refresh Teacher Issues"
                />
                <div className="p-5 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
                  {teacherIssues.length > 0 ? teacherIssues.map(issue => (
                    <IssueCard 
                      key={issue.id}
                      title={issue.subject || (issue.message ? issue.message.substring(0, 30) : "Teacher Issue")} 
                      time={formatDate(issue.created_at)} 
                      desc={issue.message} 
                      attachmentUrl={issue.attachment}
                    />
                  )) : (
                    <p className="text-sm text-[var(--text-subtle)] text-center py-4">No issues found.</p>
                  )}
                </div>
              </div>

              {/* Send Notice Teacher */}
              <div className="bg-[var(--bg-card)] rounded-md shadow-sm overflow-hidden">
                <CardHeader
                  leftTitle="Send Notice"
                  rightTitle="Teacher"
                  highlightSide="right"
                  loading={isRefreshing("teacherList")}
                  onRefresh={() => refreshCard("teacherList")}
                  refreshAriaLabel="Refresh Teachers List"
                />
                <div className="p-5 space-y-5">
                  <div className="flex gap-4">
                    <input 
                      type="text" 
                      placeholder="Write Subject" 
                      value={teacherNoticeData.title}
                      onChange={e => setTeacherNoticeData({...teacherNoticeData, title: e.target.value})}
                      className="border border-[var(--border-card)] bg-[var(--bg-input-card)] text-[var(--text-primary)] placeholder:text-[var(--placeholder-input)] rounded px-4 py-2.5 text-sm flex-1 outline-none focus:border-[#CBA4FF]" 
                    />
                    <SelectDropdown
                      size="md"
                      wrapperClassName="w-[175px] shrink-0"
                      value={teacherNoticeData.teacher_id}
                      onChange={e => setTeacherNoticeData({...teacherNoticeData, teacher_id: e.target.value})}
                    >
                      <option value="">Select Teacher</option>
                      <option value="All">All Teachers</option>
                      {teachers.map((teacher) => (
                        <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
                      ))}
                    </SelectDropdown>
                  </div>
                  <textarea 
                    placeholder="Type here..." 
                    value={teacherNoticeData.message}
                    onChange={e => setTeacherNoticeData({...teacherNoticeData, message: e.target.value})}
                    className="w-full border border-[var(--border-card)] bg-[var(--bg-input-card)] text-[var(--text-primary)] placeholder:text-[var(--placeholder-input)] rounded px-4 py-3 text-sm h-28 resize-none outline-none focus:border-[#CBA4FF]"
                  ></textarea>
                  <label className="w-full cursor-pointer border-2 border-dashed border-[var(--border-card-strong)] rounded-md p-3.5 flex justify-center items-center gap-2 text-sm text-[var(--text-brand-alt)] font-semibold hover:bg-[var(--bg-table-row-hover)] transition-colors">
                    <span className="truncate max-w-[80%]">{teacherNoticeData.file ? teacherNoticeData.file.name : "Select Attachment"}</span> <ImagePlusIcon />
                    <input 
                      type="file" 
                      className="hidden" 
                      accept=".png,.jpg,.jpeg,.pdf"
                      onChange={e => setTeacherNoticeData({...teacherNoticeData, file: e.target.files[0]})} 
                    />
                  </label>
                  <button 
                    onClick={() => handleSendNotice('teacher')}
                    disabled={isSendingTeacher}
                    className="w-full bg-[var(--bg-btn-primary)] text-white font-semibold py-3 rounded-md flex justify-center items-center gap-2 hover:bg-[var(--bg-btn-primary-hover)] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSendingTeacher ? (
                      <ButtonLoader size={18} label="Sending..." />
                    ) : (
                      <>
                        Send To Teacher <SendIcon />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Uploaded Notices Admin - Teacher */}
              <div className="bg-[var(--bg-card)] rounded-md shadow-sm overflow-hidden h-[400px] flex flex-col">
                <CardHeader
                  leftTitle="Teacher"
                  rightTitle="Uploaded Notices by Admin"
                  highlightSide="left"
                  loading={isRefreshing("teacherNotices")}
                  onRefresh={() => refreshCard("teacherNotices")}
                  refreshAriaLabel="Refresh Teacher Notices"
                />
                <div className="p-5 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
                  {teacherNotices.length > 0 ? teacherNotices.map(notice => (
                    <IssueCard 
                      key={notice.id}
                      title={notice.title} 
                      time={formatDate(notice.created_at)} 
                      desc={notice.message} 
                      attachmentUrl={notice.attachment}
                      showDelete={true}
                      deleting={deletingNoticeId === notice.id}
                      onDelete={() => handleDeleteNotice(notice.id, 'teacher')}
                    />
                  )) : (
                    <p className="text-sm text-[var(--text-subtle)] text-center py-4">No notices found.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Custom Scrollbar Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: var(--bg-card-subtle); 
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--border-card-strong); 
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: var(--text-subtle); 
        }
      `}} />
    </div>
  );
};

export default Notices;
