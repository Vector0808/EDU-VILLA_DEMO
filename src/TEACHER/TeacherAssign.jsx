/* eslint-disable no-empty */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useRef } from "react";
import API from "../API/axiosConfig"; // centralized axios instance
import Group from "../assets/Group.png";
import { IoIosCheckmarkCircle } from "react-icons/io";
import TSidemenu from "./TSidemenu";
import { Trash2, Download, ChevronDown, ChevronUp, Search, Loader2 } from "lucide-react";
import { FaMicrophone, FaVideo, FaFilePdf, FaTrash } from "react-icons/fa";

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
      className="h-full w-full object-contain bg-black rounded-[10px]"
    />
  );
};

const TeacherAssign = () => {
  const [classSelected, setClassSelected] = useState("Class 1");
  const [classId, setClassId] = useState(3);
  const [sectionSelected, setSectionSelected] = useState(""); // default section
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Recording states
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileType, setFileType] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingType, setRecordingType] = useState(null);

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const cancelRecordingRef = useRef(false);

  const [assignments, setAssignments] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [editText, setEditText] = useState("");
  const [teacher, setteacher] = useState(null);

  useEffect(() => {
    fetchAssignments();
  }, [classSelected, sectionSelected]);

  const fetchAssignments = async () => {
    try {
      const parsed = parseClassId(classSelected);
      const classIdToSend = parsed ?? classSelected; // fallback if parse fails
      const res = await API.get(
        `/api/teachers/assignments/view?classId=${classIdToSend}&section=${sectionSelected}`,
      );
      console.log("Assignments fetched:", res.data);
      setAssignments(res.data || []);
    } catch (error) {
      console.error("Fetch error:", error);
      setAssignments([]);
    }
  };

  useEffect(() => {
    const fetchTeacherProfile = async () => {
      try {
        const res = await API.get("/api/teachers/profile"); // your backend route
        // console.log("Teacher profile:", res.data);
        setteacher(res.data);
      } catch (error) {
        console.error("Error fetching teacher profile:", error);
      }
    };

    fetchTeacherProfile();
  }, []);

  const [sections, setSections] = useState([]);

  useEffect(() => {
    if (classSelected) fetchSections();
  }, [classSelected]);

  const parseClassId = (value) => {
    if (!value) return null;
    // find first number sequence
    const m = (value || "").match(/\d+/);
    return m ? parseInt(m[0], 10) : null;
  };
  const fetchSections = async () => {
    try {
      const parsed = parseClassId(classSelected);
      if (!parsed) {
        console.warn("Invalid classSelected:", classSelected);
        setSections([]);
        setSectionSelected("");
        return;
      }

      const res = await API.get(`/api/teachers/sections?classId=${parsed}`);
      const secs = res.data || [];
      setSections(secs);
      setSectionSelected(secs[0] || "");
    } catch (err) {
      console.error("Error fetching sections", err);
      setSections([]);
      setSectionSelected("");
    }
  };

  const handleDelete = async (id) => {
    await API.delete(`/api/teachers/delete/assignment/${id}`);
    fetchAssignments();
  };

  const handleEdit = async (id, newdesc) => {
    await API.put(`/api/teachers/edit/assignment/${id}`, {
      description: newdesc,
    });
    fetchAssignments();
  };

  const handleClassClick = (cls) => setClassSelected(cls);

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
      const constraints = type === "video" ? { video: true, audio: true } : { audio: true };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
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

        const mimeType = mediaRecorder.mimeType || (type === "video" ? "video/webm" : "audio/webm");
        const blob = new Blob(chunksRef.current, { type: mimeType });
        const ext = type === "video" ? "mp4" : "mp3";
        const fileObj = new File([blob], `recording.${ext}`, { type: blob.type });

        setFile(fileObj);
        setPreviewUrl(URL.createObjectURL(blob));
        setFileType(type);
        setRecordingType(null);

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
          streamRef.current = null;
        }
      };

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
      try { mediaRecorderRef.current.requestData(); } catch (e) {}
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
    if (!title || !subject || !sectionSelected) {
      alert("Please fill Title, Subject, and Section.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subject", subject);
    formData.append("description", description);
    formData.append("classname", classSelected);
    formData.append("section", sectionSelected); // <-- new
    if (file) formData.append("file", file);

    try {
      setUploading(true);
      const res = await API.post("/api/teachers/assign-work", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(res.data.message || "Assignment submitted!");
      setTitle("");
      setSubject("");
      setDescription("");
      setFile(null);
      setPreviewUrl(null);
      setFileType(null);
      setUploading(false);
    } catch (error) {
      console.error("Submit error:", error);
      alert("Assignment submission failed.");
      setUploading(false);
    }
  };

  const filteredAssignments = assignments.filter((a) =>
    a.subject.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <>
      {/* ================= DESKTOP VIEW (unchanged, just wrapped) ================= */}
      <div className="hidden md:block">
        <div className="flex h-auto">
          <TSidemenu />

          <main className="overflow-x-auto flex-1  h-screen bg-white">
            <div className="bg-[#F0EADC] min-h-screen   pb-[30px] text-gray-800">
              <div>
                {/* Header */}

                <div className="flex flex-row gap-[30px]  ">
                  <img
                    src={teacher?.photo || "/men.png"}
                    className="w-[40px] h-[51px] mt-[9px]  ml-[30px] object-cover rounded-full"
                  />

                  <div className="flex mt-[20px] gap-[30px] ">
                    <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
                      Name: {teacher?.fullName}
                    </p>

                    <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
                      Ph No: {teacher?.mobile}
                    </p>
                    <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
                      Email: {teacher?.email}
                    </p>
                  </div>
                </div>
                <div className="border-b -mx-0.25 mb-[30px] mt-[6px] border-[#A3A68A]"></div>

                {/* Title */}
                <div className=" w-[1215px] h-14 bg-[#D3DABE]  mx-[15px] rounded-[5px] gap-[2.5px] border-b-[3px] border-[#576238] flex items-center justify-center ">
                  <img src="/assign.svg" alt="" className="w-6 h-6  " />
                  <p className="text-center justify-start text-black text-2xl font-semibold font-['Inter'] capitalize">
                    Assignment
                  </p>
                </div>

                {/* Body */}
                <div className="flex ml-[15px] ">
                  {/* Sidebar */}
                  <div className="bg-transparent  mt-[20px]  mr-[20px] rounded">
                    <h2 className="w-36  rounded-[5px]  outline-1 outline-offset-[-1px] outline-[#576238] inline-flex justify-center items-center text-center  mb-[20px]  text-black text-2xl font-semibold font-['Inter'] capitalize">
                      CLASSES
                    </h2>
                    <ul className="space-y-[15px]">
                      {Array.from({ length: 12 }).map((_, i) => {
                        const cls = `Class ${i + 1}`;
                        return (
                          <li
                            key={cls}
                            onClick={() => handleClassClick(cls)}
                            className={` w-36 rounded-[5px] border-r-[3px] border-black  gap-2 cursor-pointer px-2 py-1 flex items-center   text-center  text-black text-2xl font-semibold font-['Inter'] capitalize ${
                              classSelected === cls ? "bg-[#D3DABE]" : ""
                            }`}
                          >
                            <div>
                              <img
                                src={Group}
                                alt=""
                                className="w-5 h-5"
                              />{" "}
                            </div>{" "}
                            {cls}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Assignment Form (DESKTOP) */}
                  <div className="flex flex-col border w-[1050px] h-auto pb-[20px] border-[#576238] rounded-[10px] mt-[20px] ">
                    {/* Two-column layout */}
                    <div className="flex ">
                      {/* Left side: Title + Subject + Textarea + Submit */}
                      <div className="flex flex-col gap-[30px]">
                        {/* Title & Subject */}
                        <div className="flex gap-4 mt-[55px] pl-[15px]">
                          <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Title"
                            className="h-[40px] w-[120px] px-2 bg-[#D3DABE] rounded-[10px] 
                     text-black text-xl font-semibold font-['Clash_Display'] 
                     placeholder:text-center placeholder:align-middle"
                          />
                          <input
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            placeholder="Subject"
                            className="h-[40px] w-[120px] px-2 bg-[#D3DABE] rounded-[10px] 
                     text-black text-xl font-semibold font-['Clash_Display'] 
                     placeholder:text-center placeholder:align-middle"
                          />

                          <select
                            value={sectionSelected}
                            onChange={(e) => setSectionSelected(e.target.value)}
                            className="h-[40px] w-[120px] px-2 bg-[#D3DABE] rounded-[10px]"
                          >
                            {sections.map((sec) => (
                              <option key={sec} value={sec}>
                                {sec}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="ml-[15px]">
                          {/* Assignment textarea */}
                          <textarea
                            rows={2}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Assignment"
                            className="w-112 h-48 bg-[#D3DABE] rounded-[10px] p-2 
                     text-black text-xl font-semibold font-['Clash_Display'] 
                     placeholder:text-center placeholder:align-bottom "
                          ></textarea>
                        </div>

                        {/* Submit button */}
                        <button
                          onClick={handleSubmit}
                          disabled={uploading}
                          className="w-36 mt-[20px] h-12 flex justify-center bg-[#005596] rounded-[10px] items-center ml-[15px] disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                          <span className="justify-center flex items-center gap-[8px] text-white text-xl font-semibold font-['Inter'] leading-loose">
                            {uploading && !file ? (
                              <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
                            ) : (
                              <>Submit <IoIosCheckmarkCircle /></>
                            )}
                          </span>
                        </button>
                      </div>

                      {/* Right side: File Upload + Upload button */}
                      <div className="flex flex-col justify-start gap-2 px-[15px]">
                        {/* Desktop Media Box */}
                        <div className="border-2 border-dashed w-106 h-48 mt-[55px] border-[#576238] bg-white rounded-[10px] flex items-center justify-center text-[#576238] relative overflow-hidden">
                          {recordingType === "video" ? (
                            <LiveVideo stream={streamRef.current} />
                          ) : previewUrl ? (
                            fileType === "video" ? (
                              <video src={previewUrl} controls playsInline className="h-full w-full object-contain bg-black rounded-[10px]" />
                            ) : fileType === "audio" ? (
                              <audio src={previewUrl} controls className="w-full max-w-sm px-4" />
                            ) : (
                              <div className="flex flex-col items-center">
                                <FaFilePdf className="text-4xl text-gray-400 mb-2" />
                                <span className="text-gray-600 font-medium text-center break-all px-4 text-sm">
                                  {file?.name}
                                </span>
                              </div>
                            )
                          ) : recordingType === "audio" ? (
                            <div className="flex flex-col items-center text-red-500 animate-pulse">
                              <FaMicrophone className="text-4xl mb-2" />
                              <span className="font-bold text-sm">Recording Audio...</span>
                            </div>
                          ) : (
                            <span className="text-lg font-semibold">Preview 📎</span>
                          )}
                        </div>
                        
                        {/* Desktop Buttons */}
                        <div className="flex flex-wrap justify-center gap-2">
                          {!isRecording && !file && (
                            <>
                              <button onClick={() => startRecording("audio")} className="bg-[#576238] hover:bg-[#4d5738] text-white px-3 py-1.5 rounded-[5px] text-sm font-semibold flex items-center gap-1 transition-colors">
                                Voice <FaMicrophone />
                              </button>
                              <button onClick={() => startRecording("video")} className="bg-[#576238] hover:bg-[#4d5738] text-white px-3 py-1.5 rounded-[5px] text-sm font-semibold flex items-center gap-1 transition-colors">
                                Video <FaVideo />
                              </button>
                              <label className="bg-[#576238] hover:bg-[#4d5738] cursor-pointer text-white px-3 py-1.5 rounded-[5px] text-sm font-semibold flex items-center gap-1 transition-colors">
                                File <FaFilePdf />
                                <input type="file" className="hidden" onChange={handleFileChange} />
                              </label>
                            </>
                          )}
                          {isRecording && (
                            <>
                              <button onClick={stopRecording} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-[5px] text-sm font-semibold flex items-center gap-1 transition-colors">
                                {recordingType === "audio" ? "Save Voice" : "Save Video"} <FaMicrophone />
                              </button>
                              <button onClick={cancelRecording} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-[5px] text-sm font-semibold flex items-center gap-1 transition-colors">
                                Cancel <FaTrash />
                              </button>
                            </>
                          )}
                          {file && !isRecording && (
                            <button onClick={deleteRecording} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-[5px] text-sm font-semibold flex items-center gap-1 transition-colors">
                              Remove <FaTrash />
                            </button>
                          )}
                        </div>

                        {/* Upload button */}
                        <button
                          onClick={handleSubmit}
                          className={`bg-[#005596] w-106 h-10 mt-[15px] rounded-[10px] hover:bg-[#23608e] text-white text-xl font-semibold font-['Inter'] leading-loose inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed`}
                          disabled={uploading}
                        >
                          {uploading && file ? (
                            <><Loader2 className="w-5 h-5 animate-spin" /> Uploading...</>
                          ) : (
                            <>Upload <img src="/Upload.png" alt="upload" className="w-5 h-5" /></>
                          )}
                        </button>

                        <div className="flex items-center gap-2 mt-4 mb-2 bg-white rounded-md border border-gray-300 px-3 py-2 w-full">
                          <Search className="text-gray-500 w-5 h-5" />
                          <input
                            type="text"
                            placeholder="Search by subject..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="outline-none w-full text-gray-700 font-medium"
                          />
                        </div>

                        {/* Existing Assignments List */}
                        <div className="max-h-[300px] overflow-y-auto space-y-3 mt-3 pr-2">
                          {filteredAssignments.length === 0 ? (
                            <p className="text-gray-500 text-sm italic">
                              No assignments found.
                            </p>
                          ) : (
                            filteredAssignments.map((a) => (
                              <div
                                key={a.id}
                                className="border border-gray-300 bg-white rounded-xl shadow-sm hover:shadow-md transition-all"
                              >
                                {/* Header row */}
                                <div
                                  className="flex justify-between items-center p-3 cursor-pointer"
                                  onClick={() => toggleExpand(a.id)}
                                >
                                  <div>
                                    <p className="font-semibold text-[#005596] text-lg">
                                      {a.subject}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                      {a.title} — {a.section}
                                    </p>
                                  </div>

                                  <div className="flex gap-3 items-center">
                                    {/* ✅ Sky Blue Download Button */}
                                    {a.file_path && (
                                      <a
                                        href={`https://erp-backend-2-rajv.onrender.com/static/uploads/academic/${a.file_path
                                          .split("/")
                                          .pop()}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="bg-[#005596]  hover:bg-[#004080] text-white text-sm px-3 py-1.5 rounded-md flex items-center gap-1"
                                      >
                                        <Download className="w-4 h-4 " />{" "}
                                        Download
                                      </a>
                                    )}

                                    {/* 🗑️ Delete Icon */}
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(a.id);
                                      }}
                                      className="hover:text-red-800"
                                    >
                                      <Trash2 className="w-5 h-5" />
                                    </button>

                                    {/* ⬇️ Expand / Collapse */}
                                    {expandedId === a.id ? (
                                      <ChevronUp className="text-gray-500 w-5 h-5" />
                                    ) : (
                                      <ChevronDown className="text-gray-500 w-5 h-5" />
                                    )}
                                  </div>
                                </div>

                                {/* Expanded content */}
                                {expandedId === a.id && (
                                  <div className="bg-gray-50 px-4 pb-3">
                                    <p
                                      contentEditable
                                      suppressContentEditableWarning
                                      onBlur={(e) =>
                                        handleEdit(a.id, e.target.textContent)
                                      }
                                      className="text-gray-700 text-sm border border-gray-300 rounded-md p-2 bg-white"
                                    >
                                      {a.description}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1">
                                      Created on: {a.created_at}
                                    </p>
                                  </div>
                                )}
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* end body */}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* ================= ANDROID / MOBILE VIEW (NEW) ================= */}
      <div className="md:hidden">
        <div className="flex min-h-screen bg-[#F0EADC]">
          <div className="h-screen sticky top-0 flex-shrink-0">
            <TSidemenu />
          </div>

          <main className=" flex-1 h-screen overflow-y-auto px-2 py-2 overflow-x-hidden">
            <div className="bg-[#F0EADC]  pb- text-gray-800 ">
              {/* Header – stacked, tight */}
              {/* Header */}
              <div className="flex items-center mb-4">
                <img
                  src={teacher?.photo || "/men.png"}
                  alt="Teacher"
                  className="w-[64px] h-[84px] rounded-md object-cover"
                />
                <div className="ml-4 text-left ">
                  <p className="text-[#000] font-semibold font-[poppins] text-xs">
                    Name: {teacher?.fullName}
                  </p> 
                  <p className="font-semibold text-[#000] font-[poppins] text-xs">
                    Ph No: {teacher?.mobile}
                  </p>
                  <p className="font-semibold text-[#000] font-[poppins] break-all text-xs">
                    Email: {teacher?.email}
                  </p>
                </div>
              </div>

              <div className="border  -mx-3   mb-[15px] border-[#A3A68A]" />

              {/* Assignment title bar */}
              <div className="w-auto   h-12 bg-[#D3DABE]  rounded-[5px] border-b-[3px] border-[#576238] flex items-center justify-center mb-3">
                <img src="/assign.svg" alt="" className="w-5  h-5 mr-2" />
                <p className="text-black text-lg font-semibold font-['Inter'] capitalize">
                  Assignment
                </p>
              </div>

              {/* Main content – classes column + form */}
              <div className="flex   gap-3">
                {/* Classes column – small like screenshot */}
                <div className="">
                  <h2 className="w-15 rounded-[5px] outline outline-[#576238] flex justify-center items-center text-center mb-2 text-black text-xs font-semibold font-['Inter']">
                    Classes
                  </h2>
                  <ul className="space-y-1.5">
                    {Array.from({ length: 12 }).map((_, i) => {
                      const cls = `Class ${i + 1}`;
                      return (
                        <li
                          key={cls}
                          onClick={() => handleClassClick(cls)}
                          className={` rounded-[5px] border-r-[3px] border-black gap-1 cursor-pointer px-1 py-1 flex items-center text-center  font-semibold font-['Inter'] ${
                            classSelected === cls ? "bg-[#D3DABE]" : ""
                          }`}
                        >
                          <img src={Group} alt="" className="w-4 h-4 mr-1" />
                          {i + 1}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Right side – Android card */}
                <div className="flex-1 flex flex-col min-w-0 gap-3">
                  {/* Top inputs */}
                  <div className="space-y-1">
                    <div className="flex gap-1">
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Title"
                        className="h-9 w-[30px] flex-1 px-2 bg-[#D3DABE] rounded-[10px] text-black text-xs font-semibold font-['Clash_Display'] placeholder:text-center"
                      />
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Subject"
                        className="h-9 w-[30px] flex-1 px-2 bg-[#D3DABE] rounded-[10px] text-black text-xs font-semibold font-['Clash_Display'] placeholder:text-center"
                      />
                    </div>

                    <select
                      value={sectionSelected}
                      onChange={(e) => setSectionSelected(e.target.value)}
                      className="h-9 w-full px-2 bg-[#D3DABE] rounded-[10px] text-xs"
                    >
                      {sections.map((sec) => (
                        <option
                          key={sec}
                          value={sec}
                          className="bg-transparent w-auto"
                        >
                          {sec}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Assignment box */}
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Assignment"
                    className="w-full bg-[#D3DABE] rounded-[10px] p-2 text-black text-xs font-semibold font-['Clash_Display'] placeholder:text-center"
                  />

                  {/* Submit */}
                  <button
                    onClick={handleSubmit}
                    className={`bg-[#005596] w-full h-9 rounded-[10px] hover:bg-[#23608e] text-white text-sm font-semibold font-['Inter'] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed`}
                    disabled={uploading}
                  >
                    {uploading && !file ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
                    ) : (
                      <>Submit <IoIosCheckmarkCircle /></>
                    )}
                  </button>

                  {/* Mobile Upload Area */}
                  <div className="border-2 border-dashed w-full h-32 border-[#576238] rounded-[10px] flex items-center justify-center text-[#576238] text-xs font-semibold bg-[#F0EADC] relative overflow-hidden">
                    {recordingType === "video" ? (
                      <LiveVideo stream={streamRef.current} />
                    ) : previewUrl ? (
                      fileType === "video" ? (
                        <video src={previewUrl} controls playsInline className="h-full w-full object-contain bg-black rounded-[10px]" />
                      ) : fileType === "audio" ? (
                        <audio src={previewUrl} controls className="w-full px-2" />
                      ) : (
                        <div className="flex flex-col items-center">
                          <FaFilePdf className="text-2xl text-gray-400 mb-1" />
                          <span className="text-gray-600 font-medium text-center break-all px-2 text-xs">
                            {file?.name}
                          </span>
                        </div>
                      )
                    ) : recordingType === "audio" ? (
                      <div className="flex flex-col items-center text-red-500 animate-pulse">
                        <FaMicrophone className="text-2xl mb-1" />
                        <span className="font-bold text-xs">Recording...</span>
                      </div>
                    ) : (
                      <span className="text-sm font-semibold">Preview</span>
                    )}
                  </div>
                  
                  {/* Mobile Buttons */}
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {!isRecording && !file && (
                      <>
                        <button onClick={() => startRecording("audio")} className="bg-[#576238] hover:bg-[#4d5738] text-white px-2 py-1 rounded-[5px] text-[10px] font-semibold flex items-center gap-1 transition-colors">
                          Voice <FaMicrophone />
                        </button>
                        <button onClick={() => startRecording("video")} className="bg-[#576238] hover:bg-[#4d5738] text-white px-2 py-1 rounded-[5px] text-[10px] font-semibold flex items-center gap-1 transition-colors">
                          Video <FaVideo />
                        </button>
                        <label className="bg-[#576238] hover:bg-[#4d5738] cursor-pointer text-white px-2 py-1 rounded-[5px] text-[10px] font-semibold flex items-center gap-1 transition-colors">
                          File <FaFilePdf />
                          <input type="file" className="hidden" onChange={handleFileChange} />
                        </label>
                      </>
                    )}
                    {isRecording && (
                      <>
                        <button onClick={stopRecording} className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded-[5px] text-[10px] font-semibold flex items-center gap-1 transition-colors">
                          {recordingType === "audio" ? "Save Voice" : "Save Video"} <FaMicrophone />
                        </button>
                        <button onClick={cancelRecording} className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded-[5px] text-[10px] font-semibold flex items-center gap-1 transition-colors">
                          Cancel <FaTrash />
                        </button>
                      </>
                    )}
                    {file && !isRecording && (
                      <button onClick={deleteRecording} className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded-[5px] text-[10px] font-semibold flex items-center gap-1 transition-colors">
                        Remove <FaTrash />
                      </button>
                    )}
                  </div>

                  <button
                    onClick={handleSubmit}
                    className={`bg-[#005596] w-full h-9 rounded-[10px] hover:bg-[#23608e] text-white text-sm font-semibold font-['Inter'] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed`}
                    disabled={uploading}
                  >
                    {uploading && file ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Uploading...</>
                    ) : (
                      <>Upload <img src="/Upload.png" alt="upload" className="w-4 h-4" /></>
                    )}
                  </button>

                  {/* Search */}
                  <div className="flex items-center gap-2 mt-1 bg-white rounded-md border border-gray-300 px-3 py-1.5 w-full">
                    <Search className="text-gray-500 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search by subject..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="outline-none w-full text-[11px] text-gray-700 font-medium"
                    />
                  </div>

                  {/* Assignment list – scrollable */}
                  <div className="max-h-64 overflow-y-auto space-y-2 pr-1 w-auto pb-2 mt-1">
                    {filteredAssignments.length === 0 ? (
                      <p className="text-gray-500 text-xs italic">
                        No assignments found.
                      </p>
                    ) : (
                      filteredAssignments.map((a) => (
                        <div
                          key={a.id}
                          className="border border-gray-300 bg-white rounded-lg shadow-sm"
                        >
                          <div
                            className="flex justify-between items-center p-2 cursor-pointer"
                            onClick={() => toggleExpand(a.id)}
                          >
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-[#005596] truncate text-sm">
                                {a.subject}
                              </p>
                              <p className="text-[11px]  break-words line-clamp-2 text-gray-600">
                                {a.title} — {a.section}
                              </p>
                            </div>
                            <div className="flex gap-2 items-center">
                              {a.file_path && (
                                <a
                                  href={`http://127.0.0.1:5000/download/${a.file_path
                                    .split("/")
                                    .pop()}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="bg-[#005596] hover:bg-[#004080] text-white text-[10px] px-2 py-1 rounded flex items-center gap-1"
                                >
                                  <Download className="w-3 h-3" /> Download
                                </a>
                              )}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDelete(a.id);
                                }}
                                className="hover:text-red-800"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                              {expandedId === a.id ? (
                                <ChevronUp className="text-gray-500 w-4 h-4" />
                              ) : (
                                <ChevronDown className="text-gray-500 w-4 h-4" />
                              )}
                            </div>
                          </div>

                          {expandedId === a.id && (
                            <div className="bg-gray-50 px-3 pb-2">
                              <p
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={(e) =>
                                  handleEdit(a.id, e.target.textContent)
                                }
                                className="text-gray-700 text-[11px] border border-gray-300 rounded-md p-2 bg-white"
                              >
                                {a.description}
                              </p>
                              <p className="text-[10px] text-gray-400 mt-1">
                                Created on: {a.created_at}
                              </p>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default TeacherAssign;
