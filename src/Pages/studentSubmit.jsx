import React, { useEffect, useState, useRef } from "react";
import API from "../API/axiosConfig";
import Sidemenu from "./Sidemenu";
import {
  FaMicrophone,
  FaVideo,
  FaFilePdf,
  FaPaperPlane,
  FaTrash,
} from "react-icons/fa";

const mockStudent = {
  name: "Raihan Raza",
  phone: "9556842525",
  class: "IX",
  rollNo: "01", 
};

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
      className="h-full w-full object-contain bg-black rounded"
    />
  );
};

const StudentSubmit = () => {
  const useMock = false;
  const [student, setStudent] = useState({
    id: "",
    name: "",
    phone: "",
    class: "",
    rollNo: "",
  });
  const [, setLoading] = useState(false);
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
  const cancelRecordingRef = useRef(false);

  // Teachers State
  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState("");

  useEffect(() => {
    if (useMock) {
      setTimeout(() => {
        setStudent(mockStudent);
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

        setStudent(assignmentsRes.data.student || mockStudent);
      } catch (err) {
        console.error("Error fetching:", err);
        setStudent(mockStudent);
      } finally {
        setLoading(false);
      }

      try {
        const teacherRes = await API.get("/api/teachers", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const fetchedTeachers = teacherRes.data.teachers || teacherRes.data || [];
        setTeachers(
          fetchedTeachers.length > 0
            ? fetchedTeachers
            : [
                { id: "d1", name: "Raihan Raza (Dummy)" },
                { id: "d2", name: "Tausif (Dummy)" },
              ]
        );
      } catch (err) {
        console.error("Error fetching teachers:", err);
        // Fallback dummy teachers so UI can be tested
        setTeachers([
          { id: "d1", name: "Raihan Raza (Dummy)" },
          { id: "d2", name: "Tausif (Dummy)" },
        ]);
      }
    };
    fetchData();
  }, [useMock]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const startRecording = async (type) => {
    try {
      const constraints =
        type === "video" ? { video: true, audio: true } : { audio: true };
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
        if (cancelRecordingRef.current) {
          cancelRecordingRef.current = false;
          setIsRecording(false);
          setRecordingType(null);
          if (streamRef.current) {
            streamRef.current.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
          }
          return;
        }

        const mimeType =
          mediaRecorder.mimeType ||
          (type === "video" ? "video/webm" : "audio/webm");
        const blob = new Blob(chunksRef.current, { type: mimeType });

        // Backend only allows 'pdf', 'mp3', 'wav', 'mp4', 'mov'. We use mp4 for video and mp3 for audio.
        const ext = type === "video" ? "mp4" : "mp3";
        const fileObj = new File([blob], `recording.${ext}`, {
          type: blob.type,
        });
        setFile(fileObj);
        setPreviewUrl(URL.createObjectURL(blob));
        setFileType(type);
        setRecordingType(null);

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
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

  const cancelRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      cancelRecordingRef.current = true;
      mediaRecorderRef.current.stop();
    }
  };

  const deleteRecording = () => {
    setFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setFileType(null);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setFileType("file");
      setIsRecording(false);
      setRecordingType(null);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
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
      formData.append("file", file);
      formData.append("student_name", student.name || "");

      // Append student_id if available (using localStorage or student object)
      const studentId =
        student.id ||
        localStorage.getItem("user_id") ||
        localStorage.getItem("student_id");
      if (studentId) {
        formData.append("student_id", studentId);
      }
      if (selectedTeacher) {
        formData.append("teacher_id", selectedTeacher);
      }

      // assignment_id is optional as per backend

      await API.post("/api/student/upload-homework", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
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

  return (
    <div className="flex h-screen bg-[#EBE5D9] font-['Poppins',sans-serif] overflow-hidden">
      <Sidemenu />

      <main className="flex-1 overflow-y-auto w-full bg-[#EBE5D9]">
        {/* Header */}
        <div className="hidden sm:flex flex-row gap-[30px]">
          <img
            src={student.photo || "/men.png"}
            alt="Student"
            className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
          />
          <div className="flex mt-[30px] gap-[30px]">
            <p className="text-black text-sm font-semibold font-[Poppins]">
              Name: {student.name}
            </p>
            <p className="text-black text-sm font-semibold font-[Poppins]">
              Class: {student.class || student.class_id}
            </p>
            <p className="text-black text-sm font-semibold font-[Poppins]">
              Roll No: {student.rollNo}
            </p>
            <p className="text-black text-sm font-semibold font-[Poppins]">
              Ph No: {student.phone}
            </p>
          </div>
        </div>

        <div className="sm:hidden flex items-start mb-[10px] mt-[22px] px-3">
          <img
            src={student.photo || "/men.png"}
            alt="Student"
            className="w-[64px] h-[84px] rounded-full"
          />
          <div className="ml-[20px] space-y-1">
            <div className="flex items-start w-full">
              <span className="w-[50px] font-semibold text-xs font-[Poppins] text-black">Name :</span>
              <span className="flex-1 min-w-0 font-semibold text-xs font-[Poppins] text-black truncate">{student.name}</span>
            </div>
            <div className="flex items-start">
              <span className="w-[50px] font-semibold text-xs font-[Poppins] text-black">Class :</span>
              <span className="font-semibold text-xs font-[Poppins] text-black">{student.class || student.class_id}</span>
            </div>
            <div className="flex items-start">
              <span className="w-[52px] font-semibold text-xs font-[Poppins] text-black">Roll No :</span>
              <span className="font-semibold text-xs font-[Poppins] text-black">{student.rollNo}</span>
            </div>
            <div className="flex items-start">
              <span className="w-[50px] font-semibold text-xs font-[Poppins] text-black">Ph No :</span>
              <span className="font-semibold text-xs font-[Poppins] text-black">{student.phone}</span>
            </div>
          </div>
        </div> 

        <div className="border sm:mt-[5.7px] mb-[10px] border-[#A3A68A]" />

        <div className="w-full lg:w-[1110px] lg:max-w-none mx-auto px-[10px] sm:px-6 lg:px-0">
          <h1 className="text-[28px] sm:text-[32px] font-[poppins] font-semibold text-black mb-6 uppercase">
            SUBMIT ASSIGNMENT
          </h1> 

          {/* Submission Section */}
          <div className="bg-[#F0F0F0] border border-gray-400 rounded overflow-hidden shadow-sm lg:h-[450px] flex flex-col">
            <div className="bg-[#C8D1B7] px-6 py-3 border-b border-gray-400">
              <h2 className="text-[18px] font-[poppins] font-semibold text-black uppercase">
                SUBMISSION
              </h2>
            </div>

            <div className="p-6 sm:p-8 flex flex-col items-center flex-1 overflow-y-auto">
              <div className="w-full max-w-2xl bg-white rounded border border-gray-200 h-[220px] p-2 flex items-center justify-center mb-4 relative overflow-hidden">
                {recordingType === "video" ? (
                  <LiveVideo stream={streamRef.current} />
                ) : previewUrl ? (
                  fileType === "video" ? (
                    <video
                      src={previewUrl}
                      controls
                      playsInline
                      className="h-full w-full object-contain bg-black rounded"
                    />
                  ) : fileType === "audio" ? (
                    <audio
                      src={previewUrl}
                      controls
                      className="w-full max-w-md"
                    />
                  ) : (
                    <div className="flex flex-col items-center">
                      <FaFilePdf className="text-6xl text-gray-400 mb-4" />
                      <span className="text-gray-600 font-medium text-center break-all">
                        {file?.name}
                      </span>
                    </div>
                  )
                ) : recordingType === "audio" ? (
                  <div className="flex flex-col items-center text-red-500 animate-pulse">
                    <FaMicrophone className="text-5xl mb-2" />
                    <span className="font-bold">Recording Audio...</span>
                  </div>
                ) : (
                  <span className="text-gray-300 font-bold text-[18px]">
                    Preview
                  </span>
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-3 mb-4">
                {!isRecording && !file && (
                  <>
                    <button
                      onClick={() => startRecording("audio")}
                      className="bg-[#5F6B45] hover:bg-[#4d5738] text-white px-5 py-2 rounded text-[13px] font-semibold flex items-center gap-2 transition-colors shadow-sm"
                    >
                      Voice <FaMicrophone />
                    </button>
                    <button
                      onClick={() => startRecording("video")}
                      className="bg-[#5F6B45] hover:bg-[#4d5738] text-white px-5 py-2 rounded text-[13px] font-semibold flex items-center gap-2 transition-colors shadow-sm"
                    >
                      Video <FaVideo />
                    </button>
                    <label className="bg-[#5F6B45] hover:bg-[#4d5738] cursor-pointer text-white px-5 py-2 rounded text-[13px] font-semibold flex items-center gap-2 transition-colors shadow-sm">
                      File <FaFilePdf />
                      <input
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                    </label>
                  </>
                )}

                {isRecording && (
                  <>
                    <button
                      onClick={stopRecording}
                      className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded text-[13px] font-semibold flex items-center gap-2 transition-colors shadow-sm"
                    >
                      {recordingType === "audio" ? "Save Voice" : "Save Video"} <FaMicrophone />
                    </button>
                    <button
                      onClick={cancelRecording}
                      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded text-[13px] font-semibold flex items-center gap-2 transition-colors shadow-sm"
                    >
                      Cancel <FaTrash />
                    </button>
                  </>
                )}

                {file && !isRecording && (
                  <button
                    onClick={deleteRecording}
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded text-[13px] font-semibold flex items-center gap-2 transition-colors shadow-sm"
                  >
                    Remove File/Recording <FaTrash />
                  </button>
                )}
              </div>

              <div className="w-full sm:w-auto mb-4 flex justify-center">
                <select
                  className="w-full sm:min-w-[250px] border border-emerald-900 p-2.5 rounded text-[14px] font-[poppins] outline-none "
                  value={selectedTeacher}
                  onChange={(e) => setSelectedTeacher(e.target.value)}
                >
                  <option value="">Select Teacher</option>
                  {teachers &&
                    teachers.map((t, i) => (
                      <option key={i} value={t.id || t._id}>
                        {t.name || t.fullName || t.teacher_name || `Teacher ${t.id}`}
                      </option>
                    ))}
                </select>
              </div>

              <button
                onClick={handleSubmit}
                disabled={submitting || isRecording || !file}
                className="bg-[#0A5699] text-white px-10 py-2.5 rounded text-[14px] font-semibold flex items-center gap-2 hover:bg-[#08457a] disabled:opacity-50 transition-colors shadow-sm w-full sm:w-auto justify-center sm:min-w-[250px]"
              >
                {submitting ? "Submitting..." : "Send To Homework"}{" "}
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </div>

        <div className="pb-10"></div>
      </main>
    </div>
  );
};

export default StudentSubmit;
