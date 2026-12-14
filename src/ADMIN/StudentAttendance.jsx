/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useRef, useEffect, useState } from "react";
import API from "../API/axiosConfig"; //  Axios
import { Link, useParams } from "react-router";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";
const CheckInattendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
  const [month, setMonth] = useState("select month");
  const [studentData, setStudentData] = useState(null);
  const { classname, section } = useParams();
  const printRef = useRef();
  const fetchAttendance = useCallback(async () => {
    try {
      const res = await API.get(
        `/api/admin/attendance/${classname.toLowerCase()}/${section.toLowerCase()}/${month}`
      );
      const data = res.data;
      setStudentData(data);
    } catch (err) {
      console.error("Error fetching student attendance:", err);
    }
  }, [classname, month, section]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    studentAttendance: fetchAttendance,
  });

  console.log("student ", studentData);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);
  useEffect(() => {
    if (studentData) {
      setAttendanceData(studentData);
    } else {
      setAttendanceData([]);
    }
  }, [studentData]);

  console.log(attendanceData);

  // eslint-disable-next-line no-unused-vars
  const getPercentage = (present, absent) => {
    const total = present + absent;
    return total === 0 ? 0 : Math.round((present / total) * 100);
  };

  // eslint-disable-next-line no-unused-vars
  const getColor = (percentage) => {
    if (percentage >= 80) return "text-green-600 font-bold";
    if (percentage >= 60) return "text-yellow-600 font-bold";
    return "text-red-600 font-bold";
  };

  const handlePrint = () => {
    const printContents = printRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload(); // ensures React re-renders after restoring
  };

  return (
    <div className="flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0 print:hidden ">
        <ADSidemenu />
      </aside>

      <main className="overflow-x-auto w-[100vw]  h-screen bg-[var(--bg-app)]">
        <div
          ref={printRef}
          className="bg-[var(--bg-app)] text-[var(--text-primary)]  min-h-screen print:p-0 print:bg-white"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-[16px] print:hidden ">
            <h1 className="text-4xl font-semibold ml-[48px] mt-[10px] font-['Poppins'] text-[var(--text-brand)]">
              CHECK IN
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
          <div className="border-b mb-[30px] border-[var(--border-brand)]"></div>

          {/* Controls */}
          <div className="flex gap-3 mb-[30px] ml-[30px] items-center print:hidden">
            <Link
              to={`/maincheckin/${classname}/section/${section}`}
              className="border border-[var(--border-dark)] text-[var(--text-primary)] h-[36px] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
            >
              {classname}
              {section}
            </Link>
            <Link
              to={`/checkinfee/${classname.replace()}/section/${section}`}
              className="border border-[var(--border-dark)] text-[var(--text-primary)] h-[36px] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
            >
              FEE LOOKUP
            </Link>
            <button className="text-[var(--text-pill-gold)] flex justify-center items-center gap-2 h-[36px] w-auto px-3.5 py-2 bg-[var(--bg-pill-gold)] rounded-[5px] font-bold">
              Attendance LOOKUP
            </button>

            <button
              onClick={handlePrint}
              className="ml-auto bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] text-white mr-[30px] h-[43px] w-[91px] justify-center text-lg font-['Poppins'] capitalize rounded font-semibold"
            >
              <span className="w-4 h-5 relative overflow-hidden">🖨️</span> Print
            </button>
          </div>
          <div className="flex items-center justify-between ml-[28px] mr-[30px] mb-[19.5px] print:hidden">
            <select
              className="border-2 border-[var(--border-sage)] bg-[var(--bg-input-card)] text-[var(--text-primary)] px-1 py-1 font-semibold font-['Poppins']"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >
              <option>Select Month</option>
              <option>January</option>
              <option>February</option>
              <option>March</option>
              <option>April</option>
              <option>May</option>
              <option>June</option>
              <option>July</option>
              <option>August</option>
              <option>September</option>
              <option>October</option>
              <option>November</option>
              <option>December</option>
            </select>
            <RefreshButton
              loading={isRefreshing("studentAttendance")}
              onRefresh={() => refreshCard("studentAttendance")}
              ariaLabel="Refresh Student Attendance Lookup"
            />
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-4 bg-[var(--bg-table-header)] text-[var(--text-table-header)]  text-lg font-bold font-['Poppins']   px-4 py-2 ml-[30px] mr-[30px] rounded">
            <div>STUDENT NAME</div>
            <div>PRESENT</div>
            <div>ABSENT</div>
            <div>PERCENTAGE</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y mr-[30px]  ml-[30px] divide-[var(--border-table)] bg-transparent">
            {attendanceData?.map((student) => {
              //const percentage = getPercentage(student.present, student.absent);
              return (
                <div
                  key={student.id}
                  className="grid grid-cols-4 px-4 py-2 items-center text-sm font-semibold"
                >
                  <div className=" text-[var(--text-primary)] text-lg font-semibold font-['Inter']">
                    {student.name}
                  </div>
                  <div className=" text-[var(--text-primary)] text-lg font-semibold font-['Inter']">
                    {student.present}
                  </div>
                  <div className=" text-[var(--text-primary)] text-lg font-semibold font-['Inter']">
                    {student.absent}
                  </div>
                  <div className=" text-[var(--text-primary)] text-lg font-semibold font-['Inter']">
                    {student.percentage}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CheckInattendance;
