/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import API from "../API/axiosConfig";
import { Check, X, Loader2 } from "lucide-react";
import { FaRegCheckCircle } from "react-icons/fa";
import { IoIosCheckmarkCircle } from "react-icons/io";
import TSidemenu from "./TSidemenu";
import { useParams } from "react-router-dom";
import { set } from "date-fns";

const TeacherAttendance = () => {
  const { classname } = useParams();
  const [teacher, setTeacher] = useState({
    name: "",
    phone: "",
    email: "",
    photo: "",
  });
  const [students, setStudents] = useState([]);

  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [Class, setClass] = useState("");
  const [ClassName, setClassName] = useState("");
  const [section, setSection] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  useEffect(() => {
    const fetchStudents = async () => {
      //console.log("classname from params:", Class);

      if (!Class || !section) return;

      setLoading(true);
      try {
        const res = await API.get(
          `/api/teachers/class-students?classname=${ClassName}&section=${section}`
        );

        setStudents(res.data.students);
        if (!teacher?.name) {
          setTeacher(res.data.teacher);
        }
        //setTeacher(res.data.teacher); //commenting because of rerender issue

        // Initialize attendance for fetched students
        const initial = {};
        res.data.students.forEach((student) => {
          initial[student.id] = "none";
        });
        setAttendance(initial);
      } catch (err) {
        console.error("Error fetching students:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [Class, section]);

  //added this line for rerender issue
  useEffect(() => {
    const fetchTeacherOnce = async () => {
      try {
        const res = await API.get("/api/teachers/class-students", {
          params: { classname: "1", section: "A" }, // Any default, doesn't matter
        });

        setTeacher(res.data.teacher); // fetch teacher only once
      } catch (err) {
        console.error("Error fetching teacher:", err);
      }
    };

    fetchTeacherOnce();
  }, []); // runs only once

  //till here

  // ✅ Handle marking Present/Absent
  const handleAttendance = (id, status) => {
    setAttendance((prev) => ({
      ...prev,
      [id]: status,
    }));
  };
  // ✅ Submit attendance
  const handleSubmit = async () => {
    if (!Class || !selectedDate) {
      alert("Please select Class and Date before submitting!");
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    if (selectedDate !== today) {
      alert("Attendance can only be marked for today's date!");
      return;
    }

    const month = new Date(selectedDate).toLocaleString("default", {
      month: "long",
    });

    const attendanceArray = Object.entries(attendance).map(([id, status]) => ({
      student_id: Number(id),
      status,
    }));

    setIsSubmitting(true);
    try {
      const res = await API.post(
        "/api/teachers/submit-attendance",
        {
          class_id: Number(Class),
          section,
          date: selectedDate,
          month,
          attendance: attendanceArray,
        },

        {
          headers: { "Content-Type": "application/json" },
        }
      );

      alert(res.data.message || "Attendance submitted successfully!");
    } catch (err) {
      console.error("Failed to submit attendance:", err);
      alert("Attendance already submitted for the selected date.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // if (loading)
  //   return (
  //     <div className="p-6 flex justify-center items-center bg-[#f5eddd] w-full h-screen">
  //       Loading details...
  //     </div>
  //   );
  console.log("Attendance state:", attendance);

  return (
    <div className="flex w-auto h-screen">
      <TSidemenu />
 
      {/* 🖥️ Desktop View */}
      <main className="hidden md:block overflow-x-auto flex-1 w-full h-screen bg-white">
        <div className="bg-[#f5eddd] min-h-screen pb-[30px] text-gray-800">
          {/* Header */}
          <div className="flex flex-row gap-[30px]">
            <img
              src={teacher.photo || "/men.png"}
              className="w-[40px] h-[51px] mt-[9px] mb-[px] ml-[30px] object-cover rounded-full"
            />

            <div className="flex mt-[20px] gap-[30px]">
              <p className="text-sm text-black font-semibold font-['Poppins']">
                Name: {teacher.name}
              </p>
              <p className="text-sm text-black font-semibold font-['Poppins']">
                Ph No: {teacher.phone}
              </p>
              <p className="text-sm text-black font-semibold font-['Poppins']">
                Email: {teacher.email} 
              </p>
            </div>
          </div>

          <div className="border-b mb-[30px] mt-[6px] border-[#A3A68A]" />

          {/* Filters */}
          <div className="ml-[32px] mb-[19.5px] flex gap-4 items-center">
            <select
              className="border-2 border-[#B6B79E] px-1 py-1 font-semibold font-['Poppins']"
              value={Class}
              onChange={(e) => {
                const id = e.target.value;
                setClass(id);
                setClassName(`Class ${id.replace("class", "")}`);
              }}
            >
              <option value="">Select Class</option>
              {[...Array(12)].map((_, i) => (
                <option key={i} value={`${i + 1}`}>
                  Class {i + 1}
                </option>
              ))}
            </select>

            <select
              className="border-2 border-[#B6B79E] px-1 py-1 font-semibold font-['Poppins']"
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="">Select Section</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>

            <input
              type="date"
              className="border-2 border-[#B6B79E] px-2 py-1 font-semibold font-['Poppins']"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          {/* Table */}
          <div className="ml-[30px] pb-[30px] mr-[30px]">
            <table className="w-full text-center">
              <thead>
                <tr className="bg-[#576238] text-base font-semibold font-['Poppins'] text-white">
                  <th className="p-3">Roll No</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr key={student.id || index}>
                    <td className="border border-[#CAC8B3] text-black text-2xl font-semibold font-['Poppins']">
                      {index + 1}
                    </td>
                    <td className="border border-[#CAC8B3] text-black text-2xl font-semibold font-['Poppins']">
                      {student.name}
                    </td>
                    <td className="border border-[#CAC8B3] p-2">
                      <div className="flex justify-center gap-2">
                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold transition ${
                            attendance[student.id] === "present"
                              ? "bg-[#ACE184] text-[#49B029]"
                              : "bg-[#CCCCCC] text-[#666666]"
                          }`}
                          onClick={() =>
                            handleAttendance(student.id, "present")
                          }
                        >
                          <FaRegCheckCircle className="w-4 h-4" /> Present
                        </button>

                        <button
                          className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold transition ${
                            attendance[student.id] === "absent"
                              ? "bg-[#FF6669] text-[#990003]"
                              : "bg-[#CCCCCC] text-[#666666]"
                          }`}
                          onClick={() => handleAttendance(student.id, "absent")}
                        >
                          <X className="w-4 h-4" /> Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end mr-[30px]">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="h-10 px-4 bg-[#005596] rounded-lg inline-flex items-center gap-2 hover:bg-[#003e6e] text-white text-lg font-semibold font-['Inter'] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
              ) : (
                <>Submit <IoIosCheckmarkCircle /></>
              )}
            </button>
          </div>
        </div>
      </main>

      {/* 📱 Android View */}
      <main className="block md:hidden overflow-x-auto flex-1  h-screen bg-[#f5eddd] text-gray-800">
        {/* Header */}
        <div className="flex items-center mt-2 ml-2 mb-4">
          <img
            src={teacher.photo || "/men.png"}
            alt="Teacher"
            className="w-[64px] h-[84px] rounded-md object-cover"
          />
          <div className="ml-4 text-left">
            <p className="text-[#000] font-semibold text-xs font-[poppins]">
              Name: {teacher.name}
            </p>
            <p className="font-semibold font-[poppins] text-xs">
              Ph No: {teacher.phone}
            </p>
            <p className="font-semibold font-[poppins] break-all text-xs">
              Email: {teacher.email}
            </p>
          </div>
        </div>

        <div className="border border-[#A3A68A] -mx-4 mb-5"></div>

        {/* Filters */}
        <div className="flex   justify-right ml-[12px] mt-2 gap-2">
          <select
            className="border w-30 border-[#B6B79E] text-xs px-2 py-1 rounded font-semibold"
            value={Class}
            onChange={(e) => {
              const id = e.target.value;
              setClass(id);
              setClassName(`Class ${id.replace("class", "")}`);
            }}
          >
            <option>Classes</option>
            {[...Array(12)].map((_, i) => (
              <option key={i} value={`${i + 1}`}>
                Class {i + 1}
              </option>
            ))}
          </select> 
          <select
            className="border w-30 border-[#B6B79E] text-xs px-2 py-1 rounded font-semibold"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          >
            <option>Section</option>
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>
          <input
            type="date"
            className="border w-8 border-[#B6B79E] text-xs px-2 py-1 rounded font-semibold"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="mt-3 mx-3">
          <table className="w-full text-center">
            <thead>
              <tr className="bg-[#576238] text-white text-sm">
                <th className="p-2">Date</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id || index}>
                  <td className="border border-[#CAC8B3] text-black text-xs font-semibold font-['Poppins']">
                    {index + 1}. {student.name}
                  </td>
                  <td className="border border-[#CAC8B3] p-1">
                    <div className="flex justify-center gap-2">
                      <button
                        className={`w-8 h-8 p-1 rounded flex justify-center items-center ${
                          attendance[student.id] === "present"
                            ? "bg-[#ACE184] text-[#49B029]"
                            : "bg-[#CCCCCC] text-[#666666]"
                        }`}
                        onClick={() => handleAttendance(student.id, "present")}
                      >
                        <FaRegCheckCircle className="w-4 h-4" />
                      </button>
                      <button
                        className={`w-8 h-8 p-1 rounded flex justify-center items-center ${
                          attendance[student.id] === "absent"
                            ? "bg-[#FF6669] text-[#990003]"
                            : "bg-[#CCCCCC] text-[#666666]"
                        }`}
                        onClick={() => handleAttendance(student.id, "absent")}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Submit */}
        <div className="fixed bottom-2 right-3">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="h-10 px-4 bg-[#005596] rounded-lg flex items-center gap-2 hover:bg-[#003e6e] text-white text-sm font-semibold font-['Inter'] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
            ) : (
              <>Submit <IoIosCheckmarkCircle /></>
            )}
          </button>
        </div>
      </main>
    </div>
  );
};

export default TeacherAttendance;
