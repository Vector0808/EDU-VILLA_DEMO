import React, { useCallback, useEffect, useState } from "react";
import API from "../API/axiosConfig";
import TSidemenu from "./TSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";

const TeacherDetails = () => {
  const [teacher, setTeacher] = useState({
    name: "",
    phone: "",
    email: "",
    personalInfo: {
      DateOfBirth: "",
      Gender: "",
      IDMark: "",
      BloodGroup: "",
      Phone: "",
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

  const fetchTeacher = useCallback(async () => {
    const id = localStorage.getItem("teacher_Id");
    if (!id) return;
    try {
      const res = await API.get(`/api/teachers/dashboard/${id}`);
      setTeacher(res.data);
    } catch (err) {
      console.error("Failed to fetch teacher:", err);
    }
  }, []);

  const { refreshCard, isRefreshing } = useCardRefresh({
    personalInfo: fetchTeacher,
    address: fetchTeacher,
  });

  useEffect(() => {
    fetchTeacher();
  }, [fetchTeacher]);

  // if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="flex w-auto h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      <TSidemenu />
 
      {/* ===== Desktop Layout ===== */}
      <main className="hidden sm:block flex-1  overflow-x-auto">
        <div className="min-h-screen pb-[30px]">
          <div className="flex flex-row justify-between items-center pr-8">
            <div className="flex flex-row gap-[30px]">
              <img
                src={teacher.photo || "/men.png"}
                alt="Teacher"
                className="w-[40px] h-[51px] mt-[9px] ml-[30px] object-cover rounded-full"
              />
              <div className="flex mt-[20px] gap-[30px]">
                <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                  Name: {teacher.name} 
                </p>
                <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                  Ph No: {teacher.phone}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                  Email: {teacher.email}
                </p>
              </div>
            </div>
            <ThemeToggle className="mt-2" />
          </div>

          <div className="border-b mt-[6px] mb-[30px] border-[var(--border-divider)]" />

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
              {Object.entries(teacher.personalInfo).map(([k, v]) => (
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
              {Object.entries(teacher.address).map(([k, v]) => (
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
      <main className="block sm:hidden flex-1  bg-[var(--bg-app)] px-2 py-2 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <img
              src={teacher.photo || "/men.png"}
              alt="Teacher"
              className="w-[64px] h-[84px] rounded-md object-cover"
            />
            <div className="ml-4 text-left">
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] text-xs">
                Name: {teacher.name}
              </p>
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] text-xs">
                Ph No: {teacher.phone}
              </p>
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] break-all text-xs">
                Email: {teacher.email}
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        <div className="border border-[var(--border-divider)] -mx-3 mb-[15px]"></div>

        {/* Personal Info (compact) */}
        <section className="rounded-lg border border-[var(--border-brand)] mb-4">
          <h3 className="bg-[var(--bg-brand-strong)] text-white text-lg font-semibold px-3 py-2 rounded-t flex items-center justify-between gap-2">
            <span>Personal Information</span>
            <RefreshButton
              loading={isRefreshing("personalInfo")}
              onRefresh={() => refreshCard("personalInfo")}
              ariaLabel="Refresh Personal Information"
            />
          </h3>
          <dl className="divide-y divide-[var(--border-brand)]"> 
            {Object.entries(teacher.personalInfo).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[45%_55%] px-3 py-2">
                <dt className="text-[var(--text-primary)] text-lg font-[Poppins] font-semibold capitalize">
                  {k.replace(/([A-Z])/g, " $1")}:
                </dt>
                <dd className="text-[var(--text-warm-accent)] text-lg font-[Poppins] font-semibold capitalize">
                  {v}
                </dd>
              </div>
            ))}
          </dl> 
        </section>

        {/* Address (compact) */}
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
            {Object.entries(teacher.address).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[45%_55%] px-3 py-2">
                <dt className="text-[var(--text-primary)] text-lg font-[Poppins] font-semibold capitalize">
                  {k.replace(/([A-Z])/g, " $1")}:
                </dt>
                <dd className="text-[var(--text-warm-accent)] text-lg font-[Poppins] font-semibold capitalize">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
};

export default TeacherDetails;
