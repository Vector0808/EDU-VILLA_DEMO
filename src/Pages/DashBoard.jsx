// src/components/DashBoard.jsx
import React, { useCallback, useEffect, useState } from "react";
import API from "../API/axiosConfig";
import Sidemenu from "./Sidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";
import { useAuth } from "../Context/AuthProvider";

const DashBoard = () => {
  const { user } = useAuth();
  const [student, setStudent] = useState({
    name: "",
    phone: "",
    rollNo: "",
    class: "",
    photo: "/men.png",

    personalInfo: {
      email: "",
      DateOfBirth: "",
      AdmissionNo: "",
      Gender: "",
      IDMark: "",
      BloodGroup: "",
    },
    address: {
      Village: "",
      PO: "",
      PS: "",
      PIN: "",
      District: "",
      State: "",
    },
  });

  // eslint-disable-next-line no-unused-vars
  const [loading, setLoading] = useState(false);

  const fetchStudent = useCallback(async () => {
    const id = user?.student_Id ?? localStorage.getItem("student_Id");
    if (!id) return;
    try {
      const res = await API.get(`/api/student/${id}`);
      setStudent(res.data);
    } catch (err) {
      console.error("Failed to fetch student:", err);
    }
  }, [user]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    personalInfo: fetchStudent,
    address: fetchStudent,
  });

  useEffect(() => {
    fetchStudent();
  }, [fetchStudent]);

  // if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="flex w-auto h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      <Sidemenu />

      {/* ===== Desktop Layout ===== */}
      <main className="hidden sm:block flex-1 overflow-x-auto">
        <div className="min-h-screen pb-[30px]">
          <div className="flex flex-row justify-between items-center pr-8">
            <div className="flex flex-row gap-[30px]">
              <img
                src={student.photo || "/men.png"}
                alt="Student"
                className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
              />
              <div className="flex mt-[30px] gap-[30px]">
                <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                  Name: {student.name}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                  Class: {student.classname || student.class_id}
                </p> 
                <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                  Roll No: {student.rollNo}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold font-[Poppins]">
                  Ph No: {student.phone}
                </p>
              </div> 
            </div>
            <ThemeToggle className="mt-3" />
          </div>

          <div className="border-b sm:mt-[5.7px] font-[Poppins] mb-[30px] border-[var(--border-divider)]" />

          {/* Personal Info */}
          <section className="rounded-[10px] border border-[var(--border-brand)] mx-[30px] mb-6">
            <h3 className="bg-[var(--bg-brand-strong)] px-4 py-2 rounded-t text-white text-xl font-semibold flex items-center justify-between gap-2">
              <span>Personal Information</span>
              <RefreshButton
                loading={isRefreshing("personalInfo")}
                onRefresh={() => refreshCard("personalInfo")}
                ariaLabel="Refresh Personal Information"
              />
            </h3>
            <dl className="divide-y divide-[var(--border-brand)]">
              {Object.entries(student.personalInfo).map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[15%_85%] px-4 py-2 relative"
                >
                  <span className="absolute left-[15%] border-l border-[var(--border-brand)] h-full" />
                  <dt className="pr-4 text-[var(--text-primary)] text-base font-semibold capitalize">
                    {k.replace(/([A-Z])/g, " $1")}:
                  </dt>
                  <dd className="pl-4 text-[var(--text-warm-accent)] text-xl font-semibold capitalize">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Address */}
          <section className="rounded-[10px] border border-[var(--border-brand)] mx-[30px]">
            <h3 className="bg-[var(--bg-brand-strong)] px-4 py-2 rounded-t text-white text-xl font-semibold flex items-center justify-between gap-2">
              <span>Address</span>
              <RefreshButton
                loading={isRefreshing("address")}
                onRefresh={() => refreshCard("address")}
                ariaLabel="Refresh Address"
              />
            </h3>
            <dl className="divide-y divide-[var(--border-brand)]">
              {Object.entries(student.address).map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[10%_90%] px-4 py-2 relative"
                >
                  <span className="absolute left-[10%] border-l border-[var(--border-brand)] h-full" />
                  <dt className="pr-4 text-[var(--text-primary)] text-base font-semibold capitalize">
                    {k.replace(/([A-Z])/g, " $1")}:
                  </dt>
                  <dd className="pl-4 text-[var(--text-warm-accent)] text-xl font-semibold capitalize">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>

      {/* ===== Android Layout ===== */}
      <main className="block sm:hidden flex-1 bg-[var(--bg-app)]  overflow-y-auto">
        <div className="flex items-start justify-between mb-[10px] mt-[22px] px-3">
          <div className="flex items-start flex-1 min-w-0">
            <img
              src={student.photo || "/men.png"}
              alt="Student"
              className="w-[64px] h-[84px] rounded-full object-cover"
            />
            <div className="ml-[20px] space-y-1 flex-1 min-w-0">
              <div className="flex items-start w-full">
                <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Name :</span>
                <span className="flex-1 min-w-0 font-semibold text-xs font-[Poppins] text-[var(--text-primary)] truncate">{student.name}</span>
              </div>
              <div className="flex items-start">
                <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Class :</span>
                <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.classname || student.class_id}</span>
              </div>
              <div className="flex items-start">
                <span className="w-[52px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Roll No :</span>
                <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.rollNo}</span>
              </div>
              <div className="flex items-start">
                <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Ph No :</span>
                <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.phone}</span>
              </div>
              {student.email && (
                <div className="flex items-start">
                  <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Email :</span>
                  <span className="flex-1 min-w-0 font-semibold text-xs font-[Poppins] text-[var(--text-primary)] truncate">{student.email}</span>
                </div>
              )}
            </div>
          </div>
          <ThemeToggle className="ml-2" />
        </div>

        <div className="border-b mb-[30px] border-[var(--border-divider)]" />

        {/* Personal Info */}
     <div className="px-3">
         <section className="rounded-lg border border-[var(--border-brand)] mb-4 ">
          <h3 className="bg-[var(--bg-brand-strong)] text-white text-lg font-semibold px-3 py-2 rounded-t flex items-center justify-between gap-2">
            <span>Personal Information</span>
            <RefreshButton
              loading={isRefreshing("personalInfo")}
              onRefresh={() => refreshCard("personalInfo")}
              ariaLabel="Refresh Personal Information"
            />
          </h3>
          <dl className="divide-y divide-[var(--border-brand)]">
            {Object.entries(student.personalInfo).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[45%_55%] px-3 py-2">
                <dt className="text-[var(--text-primary)] text-sm font-semibold capitalize">
                  {k.replace(/([A-Z])/g, " $1")}:
                </dt>
                <dd className="text-[var(--text-warm-accent)] text-sm break-words font-semibold capitalize">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </section>
     </div>

        {/* Address */}
      <div className="px-3">
          <section className="rounded-lg border border-[var(--border-brand)]">
          <h3 className="bg-[var(--bg-brand-strong)] text-white text-lg font-semibold px-3 py-2 rounded-t flex items-center justify-between gap-2">
            <span>Address</span>
            <RefreshButton
              loading={isRefreshing("address")}
              onRefresh={() => refreshCard("address")}
              ariaLabel="Refresh Address"
            />
          </h3>
          <dl className="divide-y divide-[var(--border-brand)]">
            {Object.entries(student.address).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[45%_55%] px-3 py-2">
                <dt className="text-[var(--text-primary)] text-sm font-semibold capitalize">
                  {k.replace(/([A-Z])/g, " $1")}:
                </dt>
                <dd className="text-[var(--text-warm-accent)] text-sm font-semibold capitalize">
                  {v}
                </dd>
              </div> 
            ))}
          </dl>
        </section>
      </div>
      </main>
    </div>
  );
};

export default DashBoard;
