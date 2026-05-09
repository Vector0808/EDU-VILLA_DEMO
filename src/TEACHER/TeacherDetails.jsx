import React, { useEffect, useState } from "react";
import API from "../API/axiosConfig";
import TSidemenu from "./TSidemenu";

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

  useEffect(() => {
    const fetchTeacher = async () => {
      const id = localStorage.getItem("teacher_Id");
      if (!id) return;
      try {
        const res = await API.get(`/api/teachers/dashboard/${id}`);
        setTeacher(res.data);
      } catch (err) {
        console.error("Failed to fetch teacher:", err);
      }
    };
    fetchTeacher();
  }, []);

  // if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="flex w-auto h-screen bg-[#F0EADC] text-gray-800">
      <TSidemenu />
 
      {/* ===== Desktop Layout ===== */}
      <main className="hidden sm:block flex-1  overflow-x-auto">
        <div className="min-h-screen pb-[30px]">
          <div className="flex flex-row gap-[30px]">
            <img
              src={teacher.photo || "/men.png"}
              alt="Teacher"
              className="w-[40px] h-[51px] mt-[9px] ml-[30px] object-cover rounded-full"
            />
            <div className="flex mt-[20px] gap-[30px]">
              <p className="text-black text-sm font-[Poppins] font-semibold">
                Name: {teacher.name} 
              </p>
              <p className="text-black text-sm font-[Poppins] font-semibold">
                Ph No: {teacher.phone}
              </p>
              <p className="text-black text-sm font-[Poppins] font-semibold">
                Email: {teacher.email}
              </p>
            </div>
          </div>

          <div className="border-b mt-[6px] mb-[30px] border-[#A3A68A]" />

          {/* Personal Info */}
          <section className="rounded-[10px] border border-[#576238] mx-[30px] mb-6">
            <h3 className="bg-[#576238] px-4 py-2 rounded-t text-white text-xl font-semibold">
              Personal Information
            </h3>
            <dl className="divide-y divide-[#576238]">
              {Object.entries(teacher.personalInfo).map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[15%_85%] px-4 py-2 relative"
                >
                  <span className="absolute left-[15%] border-l border-[#576238] h-full" />
                  <dt className="pr-4 text-black text-base font-semibold capitalize">
                    {k.replace(/([A-Z])/g, " $1")}:
                  </dt>
                  <dd className="pl-4 text-[#CF8852] text-xl font-semibold capitalize">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Address */}
          <section className="rounded-[10px] border border-[#576238] mx-[30px]">
            <h3 className="bg-[#576238] px-4 py-2 rounded-t text-white text-xl font-semibold">
              Address
            </h3>
            <dl className="divide-y divide-[#576238]">
              {Object.entries(teacher.address).map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[10%_90%] px-4 py-2 relative"
                >
                  <span className="absolute left-[10%] border-l border-[#576238] h-full" />
                  <dt className="pr-4 text-black text-base font-semibold capitalize">
                    {k.replace(/([A-Z])/g, " $1")}:
                  </dt>
                  <dd className="pl-4 text-[#CF8852] text-xl font-semibold capitalize">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>

      {/* ===== Android Layout ===== */}
      <main className="block sm:hidden flex-1  bg-[#F0EADC] px-3 py-2 overflow-y-auto">
        <div className="flex flex- items-center mb-2">
          {/* Avatar */}
          <img
            src={teacher.photo || "/men.png"}
            alt="Teacher"
            className="w-[64px] h-[80px] rounded-full mb-2"
          />

          {/* Info */}
          <div className="flex flex-col gap-1 items-start w-full px-2">
            {/* Name */}
            <p className="text-black font-semibold break-all text-xl font-[poppins]">
              Name{teacher.name && ` : ${teacher.name}`}
            </p>

            {/* Phone */}
            <p className="font-semibold text-xl font-[poppins]">
              Ph No{teacher.phone && ` : ${teacher.phone}`}
            </p>

            {/* Email (wrap safe) */}
            {teacher.email && (
              <p className="font-semibold text-xl font-[poppins] break-all">
                Email : {teacher.email}
              </p>
            )}
          </div>
        </div>

        {/* Personal Info (compact) */}
        <section className="rounded-lg border border-[#576238] mb-4">
          <h3 className="bg-[#576238] text-white text-lg font-semibold px-3 py-2 rounded-t">
            Personal Information
          </h3>
          <dl className="divide-y divide-[#576238]">
            {Object.entries(teacher.personalInfo).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[45%_55%] px-3 py-2">
                <dt className="text-black text-sm font-semibold capitalize">
                  {k.replace(/([A-Z])/g, " $1")}:
                </dt>
                <dd className="text-[#CF8852] text-sm font-semibold capitalize">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Address (compact) */}
        <section className="rounded-lg border border-[#576238]">
          <h3 className="bg-[#576238] text-white text-lg font-semibold px-3 py-2 rounded-t">
            Address
          </h3>
          <dl className="divide-y divide-[#576238]">
            {Object.entries(teacher.address).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[45%_55%] px-3 py-2">
                <dt className="text-black text-sm font-semibold capitalize">
                  {k.replace(/([A-Z])/g, " $1")}:
                </dt>
                <dd className="text-[#CF8852] text-sm font-semibold capitalize">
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
