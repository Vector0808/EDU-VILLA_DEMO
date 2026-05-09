// src/components/DashBoard.jsx
import React, { useEffect, useState } from "react";
import API from "../API/axiosConfig";
import Sidemenu from "./Sidemenu";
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

  useEffect(() => {
    const fetchStudent = async () => {
      const id = user?.student_Id ?? localStorage.getItem("student_Id");
      if (!id) return;
      try {
        const res = await API.get(`/api/student/${id}`);
        setStudent(res.data);
      } catch (err) {
        console.error("Failed to fetch student:", err);
      }
    };
    fetchStudent();
  }, [user]);

  // if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="flex w-auto h-screen bg-[#F0EADC] text-gray-800">
      <Sidemenu />

      {/* ===== Desktop Layout ===== */}
      <main className="hidden sm:block flex-1 overflow-x-auto">
        <div className="min-h-screen pb-[30px]">
          <div className="flex flex-row gap-[30px]">
            <img
              src={student.photo || "/men.png"}
              alt="Student"
              className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
            />
            <div className="flex mt-[30px] gap-[30px]">
              <p className="text-black text-sm font-semibold font-[Poppins]">
                Name: {student.name}
              </p>
              <p className="text-black text-sm font-semibold font-[Poppins]">
                Class: {student.classname || student.class_id}
              </p> 
              <p className="text-black text-sm font-semibold font-[Poppins]">
                Roll No: {student.rollNo}
              </p>
              <p className="text-black text-sm font-semibold font-[Poppins]">
                Ph No: {student.phone}
              </p>
            </div>
          </div>

          <div className="border-b sm:mt-[5.7px] font-[Poppins] mb-[30px] border-[#A3A68A]" />

          {/* Personal Info */}
          <section className="rounded-[10px] border border-[#576238] mx-[30px] mb-6">
            <h3 className="bg-[#576238] px-4 py-2 rounded-t text-white text-xl font-semibold">
              Personal Information
            </h3>
            <dl className="divide-y divide-[#576238]">
              {Object.entries(student.personalInfo).map(([k, v]) => (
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
              {Object.entries(student.address).map(([k, v]) => (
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
      <main className="block sm:hidden flex-1 bg-[#F0EADC] px-3 py-4 overflow-y-auto">
        <div className="flex items-start mb-4">
           {/* Avatar */}
          <img
            src={student.photo || "/men.png"}
            alt="Student"
            className="w-[64px] h-[84px] rounded-full"
          />

          {/* Info */}
          <div className="ml-4 space-y-1">
            {/* Name */}
            <div className="flex items-start">
              <span className="w-[90px] font-semibold text-xl text-black">
                Name :
              </span>
              <span className="font-semibold text-xl break-words">
                {student.name}
              </span>
            </div>

            {/* Class */}
            <div className="flex items-start">
              <span className="w-[90px] font-semibold text-xl">Class :</span>
              <span className="font-semibold text-xl">
                {student.classname || student.class_id}
              </span>
            </div>

            {/* Phone */}
            <div className="flex items-start">
              <span className="w-[90px] font-semibold text-xl">Ph No :</span>
              <span className="font-semibold text-xl">{student.phone}</span>
            </div>

            {/* Email (important for wrap) */}
            {student.email && (
              <div className="flex items-start">
                <span className="w-[90px] font-semibold text-xl">Email :</span>
                <span className="font-semibold text-xl break-all">
                  {student.email}
                </span>
              </div>
            )}

            {/* Roll */}
            <div className="flex items-start">
              <span className="w-[90px] font-semibold text-xl">Roll No :</span>
              <span className="font-semibold text-xl">{student.rollNo}</span>
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <section className="rounded-lg border border-[#576238] mb-4">
          <h3 className="bg-[#576238] text-white text-lg font-semibold px-3 py-2 rounded-t">
            Personal Information
          </h3>
          <dl className="divide-y divide-[#576238]">
            {Object.entries(student.personalInfo).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[45%_55%] px-3 py-2">
                <dt className="text-black text-sm font-semibold capitalize">
                  {k.replace(/([A-Z])/g, " $1")}:
                </dt>
                <dd className="text-[#CF8852] text-sm break-words font-semibold capitalize">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Address */}
        <section className="rounded-lg border border-[#576238]">
          <h3 className="bg-[#576238] text-white text-lg font-semibold px-3 py-2 rounded-t">
            Address
          </h3>
          <dl className="divide-y divide-[#576238]">
            {Object.entries(student.address).map(([k, v]) => (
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

export default DashBoard;
