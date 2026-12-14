/* eslint-disable no-unused-vars */
import React, { useCallback, useEffect, useState, useRef } from "react";
import API from "../API/axiosConfig";
import { Link, useParams } from "react-router-dom";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";

const CheckInTattendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [month, setMonth] = useState("select month"); // default
  const { teacher_id } = useParams();
  const printRef = useRef();
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
  const fetchTeacherAttendance = useCallback(async () => {
    try {
      const res = await API.get(`/api/admin/teacher/attendance-lookup?month=${month}`);
      const mappedData = res.data.map((item) => ({
        name: item.teacher_name,
        present: item.present_days,
        absent: item.absent_days,
        percentage: parseFloat(item.percentage), // optional, to remove %
      }));
      setAttendanceData(mappedData);
    } catch (err) {
      console.error("Error fetching attendance data:", err);
      setAttendanceData([]);
    }
  }, [month]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    teacherAttendance: fetchTeacherAttendance,
  });

  useEffect(() => {
    fetchTeacherAttendance();
  }, [fetchTeacherAttendance]);

  const calculatePercentage = (present, absent) => {
    const total = present + absent;
    return total === 0 ? 0 : Math.round((present / total) * 100);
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
          className="bg-[var(--bg-app)] text-[var(--text-primary)]  min-h-screen print:p-0 print:bg-white "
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
              to={`/checkinteacher/${teacher_id}`}
              className="border  h-[36px] border-[var(--border-pill-gold)] text-[var(--text-primary)] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
            >
              TEACHERS
            </Link>
            <Link
              to={`/checkinsalary/${teacher_id}`}
              className="border border-[var(--border-pill-gold)] text-[var(--text-primary)] h-[36px] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
            >
              SALARY LOOKUP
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
              <option>Select month</option>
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
              loading={isRefreshing("teacherAttendance")}
              onRefresh={() => refreshCard("teacherAttendance")}
              ariaLabel="Refresh Teacher Attendance Lookup"
            />
          </div>

          {/* Attendance Table */}

          <div className="grid grid-cols-4 bg-[var(--bg-table-header)] text-[var(--text-table-header)]  text-lg font-bold font-['Poppins']   px-4 py-2 ml-[30px] mr-[30px] rounded">
            <div>STUDENT NAME</div>
            <div>PRESENT</div>
            <div>ABSENT</div>
            <div>PERCENTAGE</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y mr-[30px]  ml-[30px] divide-[var(--border-table)] bg-transparent">
            {attendanceData.map((item, index) => {
              // const percentage = item.percentage
              //     ? item.percentage
              //   : calculatePercentage(item.present, item.absent);
              return (
                <div
                  key={index}
                  className="grid grid-cols-4 px-4 py-2 items-center text-sm font-semibold"
                >
                  <div className=" text-[var(--text-primary)] text-lg font-semibold font-['Inter']">
                    {item.name}
                  </div>
                  <div className=" text-[var(--text-primary)] text-lg font-semibold font-['Inter']">
                    {item.present}
                  </div>
                  <div className=" text-[var(--text-primary)] text-lg font-semibold font-['Inter']">
                    {item.absent}
                  </div>
                  <div className=" text-[var(--text-primary)] text-lg font-semibold font-['Inter']">
                    {item.percentage}%
                  </div>
                </div>
              );
            })}
          </div>

          {/*}   <div className="overflow-x-auto bg-white rounded shadow border">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#3f5327] text-white">
            <tr>
              <th className="py-2 px-4 font-semibold">TEACHER NAME</th>
              <th className="py-2 px-4 font-semibold">PRESENT</th>
              <th className="py-2 px-4 font-semibold">ABSENT</th>
              <th className="py-2 px-4 font-semibold">PERCENTAGE</th>
            </tr>
          </thead>
          <tbody>
            {attendanceData.map((item, index) => {
              const percentage = item.percentage
                ? item.percentage
                : calculatePercentage(item.present, item.absent);
              return (
                <tr key={index} className="border-t">
                  <td className="py-2 px-4">{item.name}</td>
                  <td className="py-2 px-4">{item.present}</td>
                  <td className="py-2 px-4">{item.absent}</td>
                  <td className="py-2 px-4 font-bold">{percentage}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div> */}
        </div>
      </main>
    </div>
  );
};

export default CheckInTattendance;
