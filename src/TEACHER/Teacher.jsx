/* eslint-disable no-unused-vars */
import React, { useCallback, useEffect, useState } from 'react';
import TSidemenu from './TSidemenu';
import ThemeToggle from '../components/ThemeToggle';
import RefreshButton from '../components/RefreshButton';
import SelectDropdown from '../components/SelectDropdown';
import ActionButtonLoader from '../components/ActionButtonLoader';
import { useCardRefresh } from '../hooks/useCardRefresh';
import { FaPlus, FaLink, FaPaperPlane, FaRegImage } from 'react-icons/fa';
import { Loader2 } from 'lucide-react';
import API from '../API/axiosConfig';
import { toast } from 'react-toastify';

const Teacher = () => {
   const [teacher, setTeacher] = useState({
      name: "",
      phone: "",
      email: "",
      photo: "",
    });

    const [activeTabLeft, setActiveTabLeft] = useState('Live Classes');
    const [activeTabCenter, setActiveTabCenter] = useState('links');
    const [activeTabRight, setActiveTabRight] = useState('Admin');

    const [issueMsg, setIssueMsg] = useState('');
    const [issueFile, setIssueFile] = useState(null);

    const [liveClasses, setLiveClasses] = useState([]);
    const [examLinks, setExamLinks] = useState([]);
    const [competitions, setCompetitions] = useState([]);
    const [notices, setNotices] = useState([]);

    const [liveClassData, setLiveClassData] = useState({
      class_id: '',
      subject: '',
      date: '',
      time: ''
    });

    const [examLinkData, setExamLinkData] = useState({
      class_id: '',
      subject: '',
      date: '',
      time: ''
    });

    const [isGeneratingLive, setIsGeneratingLive] = useState(false);
    const [isGeneratingExam, setIsGeneratingExam] = useState(false);
    const [isRaisingIssue, setIsRaisingIssue] = useState(false);

    const handleLiveClassChange = (e) => {
      setLiveClassData({ ...liveClassData, [e.target.name]: e.target.value });
    };

    const handleExamLinkChange = (e) => {
      setExamLinkData({ ...examLinkData, [e.target.name]: e.target.value });
    };

    const handleGenerateLiveClass = async () => {
      if (!liveClassData.class_id || !liveClassData.subject || !liveClassData.date || !liveClassData.time) {
        toast.warning("Please fill all fields");
        return;
      }
      setIsGeneratingLive(true);
      try {
        const start_time = `${liveClassData.date}T${liveClassData.time}:00`;
        const res = await API.post('/api/teachers/dashboard/create-live-class', {
          class_id: liveClassData.class_id,
          subject: liveClassData.subject,
          start_time: start_time
        });
        toast.success('Live class link generated successfully!');
        setLiveClassData({ class_id: '', subject: '', date: '', time: '' });
        fetchClassesAndExams();
      } catch (error) {
        console.error(error);
        toast.error(error.response?.data?.error || 'Error generating live class link');
      } finally {
        setIsGeneratingLive(false);
      }
    };

    const handleGenerateExamLink = async () => {
      if (!examLinkData.class_id || !examLinkData.subject || !examLinkData.date || !examLinkData.time) {
        toast.warning("Please fill all fields");
        return;
      }
      setIsGeneratingExam(true);
      try {
        const exam_time = `${examLinkData.date}T${examLinkData.time}:00`;
        const res = await API.post('/api/teachers/dashboard/generate-exam-link', {
          class_id: examLinkData.class_id,
          subject: examLinkData.subject,
          exam_time: exam_time
        });
        toast.success('Exam link generated successfully!');
        setExamLinkData({ class_id: '', subject: '', date: '', time: '' });
        fetchClassesAndExams();
      } catch (error) {
        console.error(error);
        toast.error(error.response?.data?.error || 'Error generating exam link');
      } finally {
        setIsGeneratingExam(false);
      }
    };

    const handleRaiseIssue = async () => {
      if (!issueMsg) {
        toast.warning("Please enter application details");
        return;
      }
      setIsRaisingIssue(true);
      const formData = new FormData();
      formData.append('sender_id', teacher.id || 1); 
      formData.append('sender_role', 'teacher');
      formData.append('receiver_id', 1);
      formData.append('receiver_role', 'admin');
      formData.append('message', issueMsg);
      if (issueFile) {
        formData.append('attachment', issueFile);
      }

      try {
        await API.post('/api/teachers/dashboard/raise-issue', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Issue raised successfully!');
        setIssueMsg('');
        setIssueFile(null);
      } catch (error) {
        console.error(error);
        toast.error(error.response?.data?.error || 'Error raising issue');
      } finally {
        setIsRaisingIssue(false);
      }
    };

    const fetchProfile = useCallback(async () => {
      const id = localStorage.getItem("teacher_Id");
      if (!id) return;
      try {
        const res = await API.get(`/api/teachers/dashboard/${id}`);
        setTeacher(res.data || {});
      } catch (error) {
        console.log("Error fetching profile", error);
      }
    }, []);

    const fetchClassesAndExams = useCallback(async () => {
      const [liveResult, examResult] = await Promise.allSettled([
        API.get("/api/teachers/dashboard/my-live-classes"),
        API.get("/api/teachers/dashboard/my-exams"),
      ]);

      if (liveResult.status === "fulfilled") {
        setLiveClasses(liveResult.value.data.data || []);
      } else {
        console.log("Error fetching live classes", liveResult.reason);
      }

      if (examResult.status === "fulfilled") {
        setExamLinks(Array.isArray(examResult.value.data) ? examResult.value.data : []);
      } else {
        console.log("Error fetching exam links", examResult.reason);
      }
    }, []);

    const refreshCompetitions = useCallback(async () => {
      await new Promise((resolve) => setTimeout(resolve, 250));
      setCompetitions((prev) => (Array.isArray(prev) ? [...prev] : []));
    }, []);

    const fetchNotices = useCallback(async () => {
      try {
        const noticeRes = await API.get("/api/teachers/dashboard/notices");
        setNotices(Array.isArray(noticeRes.data) ? noticeRes.data : []);
      } catch (e) { console.log("Error fetching notices", e); }
    }, []);

    const { refreshCard, isRefreshing } = useCardRefresh({
      liveExam: fetchClassesAndExams,
      competition: refreshCompetitions,
      notices: fetchNotices,
    });

    useEffect(() => {
      fetchProfile();
      fetchClassesAndExams();
      fetchNotices();
    }, [fetchProfile, fetchClassesAndExams, fetchNotices]);

  return (
    <div className="flex h-screen bg-[var(--bg-app-alt)] text-[var(--text-primary)] font-['Poppins',sans-serif] overflow-hidden">
      {/* Sidebar */}
      <TSidemenu />

      {/* Main Content Area */}
     <div className="flex-1 overflow-y-auto w-full">
        
        {/* Header Information */}
        <div className="hidden sm:flex flex-row justify-between items-center pr-8">
          <div className="flex flex-row gap-[30px]">
            <img
              src={teacher.photo || "/men.png"}
              alt="Teacher"
              className="w-[40px] h-[51px] mt-[9px] ml-[30px]  object-cover rounded-full"
            />

            <div className="flex mt-[20px] gap-[30px]">
              <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                Name: {teacher?.name}
              </p>

              <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                Email ID: {teacher?.email}
              </p>

              <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                Ph No: {teacher?.phone}
              </p>
            </div>
          </div>
          <ThemeToggle className="mt-2" />
        </div>

        <div className="sm:hidden flex items-center justify-between mb-4 mt-2 px-2">
          <div className="flex items-center">
            <img
              src={teacher.photo || "/men.png"}
              alt="Teacher"
              className="w-[64px] h-[84px] rounded-md object-cover"
            /> 
            <div className="ml-4 text-left">
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] text-xs">
                Name: {teacher?.name}
              </p>
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] text-xs">
                Ph No: {teacher?.phone}
              </p>
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] break-all text-xs">
                Email: {teacher?.email}
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        <div className="sm:hidden border border-[var(--border-divider)] mb-5"></div>
        <div className="hidden sm:block border-b sm:mt-[5.7px] mb-[30px] border-[var(--border-divider)]" />

        {/* Dashboard Grid - 3x2 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mx-[10px] lg:mx-[30px] mb-[30px]">
          
          {/* ----- ROW 1 ----- */}
          
          {/* Card 1: Generate Live Class Links */}
          <div className="bg-[var(--bg-card)] rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[var(--bg-card-soft)] text-[var(--text-muted)] font-bold text-[13px] sm:text-[15px] px-4 sm:px-5 py-3 sm:py-3.5">
              Generate Live Class Links
            </div>
            <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[var(--text-muted)] mb-1.5">Class</label>
                  <SelectDropdown
                    size="sm"
                    wrapperClassName="w-full"
                    name="class_id"
                    value={liveClassData.class_id}
                    onChange={handleLiveClassChange}
                  >
                    <option value="">Select</option>
                    <option value="1">Class 1</option>
                    <option value="2">Class 2</option>
                    <option value="3">Class 3</option>
                    <option value="4">Class 4</option>
                    <option value="5">Class 5</option>
                  </SelectDropdown>
                </div>
                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[var(--text-muted)] mb-1.5">Subject</label>
                  <SelectDropdown
                    size="sm"
                    wrapperClassName="w-full"
                    name="subject"
                    value={liveClassData.subject}
                    onChange={handleLiveClassChange}
                  >
                    <option value="">Select</option>
                    <option value="Math">Math</option>
                    <option value="Science">Science</option>
                    <option value="English">English</option>
                    <option value="History">History</option>
                  </SelectDropdown>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4">
                <div className="flex-1">
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[var(--text-muted)] mb-1.5">Date</label>
                  <input 
                    type="date" 
                    name="date"
                    value={liveClassData.date}
                    onChange={handleLiveClassChange}
                    className="w-full border border-[var(--border-input)] bg-[var(--bg-input-card)] rounded p-2 text-[var(--text-input)] outline-none focus:border-purple-300 text-[12px] sm:text-sm" 
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[var(--text-muted)] mb-1.5">Time</label>
                  <input 
                    type="time" 
                    name="time"
                    value={liveClassData.time}
                    onChange={handleLiveClassChange}
                    className="w-full border border-[var(--border-input)] bg-[var(--bg-input-card)] rounded p-2 text-[var(--text-input)] outline-none focus:border-purple-300 text-[12px] sm:text-sm" 
                  />
                </div>
              </div>
              <div className="mt-auto pt-2">
                  <button onClick={handleGenerateLiveClass} disabled={isGeneratingLive} className="w-full bg-[var(--bg-tab-slate-active)] text-white font-semibold flex items-center justify-center gap-2 py-2.5 rounded hover:bg-[var(--bg-tab-slate-hover)] transition-colors text-[13px] sm:text-sm disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer">
                    {isGeneratingLive ? (
                      <ActionButtonLoader variant="link" label="Generating Link..." />
                    ) : (
                      <>Generate Link <FaLink className="ml-1" /></>
                    )}
                  </button>
              </div>
            </div>
          </div>

          {/* Card 2: Raise an Issue */}
          <div className="bg-[var(--bg-card)] rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[var(--bg-card-soft)] text-[var(--text-muted)] font-bold text-[13px] sm:text-[15px] px-4 sm:px-5 py-3 sm:py-3.5">
              Raise an Issue
            </div>
            
            <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
              <div className="flex flex-col flex-1">
                <label className="block text-[12px] sm:text-[13px] font-bold text-[var(--text-muted)] mb-1.5">Application Details</label>
                <textarea 
                  value={issueMsg}
                  onChange={(e) => setIssueMsg(e.target.value)}
                  className="w-full border border-[var(--border-input)] bg-[var(--bg-input-card)] rounded p-3 text-[var(--text-input)] outline-none focus:border-purple-300 text-[12px] sm:text-sm resize-none flex-1 placeholder:text-[var(--placeholder-input)]" 
                  placeholder="Type here..."
                ></textarea>
              </div>
              
              <label className="border border-dashed border-[var(--border-sage)] rounded-md py-2.5 flex items-center justify-center gap-2 text-[var(--text-brand)] font-bold cursor-pointer hover:bg-[var(--bg-table-row-hover)] text-[13px] sm:text-[14px]">
                 {issueFile ? issueFile.name : 'Select Attachment'} <FaRegImage className="text-lg mt-0.5" />
                 <input type="file" className="hidden" onChange={(e) => setIssueFile(e.target.files[0])} />
              </label>
              
              <div className="mt-1">
                 <button onClick={handleRaiseIssue} disabled={isRaisingIssue} className="w-full bg-[var(--bg-tab-slate-active)] text-white font-semibold flex items-center justify-center gap-2 py-2.5 rounded hover:bg-[var(--bg-tab-slate-hover)] transition-colors text-[13px] sm:text-sm disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer">
                   {isRaisingIssue ? (
                     <ActionButtonLoader variant="send" label="Sending..." />
                   ) : (
                     <>Send To Admin <FaPaperPlane className="text-sm shadow-sm" /></>
                   )}
                 </button>
              </div>
            </div>
          </div>

          {/* Card 3: Generate Exam Links */}
          <div className="bg-[var(--bg-card)] rounded shadow-sm flex flex-col overflow-hidden min-h-[300px]">
            <div className="bg-[var(--bg-card-soft)] text-[var(--text-muted)] font-bold text-[13px] sm:text-[15px] px-4 sm:px-5 py-3 sm:py-3.5">
              Generate Exam Links
            </div>
            <div className="p-4 sm:p-5 flex-1 flex flex-col space-y-4">
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[var(--text-muted)] mb-1.5">Class</label>
                  <SelectDropdown
                    size="sm"
                    wrapperClassName="w-full"
                    name="class_id"
                    value={examLinkData.class_id}
                    onChange={handleExamLinkChange}
                  >
                    <option value="">Select</option>
                    <option value="1">Class 1</option>
                    <option value="2">Class 2</option> 
                    <option value="3">Class 3</option>
                    <option value="4">Class 4</option>
                    <option value="5">Class 5</option>
                  </SelectDropdown>
                </div>
                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[var(--text-muted)] mb-1.5">Subject</label>
                  <SelectDropdown
                    size="sm"
                    wrapperClassName="w-full"
                    name="subject"
                    value={examLinkData.subject}
                    onChange={handleExamLinkChange}
                  >
                    <option value="">Select</option>
                    <option value="Math">Math</option>
                    <option value="Science">Science</option>
                    <option value="English">English</option>
                    <option value="History">History</option>
                  </SelectDropdown>
                </div>
              </div>

              <div className="flex gap-3 sm:gap-4">
                <div className="flex-1">
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[var(--text-muted)] mb-1.5">Date</label>
                  <input 
                    type="date" 
                    name="date"
                    value={examLinkData.date}
                    onChange={handleExamLinkChange}
                    className="w-full border border-[var(--border-input)] bg-[var(--bg-input-card)] rounded p-2 text-[var(--text-input)] outline-none focus:border-purple-300 text-[12px] sm:text-sm uppercase" 
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[var(--text-muted)] mb-1.5">Time</label>
                  <input 
                    type="time" 
                    name="time"
                    value={examLinkData.time}
                    onChange={handleExamLinkChange}
                    className="w-full border border-[var(--border-input)] bg-[var(--bg-input-card)] rounded p-2 text-[var(--text-input)] outline-none focus:border-purple-300 text-[12px] sm:text-sm" 
                  />
                </div>
              </div>
              <div className="mt-auto pt-2">
                  <button onClick={handleGenerateExamLink} disabled={isGeneratingExam} className="w-full bg-[var(--bg-tab-slate-active)] text-white font-semibold flex items-center justify-center gap-2 py-2.5 rounded hover:bg-[var(--bg-tab-slate-hover)] transition-colors text-[13px] sm:text-sm disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer">
                    {isGeneratingExam ? (
                      <ActionButtonLoader variant="link" label="Generating Link..." />
                    ) : (
                      <>Generate Link <FaLink className="ml-1" /></>
                    )}
                  </button>
              </div>
            </div>
          </div>


          {/* ----- ROW 2 ----- */}
          
          {/* Card 4: Live Classes / Exam Links List */}
          <div className="bg-[var(--bg-card)] flex flex-col overflow-hidden h-[350px] min-w-0 shadow-sm rounded">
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
                loading={isRefreshing('liveExam')}
                onRefresh={() => refreshCard('liveExam')}
                ariaLabel="Refresh Live Classes and Exam Links"
              />
            </div>
            
            <div className="p-4 sm:p-5 flex-1 min-h-0 flex flex-col space-y-4 overflow-y-auto overflow-x-hidden">
               {(Array.isArray(activeTabLeft === 'Live Classes' ? liveClasses : examLinks)
  ? (activeTabLeft === 'Live Classes' ? liveClasses : examLinks)
  : []
).map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-1 border-b sm:border-none border-[var(--border-card-subtle)] pb-3 sm:pb-0 shrink-0">
                     <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-1 sm:gap-2 w-full sm:flex-1 min-w-0 overflow-hidden">
                        <span className="font-bold text-[var(--text-primary)] text-[12px] sm:text-[13px] whitespace-nowrap shrink-0">Class {item.class_id} - {item.subject}</span>
                        <span className="text-[var(--text-link)] text-[12px] sm:text-[13px] tracking-widest font-semibold truncate w-full sm:flex-1 sm:min-w-0">'{item.link}'</span>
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

          {/* Card 5: Competition */}
          <div className="bg-[var(--bg-card)] flex flex-col overflow-hidden h-[350px] min-w-0 shadow-sm rounded">
            <div className="flex items-center justify-between gap-2 bg-[var(--bg-card)] text-[var(--text-subtle)] font-bold text-[13px] sm:text-[14px] px-5 py-2.5 rounded-t shrink-0">
              <span>Competition</span>
              <RefreshButton
                loading={isRefreshing('competition')}
                onRefresh={() => refreshCard('competition')}
                ariaLabel="Refresh Competition"
              />
            </div>
            <div className="px-5 shrink-0">
               <button 
                  className={`px-6 py-1.5 font-bold text-[12px] sm:text-[13px] ${activeTabCenter === 'links' ? 'bg-[var(--bg-tab-slate-active)] text-white' : 'bg-[var(--bg-tab-slate-inactive)] text-[var(--text-muted)]'} rounded-t`}
                  onClick={() => setActiveTabCenter('links')}
                >
                  links
               </button>
            </div>
            
            <div className="px-4 sm:px-5 pb-5 flex-1 min-h-0 flex flex-col space-y-4 overflow-hidden">
              <div className="border border-[var(--border-input)] p-4 flex-1 flex flex-col space-y-4 rounded overflow-y-auto overflow-x-hidden">
                 {(Array.isArray(competitions) ? competitions : []).map((item, i) => (
                    <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-1 border-b sm:border-none border-[var(--border-card-subtle)] pb-3 sm:pb-0 last:border-0 last:pb-0 shrink-0">
                       <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-1 sm:gap-2 w-full sm:flex-1 min-w-0 overflow-hidden">
                          <span className="font-bold text-[var(--text-primary)] text-[12px] sm:text-[13px] whitespace-nowrap shrink-0">{item.name}</span>
                          <span className="text-[var(--text-link)] text-[12px] sm:text-[13px] tracking-widest font-semibold truncate w-full sm:flex-1 sm:min-w-0">'{item.link}'</span>
                       </div>
                       <button onClick={() => window.open(item.link, '_blank')} className="bg-[var(--bg-brand)] text-white rounded-[10px] px-5 py-1.5 h-[32px] text-[12px] font-semibold hover:bg-[var(--bg-brand-hover)] transition-colors w-full sm:w-[104px] inline-flex items-center justify-center whitespace-nowrap shrink-0 mt-2 sm:mt-0 cursor-pointer">
                         Join Now
                       </button>
                    </div>
                 ))}
                 {competitions.length === 0 && (
                   <div className="text-[var(--text-faint)] text-sm text-center py-4">No competitions found.</div>
                 )}
              </div>
            </div>
          </div>

          {/* Card 6: Admin / Student Notices */}
          <div className="bg-[var(--bg-card)] flex flex-col overflow-hidden h-[350px] min-w-0 shadow-sm rounded">
            <div className="flex items-center justify-between gap-2 bg-[var(--bg-card-soft)] shrink-0 pr-3">
              <div className="flex flex-1 sm:flex-none min-w-0">
                <button 
                  className={`flex-1 sm:flex-none px-6 py-2.5 font-bold text-[12px] sm:text-[14px] ${activeTabRight === 'Admin' ? 'bg-[var(--bg-tab-purple-strong)] text-white' : 'text-[var(--text-subtle)] hover:bg-[var(--bg-card-soft-hover)]'}`}
                  onClick={() => setActiveTabRight('Admin')}
                >
                  Admin
                </button>
                <button 
                  className={`flex-1 sm:flex-none px-6 py-2.5 font-bold text-[12px] sm:text-[14px] ${activeTabRight === 'Student' ? 'bg-[var(--bg-tab-purple-strong)] text-white' : 'text-[var(--text-subtle)] hover:bg-[var(--bg-card-soft-hover)]'}`}
                  onClick={() => setActiveTabRight('Student')}
                >
                  Student
                </button>
              </div>
              <RefreshButton
                loading={isRefreshing('notices')}
                onRefresh={() => refreshCard('notices')}
                ariaLabel="Refresh Notices"
              />
            </div>
            <div className="p-4 sm:p-5 flex-1 min-h-0 flex flex-col space-y-4 overflow-y-auto overflow-x-hidden">
               {notices.filter(n => activeTabRight === 'Admin' ? (n.target === 'teacher' || n.target === 'all' || !n.target) : (n.target === 'student')).map((notice, i) => (
                 <div key={i} className="border border-[var(--border-card-subtle)] rounded shadow-sm p-4 flex flex-col sm:flex-row gap-4 sm:items-center shrink-0">
                    <div className="h-[46px] w-[46px] text-green-700 bg-white rounded-full flex-shrink-0 flex items-center justify-center border border-[var(--border-input)] overflow-hidden p-0.5">
                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${notice.title}&backgroundColor=ffffff`} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="font-bold text-[var(--text-primary)] text-[12px] sm:text-[13px] mb-1">{notice.title || "NOTICE"}</span>
                      <p className="text-[11px] sm:text-[12px] font-medium text-[var(--text-secondary)] leading-tight">{notice.message}</p>
                    </div>
                 </div>
               ))}
               {notices.filter(n => activeTabRight === 'Admin' ? (n.target === 'teacher' || n.target === 'all' || !n.target) : (n.target === 'student')).length === 0 && (
                 <div className="text-[var(--text-faint)] text-sm text-center py-4">No notices found.</div>
               )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Teacher;
