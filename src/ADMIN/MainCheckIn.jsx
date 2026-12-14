/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useCallback, useEffect, useState } from "react";
import API from "../API/axiosConfig";
import { Link, useParams } from "react-router-dom";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";
import { toast } from "react-toastify";

const MainCheckIn = () => {
  const [students, setStudents] = useState([]);
  const { classname, Id, section } = useParams();
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));

  // Sample fallback data
  const fallbackStudents = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    name: `STUDENT ${i + 1}`,
  }));

  const fetchStudents = useCallback(async () => {
    try {
      const res = await API.get(
        `/api/admin/class/${classname}/section/${section}/students`
      );
      setStudents(res.data.length > 0 ? res.data : fallbackStudents);
    } catch (err) {
      console.warn("API failed, using fallback");
      setStudents(fallbackStudents);
    }
  }, [classname, section]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    students: fetchStudents,
  });

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleCheckIn = async (id) => {
    try {
      await API.post(`/api/students/${id}/checkin`);
      toast.success(`Checked in student ${id}`);
    } catch (err) {
      toast.error("Failed to check in");
    }
  };

  // Split into two columns
  const half = Math.ceil(students.length / 2);
  const column1 = students.slice(0, half);
  const column2 = students.slice(half);

  return (
    <div className="flex h-screen  ">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
        <ADSidemenu />
      </aside>

      <main className="overflow-x-auto w-[100vw]  h-screen bg-[var(--bg-app)]">
        <div className="bg-[var(--bg-app)] text-[var(--text-primary)]  min-h-screen ">
          {/* Header */}
          <div className="flex justify-between items-center ]  mb-[16px]  ">
            <h1 className="text-4xl font-semibold font-['Poppins'] ml-[48px] mt-[10px] text-[var(--text-brand)]">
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
          <div className="border-b -mx-0.25 mt-[10px] mb-[30px] border-[var(--border-brand)]"></div>
          {/* Top Buttons */}
          <div className="flex justify-between px-[30px] gap-3 mb-6 items-center">
            <div className="flex gap-3 items-center">
              <button className=" text-[var(--text-pill-gold)] inline-flex justify-center items-center gap-2 h-[36px] w-auto px-3.5 py-2 bg-[var(--bg-pill-gold)] rounded-[5px] font-bold">
                {" "}
                {classname}
                {section}
              </button>
              <Link
                to={`/checkinfee/${classname.replace(
                  " ",
                  ""
                )}/section/${section}`}
                className="border border-[var(--border-dark)] text-[var(--text-primary)] h-[36px] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
              >
                FEE LOOKUP
              </Link>
              <Link
                to={`/studentattendance/${classname.replace(
                  " ",
                  ""
                )}/section/${section}`}
                className="border border-[var(--border-dark)] text-[var(--text-primary)] h-[36px] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
              >
                Attendance LOOKUP
              </Link>
            </div>
            <RefreshButton
              loading={isRefreshing("students")}
              onRefresh={() => refreshCard("students")}
              ariaLabel="Refresh Students List"
            />
          </div>

          {/* Student List in Two Columns */}
          <div className=" pl-[30px] grid grid-cols-2  mt-[30px]">
            {/* Column 1 */}
            <div className="space-y">
              {column1.map((student) => (
                <div
                  key={student.id}
                  className="flex jjustify-center gap-[100px] border-b-2  border-[var(--border-primary)] py-1 items-center"
                >
                  <span className="font-bold h-[42px] w-[142px] ">
                    {student.name}
                  </span>
                  <Link
                    to={`/checkinclass/${student.id}`}
                    className="text-white  font-semibold font-['Poppins']  py-1  text-sm w-[100px] h-[32px] p-2 bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] rounded-[5px] inline-flex justify-center items-center gap-2"
                  >
                    Check in
                  </Link>
                </div>
              ))}
            </div>

            {/* Column 2 */}
            <div className="space-y- gap-[100px]">
              {column2.map((student) => (
                <div
                  key={student.id}
                  className="flex justify-center gap-[100px] border-b-2 border-[var(--border-primary)] py-1  items-center"
                >
                  <span className="font-bold h-[42px] w-[142px]">
                    {student.name}
                  </span>
                  <Link
                    to={`/checkinclass/${student.id}`}
                    className="text-white  font-semibold font-['Poppins']  py-1  text-sm w-[100px] h-[32px] p-2 bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] rounded-[5px] inline-flex justify-center items-center gap-2"
                  >
                    Check in
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainCheckIn;
