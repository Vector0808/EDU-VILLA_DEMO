import React, { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import ADSidemenu from "./ADSidemenu";
import API from "../API/axiosConfig";
import { Loader2 } from "lucide-react";
 

const MarkAttendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0] 
  );

  // Fetch data from backend (centralized API)
  {
    /*} useEffect(() => {
    const fetchAttendance = async () => {
      const id = localStorage.getItem("teacher_Id")
      try {
       const res = await API.get(`/api/admin/teachers`);
setAttendanceData(Array.isArray(res.data) ? res.data : res.data.teachers || []);
      } catch (error) {
        console.error("Error fetching attendance:", error);

        // Dummy data fallback
        setAttendanceData([
          { id: 1, name: "Raihan Sir", status: "Present" },
          { id: 2, name: "Tauseef Sir", status: "Absent" },
          { id: 3, name: "Ghulam Sir", status: "Present" },
          { id: 4, name: "Wasim Sir", status: "Present" },
          { id: 5, name: "Farhan Sir", status: "Absent" },
          { id: 6, name: "Faizan Sir", status: "Present" },
          { id: 7, name: "Adil Sir", status: "Present" },
          { id: 8, name: "Nayab Sir", status: "Absent" },
          { id: 9, name: "Aquib Sir", status: "Absent" },
          { id: 10, name: "Saheb Sir", status: "Absent" },
        ]);
      }
    };

    fetchAttendance();
  }, []); {*/
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all teachers (base)
        const teacherRes = await API.get(`/api/admin/teachers`);
        const teacherList = Array.isArray(teacherRes.data)
          ? teacherRes.data
          : teacherRes.data.teachers || [];

        // Fetch attendance records for selected month/date
        const attendanceRes = await API.get(`/api/admin/get-attendance`, {
           params: { date: selectedDate },
        });

        const attendanceRecords = Array.isArray(attendanceRes.data)
          ? attendanceRes.data
          : [];

        // Merge both: add status if exists
        const merged = teacherList.map((teacher) => {
          const record = attendanceRecords.find((a) => a.id === teacher.id);
          return {
            ...teacher,
            status: record ? record.status : "", // blank if not marked yet
          };
        });

        setAttendanceData(merged);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [selectedDate]);

  {
    /*} const handleStatusChange = async (teacher_id, status) => {
  try {
    // Instant UI update
    setAttendanceData((prev) =>
      prev.map((item) =>
        item.id === teacher_id ? { ...item, status } : item
      )
    );

    // Prepare payload for backend
    const today = new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"
    const payload = {
      teacher_id,
      month: month || new Date().toLocaleString('default', { month: 'long' }), // Default to current month if none selected
      records: [
        {
          date: today,
          status
        }
      ]
    };
    
    console.log("Payload:", payload);
    // Send update
    await API.post(`/api/admin/mark-attendance`, payload);

  } catch (error) {
    console.error("Error updating attendance:", error);
  }
}; {*/
  }

  //----------
  const handleStatusChange = (teacher_id, status) => {
    setAttendanceData((prev) =>
      prev.map((item) => (item.id === teacher_id ? { ...item, status } : item))
    );
  };

  const handleSubmit = async () => {
      if (isSubmitting) return; // avoid double click
  setIsSubmitting(true);
    try {
      const payload = {
        date: selectedDate,
        attendance: attendanceData.map((t) => ({
          teacher_id: t.id,
          status: t.status || "Absent",
        })),
      };

      const res = await API.post("/api/admin/mark-attendance", payload, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.status === 201) {
        alert("✅ Attendance marked successfully!");
      } 
      
    } catch (error) {
      console.error("Error submitting attendance:", error);
      alert("Attendace already marked for this date.");
    }
     finally {
    setIsSubmitting(false);
  }
  };

  return (
    <div className="flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[#586734] sticky top-0 left-0">
        <ADSidemenu />
      </aside>

      <main className="overflow-x-auto w-full  h-screen bg-white">
        <div className="bg-[#F0EADC]  min-h-screen">
          {/* Title */}
          <div>
            <div className="flex justify-between items-center ]  mb-[10px]  ">
              <h1 className="text-4xl font-['Poppins'] font-semibold ml-[32px] mt-[10px] text-[#576238]">
                MARK ATTENDANCE
              </h1>
              <div className="flex items-center mt-[10px] ">
                <div className="bg-[#576238] text-white w-10 h-10 rounded-full flex items-center justify-center">
                  👤
                </div>
                <div className="text-sm ml-[15px] text-[#576238] mr-[15px]">
                  <div className="font-semibold">{admininfo?.name}</div>
                  <div className="text-xs">{admininfo?.email}</div>
                </div>
              </div>
            </div>
            <div className="border-b -mx-0.25 mb-[30px] mt-[16px] border-[#576238]"></div>

            <input
              type="date"
              className="border-2 border-[#B6B79E] ml-[30px] rounded-md mb-[19.5px] px-2 py-1 font-semibold font-['Poppins']"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />

            {/* Attendance Table */}
            <div className=" ml-[30px] pb-[30px] mr-[30px] ">
              <table className="w-full  text-center">
                <thead className="w-full">
                  <tr className="bg-[#576238] text-base font-semibold font-['Poppins'] capitalize text-white">
                    <th className="p-3 ">Serial No</th>
                    <th className="p-3 ">Name</th>
                    <th className="p-3 grid  ">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.map((teacher, index) => (
                    <tr key={teacher.id} className="">
                      <td className=" border border-[#CAC8B3] justify-start text-black text-2xl font-semibold font-['Poppins'] capitalize">
                        {index + 1}
                      </td>
                      <td className=" border border-[#CAC8B3] justify-start text-black text-2xl font-semibold font-['Poppins'] capitalize ">
                        {teacher.name}
                      </td>

                      <div className=" justify-center    grid grid-flow-col grid-cols-2 items-center ">
                        {/* ✅ Present Button in its own td with light green pad */}
                        <td className="border  grid-cols-1 border-[#CAC8B3] p-2">
                          <div className=" p-[2px] rounded-md ">
                            <button
                              onClick={() =>
                                handleStatusChange(teacher.id, "Present")
                              }
                              className={`w-24 h-8 p-2 bg-[#ACE184] rounded-[5px] inline-flex justify-center items-center gap-2 text-[#49B029] text-xs font-semibold font-['Poppins'] capitalize hover:bg-[#a7dc97] transition ${
                                teacher.status === "Present"
                                  ? "bg-[#ACE184] text-[#49B029]  "
                                  : "bg-[#CCCCCC] text-[#666666]"
                              }`}
                            >
                              <Check className="w-4 h-4" /> Present
                            </button>
                          </div>
                        </td>

                        {/* ❌ Absent Button in its own td with light red pad */}
                        <td className="border border-[#CAC8B3] p-2">
                          <div className=" p-[2px] rounded-md inline-block">
                            <button
                              onClick={() =>
                                handleStatusChange(teacher.id, "Absent")
                              }
                              className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition ${
                                teacher.status === "Absent"
                                  ? "bg-[#FF6669] text-[#990003]"
                                  : "bg-[#CCCCCC] text-[#666666]"
                              }`}
                            >
                              <X className="w-4 h-4" /> Absent
                            </button>
                          </div>
                        </td>
                      </div>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex justify-end mt-6 ">
               <button
  onClick={handleSubmit}
  disabled={isSubmitting}
  className={`h-10 px-6 bg-[#005596] rounded-md text-white text-lg font-semibold hover:bg-[#003e6e] transition flex items-center justify-center gap-2
    ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
>
  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
  {isSubmitting ? "Submitting..." : "Submit"}
</button>

              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MarkAttendance;
