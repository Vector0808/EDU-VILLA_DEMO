/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useRef } from "react";
import API from "../API/axiosConfig";
import Sidemenu from "./Sidemenu";
import { FaPlus, FaMicrophone, FaVideo, FaFilePdf, FaPaperPlane, FaDownload } from 'react-icons/fa';

const mockStudent = {
  name: "Raihan Raza",
  phone: "9556842525",
  class: "IX",
  rollNo: "01",
};

const mockAssignments = [
  { subject: 'English', title: 'Essay Writing', description: '1. Write an essay on our beloved Prophet Muhammad(PBUH) in 100 words.' },
  { subject: 'History', title: 'Home Work', description: '1. Write aal question answers from the chapter 1 task no, 3 and read the passages.' },
  { subject: 'Maths', title: 'PDF Assignment', download_url: '#' },
  { subject: 'Arabic', title: 'PDF Assignment', download_url: '#' },
];

const LiveVideo = ({ stream }) => {
  const videoRef = useRef(null);
  
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <video 
      ref={videoRef} 
      autoPlay 
      muted 
      playsInline 
      className="max-h-[300px] w-full object-contain bg-black rounded" 
    />
  );
};

const Assignment = () => {
  const useMock = false;
  const [student, setStudent] = useState({
    id: "",
    name: "",
    phone: "",
    class: "",
    rollNo: "",
  });
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Submission States
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileType, setFileType] = useState(null); // 'audio', 'video', 'file'
  const [isRecording, setIsRecording] = useState(false);
  const [recordingType, setRecordingType] = useState(null); // 'audio', 'video'

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  useEffect(() => {
    if (useMock) {
      setTimeout(() => {
        setStudent(mockStudent);
        setAssignments(mockAssignments);
        setLoading(false);
      }, 400);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const assignmentsRes = await API.get("/api/student/homework", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        setAssignments(assignmentsRes.data);
        setStudent(assignmentsRes.data.student || mockStudent);
        setAssignments(assignmentsRes.data.assignments || mockAssignments);
      } catch (err) {
        console.error("Error fetching:", err);
        setStudent(mockStudent);
        setAssignments(mockAssignments);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [useMock]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const startRecording = async (type) => {
    try {
      const constraints = type === 'video' ? { video: true, audio: true } : { audio: true };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const mimeType = mediaRecorder.mimeType || (type === 'video' ? 'video/webm' : 'audio/webm');
        const blob = new Blob(chunksRef.current, { type: mimeType });
        
        // Backend only allows 'pdf', 'mp3', 'wav', 'mp4', 'mov'. We use mp4 for video and mp3 for audio.
        const ext = type === 'video' ? "mp4" : "mp3";
        const fileObj = new File([blob], `recording.${ext}`, { type: blob.type });
        setFile(fileObj);
        setPreviewUrl(URL.createObjectURL(blob));
        setFileType(type);
        setRecordingType(null);
        
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      };

      // Request data every 250ms to ensure chunks are collected
      mediaRecorder.start(250);
      setIsRecording(true);
      setRecordingType(type);
      setFile(null);
      setPreviewUrl(null);
      setFileType(type);

    } catch (err) {
      console.error("Error accessing media devices.", err);
      alert("Could not access camera or microphone. Please allow permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      // Request final data before stopping
      try {
        mediaRecorderRef.current.requestData();
      } catch (e) {
        console.error("Error requesting data:", e);
      }
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setFileType('file');
      setIsRecording(false);
      setRecordingType(null);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please record audio/video or select a file to submit.");
      return;
    }
    
    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append('file', file);
      formData.append('student_name', student.name || '');
      
      // Append student_id if available (using localStorage or student object)
      const studentId = student.id || localStorage.getItem('user_id') || localStorage.getItem('student_id');
      if (studentId) {
        formData.append('student_id', studentId);
      }
      
      // assignment_id is optional as per backend
      
      await API.post("/api/student/upload-homework", formData, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem("token")}` 
        },
      });
      alert("Homework submitted successfully!");
      setFile(null);
      setPreviewUrl(null);
      setFileType(null);
    } catch (err) {
      console.error("Error submitting homework:", err);
      alert("Failed to submit homework.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#EBE5D9] flex items-center justify-center">
        <div className="text-gray-700 font-bold">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#EBE5D9] font-['Poppins',sans-serif] overflow-hidden">
      <Sidemenu />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto w-full">
        {/* Header Information */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 mb-8">
          <div className="flex flex-col items-center">
            <div className="relative w-[85px] h-[85px] rounded-full border border-gray-500 bg-[#EBE5D9] flex items-center justify-center p-1">
              <div className="w-full h-full bg-white rounded-full overflow-hidden border border-gray-200">
                <img src={student.photo || "https://api.dicebear.com/7.x/avataaars/svg?seed=Student1&backgroundColor=ffffff"} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-[26px] h-[26px] rounded-full border border-gray-400 bg-white flex items-center justify-center shadow-sm cursor-pointer hover:bg-gray-50 text-gray-500 font-light">
                 <FaPlus className="text-[10px]" />
              </div>
            </div>
            <div className="mt-2 w-16 h-2 bg-white rounded-full shadow-sm"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-24 gap-y-3 md:gap-y-6 text-black font-bold text-[14px] sm:text-[16px] text-center md:text-left mt-2 md:mt-4">
             <div>Name : {student.name || 'Raihan Raza'}</div>
             <div>Roll no : {student.rollNo || '01'}</div>
             <div>Class : {student.class || 'IX'}</div>
             <div>Ph No: {student.phone || '9556842525'}</div>
          </div>
        </div>

        <div className="border-b border-[#A3A68A] mb-8" />

        <div className="max-w-5xl mx-auto">
          <h1 className="text-[28px] sm:text-[32px] font-bold text-black mb-6 uppercase">
            ASSIGNMENT
          </h1>

          {/* Assignment Section */}
          <div className="bg-white border border-gray-400 rounded overflow-hidden mb-8 shadow-sm">
             <div className="bg-[#C8D1B7] px-6 py-3 border-b border-gray-400">
               <h2 className="text-[18px] font-bold text-black uppercase">ASSIGNMENT</h2>
             </div>
             
             <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
               {assignments.map((a, index) => (
                 <div key={index} className="bg-white border border-gray-200 shadow-sm rounded flex flex-col overflow-hidden min-h-[140px]">
                   <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
                     <span className="font-bold text-black text-[14px]">{a.subject}</span>
                     <span className="font-bold text-black text-[14px]">{a.title}</span>
                   </div>
                   
                   {a.description ? (
                     <div className="px-4 py-4 flex-1">
                       <p className="text-[13px] text-black font-semibold leading-relaxed">
                         {a.description}
                       </p>
                     </div>
                   ) : (
                     <div className="flex-1 flex flex-col justify-end">
                       <button onClick={() => a.download_url && window.open(`http://192.168.1.5:5000${a.download_url}`, '_blank')} className="bg-[#0A5699] text-white w-full py-3 font-semibold text-[13px] flex items-center justify-center gap-2 hover:bg-[#08457a] transition-colors mt-4">
                          Download <FaDownload className="text-sm" />
                       </button>
                     </div>
                   )}
                 </div>
               ))}
             </div>
          </div>

          {/* Submission Section */}
          <div className="bg-[#F0F0F0] border border-gray-400 rounded overflow-hidden shadow-sm">
             <div className="bg-[#C8D1B7] px-6 py-3 border-b border-gray-400">
               <h2 className="text-[18px] font-bold text-black uppercase">SUBMISSION</h2>
             </div>
             
             <div className="p-6 sm:p-8 flex flex-col items-center">
                <div className="w-full max-w-2xl bg-white rounded border border-gray-200 min-h-[180px] p-4 flex items-center justify-center mb-6 relative">
                   {recordingType === 'video' ? (
                      <LiveVideo stream={streamRef.current} />
                   ) : previewUrl ? (
                     fileType === 'video' ? (
                       <video src={previewUrl} controls playsInline className="max-h-[300px] w-full object-contain bg-black rounded" />
                     ) : fileType === 'audio' ? (
                       <audio src={previewUrl} controls className="w-full max-w-md" />
                     ) : (
                       <div className="flex flex-col items-center">
                         <FaFilePdf className="text-6xl text-gray-400 mb-4" />
                         <span className="text-gray-600 font-medium text-center break-all">{file?.name}</span>
                       </div>
                     )
                   ) : recordingType === 'audio' ? (
                     <div className="flex flex-col items-center text-red-500 animate-pulse">
                        <FaMicrophone className="text-5xl mb-2" />
                        <span className="font-bold">Recording Audio...</span>
                     </div>
                   ) : (
                     <span className="text-gray-300 font-bold text-[18px]">Preview</span>
                   )}
                </div>
                
                <div className="flex flex-wrap justify-center gap-3 mb-4">
                   <button 
                     onClick={() => isRecording && recordingType === 'audio' ? stopRecording() : startRecording('audio')}
                     disabled={isRecording && recordingType === 'video'}
                     className={`${isRecording && recordingType === 'audio' ? 'bg-red-600 hover:bg-red-700' : 'bg-[#5F6B45] hover:bg-[#4d5738]'} disabled:opacity-50 text-white px-5 py-2 rounded text-[13px] font-semibold flex items-center gap-2 transition-colors shadow-sm`}
                   >
                     {isRecording && recordingType === 'audio' ? 'Stop Voice' : 'Voice'} <FaMicrophone />
                   </button>
                   <button 
                     onClick={() => isRecording && recordingType === 'video' ? stopRecording() : startRecording('video')}
                     disabled={isRecording && recordingType === 'audio'}
                     className={`${isRecording && recordingType === 'video' ? 'bg-red-600 hover:bg-red-700' : 'bg-[#5F6B45] hover:bg-[#4d5738]'} disabled:opacity-50 text-white px-5 py-2 rounded text-[13px] font-semibold flex items-center gap-2 transition-colors shadow-sm`}
                   >
                     {isRecording && recordingType === 'video' ? 'Stop Video' : 'Video'} <FaVideo />
                   </button>
                   <label className={`bg-[#5F6B45] text-white px-5 py-2 rounded text-[13px] font-semibold flex items-center gap-2 hover:bg-[#4d5738] transition-colors shadow-sm ${isRecording ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
                     File <FaFilePdf />
                     <input type="file" className="hidden" onChange={handleFileChange} disabled={isRecording} />
                   </label>
                </div>
                
                <button 
                  onClick={handleSubmit} 
                  disabled={submitting || isRecording || !file} 
                  className="bg-[#0A5699] text-white px-10 py-2.5 rounded text-[14px] font-semibold flex items-center gap-2 hover:bg-[#08457a] disabled:opacity-50 transition-colors shadow-sm w-full sm:w-auto justify-center sm:min-w-[250px]"
                >
                   {submitting ? 'Submitting...' : 'Send To Homework'} <FaPaperPlane />
                </button>
             </div>
          </div>
        </div>
        
        <div className="pb-10"></div>
      </main>
    </div>
  );
};

export default Assignment;

