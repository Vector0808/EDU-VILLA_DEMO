import React, { useCallback, useEffect, useState } from 'react';
import TSidemenu from './TSidemenu';
import ThemeToggle from '../components/ThemeToggle';
import RefreshButton from '../components/RefreshButton';
import { useCardRefresh } from '../hooks/useCardRefresh';
import { FaEdit } from 'react-icons/fa';
import { IoEyeOutline } from "react-icons/io5";
import { Image as ImageIcon, Mic, Video, FileText } from 'lucide-react';
import API from '../API/axiosConfig';

const Submission = () => {
    const [activeTab, setActiveTab] = useState('');
    const [tabs, setTabs] = useState([]);
    const [submissions, setSubmissions] = useState([]);
    
    const [teacher, setTeacher] = useState({
        name: "",
        phone: "",
        email: "",
        photo: "",
    });

    const fetchProfile = useCallback(async () => {
        try {
            const resProfile = await API.get('/api/teachers/profile');
            setTeacher(resProfile.data);
        } catch (error) {
            console.error("Failed to fetch teacher profile:", error);
        }
    }, []);

    const fetchSubmissions = useCallback(async () => {
        try {
            const resSubmissions = await API.get('/api/teachers/student-submissions');
            const data = resSubmissions.data;
            const subs = data.submissions || [];
            setSubmissions(subs);

            if (data.teacher) {
                setTeacher(prev => ({
                    ...prev,
                    name: data.teacher.fullName || prev.name,
                    phone: data.teacher.mobile || prev.phone,
                    email: data.teacher.email || prev.email,
                }));
            }

            const uniqueClasses = [...new Set(subs.map(s => s.class))].filter(Boolean);
            if (uniqueClasses.length > 0) {
                setTabs(uniqueClasses);
                setActiveTab(prev => (uniqueClasses.includes(prev) ? prev : uniqueClasses[0]));
            } else {
                setTabs(['Class 1']);
                setActiveTab('Class 1');
            }
        } catch (error) {
            console.error("Failed to fetch submissions:", error);
            setSubmissions([]);
            setTabs(['Class 1']);
            setActiveTab('Class 1');
        }
    }, []);

    const { refreshCard, isRefreshing } = useCardRefresh({
        submissions: fetchSubmissions,
    });

    useEffect(() => {
        fetchProfile();
        fetchSubmissions();
    }, [fetchProfile, fetchSubmissions]);

    const getFileIcon = (fileType) => {
        if (!fileType) return <FileText className="w-5 h-5 text-[#576238]" />;
        if (fileType.includes("video")) return <Video className="w-5 h-5 text-[#576238]" />;
        if (fileType.includes("audio")) return <Mic className="w-5 h-5 text-[#576238]" />;
        if (fileType.includes("image")) return <ImageIcon className="w-5 h-5 text-[#576238]" />;
        if (fileType.includes("pdf")) return <FileText className="w-5 h-5 text-[#576238]" />;
        return <FileText className="w-5 h-5 text-[#576238]" />;
    };

    const filteredSubmissions = submissions.filter(s => s.class === activeTab);
    const midPoint = Math.ceil(filteredSubmissions.length / 2);
    const leftColumn = filteredSubmissions.slice(0, midPoint);
    const rightColumn = filteredSubmissions.slice(midPoint);

    return (
        <div className="flex h-screen font-['Poppins',sans-serif]">
            <TSidemenu />
            
            {/* Desktop View */}
            <main className="overflow-x-auto flex-1 hidden sm:block h-screen bg-[var(--bg-app-warm)]">
                <div className="bg-[var(--bg-app-warm)] min-h-screen w-auto pb-[30px] text-[var(--text-primary)]">
                    {/* Header Desktop */}
                    <div className="flex flex-row justify-between items-center pr-8">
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
                                <p className="text-[var(--text-primary)] text-sm font-semibold font-['Poppins'] capitalize">
                                    Email: {teacher?.email}
                                </p>
                            </div>
                        </div>
                        <ThemeToggle className="mt-2" />
                    </div>

                    <div className="border-b mb-[30px] mt-[6px] border-[var(--border-divider)]"></div>

                    {/* Main Content for Desktop */}
                    <div className="px-[30px]">
                        <div className="w-full">
                            {/* Title Bar */}
                            <div className="bg-[var(--bg-card-sage-soft)] text-[var(--text-primary)] font-bold text-[20px] rounded mb-6 flex items-center justify-center gap-2 shadow-sm border border-[var(--border-input)] py-3">
                                <FaEdit className="text-xl" /> Submission
                            </div>

                            {/* Tabs and Student List Container */}
                            <div className="rounded-xl border border-[var(--border-card-strong)] bg-[var(--bg-card)] shadow-sm flex flex-col">
                                
                                {/* Tabs Row Container */}
                                <div className="flex items-center justify-between gap-2 bg-[var(--bg-app-alt)] pt-3 px-4 sm:px-6 border-b border-[var(--border-card-strong)] rounded-t-xl relative z-10">
                                    <div className="flex flex-1 min-w-0 overflow-x-auto no-scrollbar">
                                        {tabs.map(tab => (
                                            <button
                                                key={tab}
                                                onClick={() => setActiveTab(tab)}
                                                className={`px-6 sm:px-8 py-2.5 font-bold text-[13px] sm:text-[14px] border border-[var(--border-card-strong)] border-b-0 rounded-t-md ml-1 sm:ml-2 first:ml-0 whitespace-nowrap transition-colors ${
                                                    activeTab === tab 
                                                    ? 'bg-[var(--bg-card)] text-[var(--text-primary)] translate-y-[1px] pb-[11px]' 
                                                    : 'bg-[var(--bg-card-sage-soft)] text-[var(--text-secondary)] hover:opacity-90'
                                                }`}
                                            >
                                                {tab}
                                            </button>
                                        ))}
                                    </div>
                                    <RefreshButton
                                        loading={isRefreshing('submissions')}
                                        onRefresh={() => refreshCard('submissions')}
                                        ariaLabel="Refresh Submissions"
                                        className="mb-1.5"
                                    />
                                </div>

                                {/* Student Grid Container */}
                                <div className="p-6 sm:p-8 bg-[var(--bg-card)] rounded-b-xl relative z-0 flex-1">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 sm:gap-x-8 lg:gap-x-12">
                                        {/* Left Column */}
                                        <div>
                                            <div className="flex justify-between items-center text-[13px] sm:text-[14px] font-bold text-[var(--text-primary)] mb-4 px-2">
                                                <span>Student Name</span>
                                                <span>Homework</span>
                                            </div>
                                            <div className="flex flex-col gap-4">
                                                {leftColumn.map((student, index) => (
                                                    <div key={index} className="flex justify-between items-center border border-[var(--border-card)] rounded-md p-3 px-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                                                        <span className="font-bold text-[14px] sm:text-[15px] text-[var(--text-primary)]">{student.student_name}</span>
                                                        <div className="flex items-center gap-4">
                                                            {getFileIcon(student.file_type)}
                                                            <button 
                                                                onClick={() => student.file_url && window.open(student.file_url, '_blank')}
                                                                className="flex items-center gap-2 bg-[var(--bg-brand)] text-white px-4 py-1.5 rounded text-[13px] font-semibold hover:bg-[var(--bg-brand-hover)] transition-colors"
                                                            >
                                                                View <IoEyeOutline className="text-[16px] sm:text-[18px] mb-[1px]" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Right Column */}
                                        <div>
                                            <div className="hidden md:flex justify-between items-center text-[13px] sm:text-[14px] font-bold text-[var(--text-primary)] mb-4 px-2">
                                                <span>Student Name</span>
                                                <span>Homework</span>
                                            </div>
                                            <div className="flex flex-col gap-4 mt-4 md:mt-0">
                                                {rightColumn.map((student, index) => (
                                                    <div key={index} className="flex justify-between items-center border border-[var(--border-card)] rounded-md p-3 px-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                                                        <span className="font-bold text-[14px] sm:text-[15px] text-[var(--text-primary)]">{student.student_name}</span>
                                                        <div className="flex items-center gap-4">
                                                            {getFileIcon(student.file_type)}
                                                            <button 
                                                                onClick={() => student.file_url && window.open(student.file_url, '_blank')}
                                                                className="flex items-center gap-2 bg-[var(--bg-brand)] text-white px-4 py-1.5 rounded text-[13px] font-semibold hover:bg-[var(--bg-brand-hover)] transition-colors"
                                                            >
                                                                View <IoEyeOutline className="text-[16px] sm:text-[18px] mb-[1px]" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div> 
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Mobile View */}
            <main className="block sm:hidden flex-1 bg-[var(--bg-app)] text-[var(--text-primary)] px-2 py-2 overflow-y-auto min-h-screen">
                {/* Header Mobile */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                        <img
                            src={teacher?.photo || "/men.png"}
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

                <div className="border border-[var(--border-divider)] -mx-4 mb-5"></div>

                {/* Main Content for Mobile */}
                <div className="w-full">
                    {/* Title Bar */}
                    <div className="bg-[var(--bg-card-sage-soft)] text-[var(--text-primary)] font-bold text-[16px] rounded mb-6 flex items-center justify-center gap-2 shadow-sm border border-[var(--border-input)] py-2">
                       <FaEdit className="text-lg" /> Submission
                    </div>

                    {/* Tabs and Student List Container */}
                    <div className="rounded-xl border border-[var(--border-card-strong)] bg-[var(--bg-card)] shadow-sm flex flex-col">
                        
                        {/* Tabs Row Container */}
                        <div className="flex items-center justify-between gap-2 bg-[var(--bg-app-alt)] pt-2 px-2 sm:px-6 border-b border-[var(--border-card-strong)] rounded-t-xl relative z-10">
                            <div className="flex flex-1 min-w-0 overflow-x-auto no-scrollbar">
                                {tabs.map(tab => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-4 sm:px-8 py-2 font-bold text-[12px] sm:text-[14px] border border-[var(--border-card-strong)] border-b-0 rounded-t-md ml-1 sm:ml-2 first:ml-0 whitespace-nowrap transition-colors ${
                                            activeTab === tab 
                                            ? 'bg-[var(--bg-card)] text-[var(--text-primary)] translate-y-[1px] pb-[9px]' 
                                            : 'bg-[var(--bg-card-sage-soft)] text-[var(--text-secondary)] hover:opacity-90'
                                        }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                            <RefreshButton
                                loading={isRefreshing('submissions')}
                                onRefresh={() => refreshCard('submissions')}
                                ariaLabel="Refresh Submissions"
                                className="mb-1"
                            />
                        </div>

                        {/* Student Grid Container */}
                        <div className="p-4 sm:p-8 bg-[var(--bg-card)] rounded-b-xl relative z-0 flex-1">
                            
                            <div className="flex flex-col gap-4">
                                <div className="flex justify-between items-center text-[12px] sm:text-[14px] font-bold text-[var(--text-primary)] mb-2 px-2">
                                    <span>Student Name</span>
                                    <span>Homework</span>
                                </div>
                                {/* Combine both lists for mobile view */}
                                {filteredSubmissions.map((student, index) => (
                                    <div key={index} className="flex justify-between items-center border border-[var(--border-card)] rounded-md p-2.5 px-3 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                                        <span className="font-bold text-[13px] sm:text-[15px] text-[var(--text-primary)]">{student.student_name}</span>
                                        <div className="flex items-center gap-3">
                                            {getFileIcon(student.file_type)}
                                            <button 
                                                onClick={() => student.file_url && window.open(student.file_url, '_blank')}
                                                className="flex items-center gap-1.5 bg-[var(--bg-brand)] text-white px-3 py-1 rounded text-[12px] font-semibold hover:bg-[var(--bg-brand-hover)] transition-colors"
                                            >
                                                View <IoEyeOutline className="text-[14px] sm:text-[18px] mb-[1px]" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

export default Submission;
