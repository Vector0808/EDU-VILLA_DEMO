import React, { useCallback, useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";
import API from "../API/axiosConfig";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";
 

const MarkAttendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0] 
  );

  const fetchData = useCallback(async () => {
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
  }, [selectedDate]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    attendance: fetchData,
  });

  useEffect(() => {
    fetchData();
  }, [fetchData]);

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
        toast.success("Attendance marked successfully!");
      } 
      
    } catch (error) {
      console.error("Error submitting attendance:", error);
      toast.error(error.response?.data?.error || "Attendance already marked for this date.");
    }
     finally {
    setIsSubmitting(false);
  }
  };

  return (
    <div className="flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
        <ADSidemenu />
      </aside>

      <main className="overflow-x-auto w-full  h-screen bg-[var(--bg-app)]">
        <div className="bg-[var(--bg-app)] text-[var(--text-primary)]  min-h-screen">
          {/* Title */}
          <div>
            <div className="flex justify-between items-center ]  mb-[10px]  ">
              <h1 className="text-4xl font-['Poppins'] font-semibold ml-[32px] mt-[10px] text-[var(--text-brand)]">
                MARK ATTENDANCE
              </h1>
              <div className="flex items-center mt-[10px] gap-3">
                <ThemeToggle />
                <div className="bg-[var(--bg-brand-strong)] text-white w-10 h-10 rounded-full flex items-center justify-center">
                  👤
                </div>
                <div className="text-sm ml-[5px] text-[var(--text-brand)] mr-[15px]">
                  <div className="font-semibold">{admininfo?.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">{admininfo?.email}</div>
                </div>
              </div>
            </div>
            <div className="border-b -mx-0.25 mb-[30px] mt-[16px] border-[var(--border-brand)]"></div>

            <div className="flex items-center justify-between ml-[30px] mr-[30px] mb-[19.5px]">
              <input
                type="date"
                className="border-2 border-[var(--border-sage)] bg-[var(--bg-input-card)] text-[var(--text-primary)] rounded-md px-2 py-1 font-semibold font-['Poppins']"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
              <RefreshButton
                loading={isRefreshing("attendance")}
                onRefresh={() => refreshCard("attendance")}
                ariaLabel="Refresh Teacher Attendance"
              />
            </div>

            {/* Attendance Table */}
            <div className=" ml-[30px] pb-[30px] mr-[30px] ">
              <table className="w-full  text-center">
                <thead className="w-full">
                  <tr className="bg-[var(--bg-table-header)] text-base font-semibold font-['Poppins'] capitalize text-[var(--text-table-header)]">
                    <th className="p-3 ">Serial No</th>
                    <th className="p-3 ">Name</th>
                    <th className="p-3 grid  ">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.map((teacher, index) => (
                    <tr key={teacher.id} className="">
                      <td className=" border border-[var(--border-primary)] justify-start text-[var(--text-primary)] text-2xl font-semibold font-['Poppins'] capitalize">
                        {index + 1}
                      </td>
                      <td className=" border border-[var(--border-primary)] justify-start text-[var(--text-primary)] text-2xl font-semibold font-['Poppins'] capitalize ">
                        {teacher.name}
                      </td>

                      <div className=" justify-center    grid grid-flow-col grid-cols-2 items-center ">
                        {/* ✅ Present Button in its own td with light green pad */}
                        <td className="border  grid-cols-1 border-[var(--border-primary)] p-2">
                          <div className=" p-[2px] rounded-md ">
                            <button
                              onClick={() =>
                                handleStatusChange(teacher.id, "Present")
                              }
                              className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition ${
                                teacher.status === "Present"
                                  ? "bg-[var(--bg-present)] text-[var(--text-present)]"
                                  : "bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]"
                              }`}
                            >
                              <Check className="w-4 h-4" /> Present
                            </button>
                          </div>
                        </td>

                        {/* ❌ Absent Button in its own td with light red pad */}
                        <td className="border border-[var(--border-primary)] p-2">
                          <div className=" p-[2px] rounded-md inline-block">
                            <button
                              onClick={() =>
                                handleStatusChange(teacher.id, "Absent")
                              }
                              className={`w-24 h-8 p-2 rounded-[5px] inline-flex justify-center items-center gap-2 text-xs font-semibold font-['Poppins'] capitalize transition ${
                                teacher.status === "Absent"
                                  ? "bg-[var(--bg-absent)] text-[var(--text-absent)]"
                                  : "bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]"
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
  className={`h-10 px-6 bg-[var(--bg-btn-primary)] rounded-md text-white text-lg font-semibold hover:bg-[var(--bg-btn-primary-hover)] transition flex items-center justify-center gap-2
    ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
>
  {isSubmitting ? (
    <ActionButtonLoader variant="attendance" label="Submitting..." />
  ) : (
    "Submit"
  )}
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
