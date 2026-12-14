/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useState } from "react";
import API from "../API/axiosConfig";
import { Navigate, Link, useParams } from "react-router-dom"; // Adjust path if needed
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";
// teacher list component
const CheckInTeacher = () => {
  const [teachers, setTeachers] = useState([]);

  const { teacher_id } = useParams();
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));

  const fetchTeachers = useCallback(async () => {
    try {
      const res = await API.get("/api/admin/teachers/list"); // Replace with actual endpoint
      if (res.data && res.data.length > 0) {
        setTeachers(res.data);
      } else {
        setTeachers([]);
      }
    } catch (err) {
      console.error("Error loading teachers", err);
      setTeachers([]);
    }
  }, []);

  const { refreshCard, isRefreshing } = useCardRefresh({
    teachers: fetchTeachers,
  });

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers]);

  //const handleCheckIn = (id) => {
  //API.get(`/api/admin/teacher/list`)
  //.then(() => alert("Checked in successfully!"))
  //.catch(() => alert("Failed to check in!"));
  //};

  return (
    <div className="flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
        <ADSidemenu />
      </aside>
      <main className="overflow-x-auto w-[100vw]  h-screen bg-[var(--bg-app)]">
        <div className="bg-[var(--bg-app)] text-[var(--text-primary)] min-h-screen">
          {/* Header */}
          <div className="flex justify-between items-center mb-[16px]">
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

          <div className="border-b -mx-0.25 mb-[30px] border-[var(--border-brand)]"></div>

          {/* Top Buttons */}
          <div className="flex justify-between items-center px-[30px] gap-3 mb-6">
            <div className="flex gap-3 items-center">
              <Link
                to=""
                className="text-[var(--text-pill-gold)] inline-flex justify-center items-center gap-2 h-[36px] w-auto px-3.5 py-2 bg-[var(--bg-pill-gold)] rounded-[5px] font-bold"
              >
                TEACHERS
              </Link>
              <Link
                to={`/checkinsalary/${teacher_id}`}
                className="border border-[var(--border-pill-gold)] text-[var(--text-primary)] h-[36px] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
              >
                SALARY LOOKUP
              </Link>
              <Link
                to={`/checkintattendance/${teacher_id}`}
                className="border border-[var(--border-pill-gold)] text-[var(--text-primary)] h-[36px] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
              >
                Attendance LOOKUP
              </Link>
            </div>
            <RefreshButton
              loading={isRefreshing("teachers")}
              onRefresh={() => refreshCard("teachers")}
              ariaLabel="Refresh Teachers List"
            />
          </div>

          {/* Check In Table (2 columns) */}
          <div className="pl-[30px] grid grid-cols-2  mt-[30px]">
            {/* Left column */}
            <div className="space-y-3">
              {teachers
                .slice(0, Math.ceil(teachers.length / 2))
                .map((teacher) => (
                  <div
                    key={teacher.id}
                    className="flex jjustify-center gap-[100px] border-b-2  border-[var(--border-primary)] py-1 items-center"
                  >
                    <span className="font-bold h-[42px] w-[142px]">
                      {teacher.name}
                    </span>
                    <Link
                      to={`/mainteachercheckin/${teacher.id}`}
                      className="text-white  font-semibold font-['Poppins']  py-1  text-sm w-[100px] h-[32px] p-2 bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] rounded-[5px] inline-flex justify-center items-center gap-2"
                    >
                      Check in
                    </Link>
                  </div>
                ))}
            </div>

            {/* Right column */}
            <div className="space-y-3 gap-[100px]">
              {teachers.slice(Math.ceil(teachers.length / 2)).map((teacher) => (
                <div
                  key={teacher.id}
                  className="flex justify-center gap-[100px] border-b-2 border-[var(--border-primary)] py-1  items-center"
                >
                  <span className="font-bold h-[42px] w-[142px]">
                    {teacher.name}
                  </span>
                  <Link
                    to={`/mainteachercheckin/${teacher.id}`}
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

export default CheckInTeacher;
