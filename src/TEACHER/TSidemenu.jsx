/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";

import Teacher from "../assets/Teacher.png";
import Mark from "../assets/Mark.png";
import Bug from "../assets/Bug.png";
import Calender from "../assets/Calendar.png";
import Fee from "../assets/Fee.png";
import Customer from "../assets/Customer.png";

const TSidemenu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [checkInOpen, setCheckInOpen] = useState(false);

  const HandleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <>
      {/* ====== Desktop Sidebar ====== */}
      <div className="hidden sm:flex w-[270px] text-white bg-[#586734] flex-col h-screen sticky top-0">
        <div className="flex-1 overflow-y-auto">
          <NavItem img={<img src="/dashboard.svg" alt="" className="h-7 w-7 mr-2 ml-1.5" />} label="Dashboard" to="/teacher" />
          <NavItem
            img="/teacher-16 1.svg"
            label="Teacher Details"
            to="/teacherdetails"
          />
          <NavItem
            img="/calendar-29 1.svg"
            label="Mark Attendance"
            to="/teacherattendance"
          />
          <NavItem img="/Bug 2 1.svg" label="Assign Work" to="/teacherassign" />
          <NavItem
            img="/calendar-55 1.svg"
            label="Attendance"
            to="/teacherselfat"
          />
          <NavItem img="/money-transfer-78 1.svg" label="Salary" to="/salary" />
          <NavItem img={<img src="/Bug 2 1.svg" alt="" className=" mr- ml-1.5" />} label="Student Submission" to="/submission" />
        </div>

        <div className="space-y-2 p-3">
          <a
            href="https://wa.me/919564259749?text=Hello%20I%20need%20support"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-[15px] w-full bg-[#F2F2DF] text-[#586734] py-2 px-3 rounded-[5px] cursor-pointer font-semibold"
          >
            <img src={Customer} alt="" className="w-6 h-6" />
            Customer Support 
          </a>
          <button
            onClick={HandleLogout}
            className="flex items-center gap-[15px] w-full bg-[#F2F2DF] text-[#586734] py-2 px-3 rounded-[5px] cursor-pointer font-semibold"
          >
            <FaSignOutAlt className="h-6 w-6" /> Log Out
          </button>
        </div>
      </div>

      {/* ====== Mobile Sidebar (Android layout) ====== */}
      <div className="sm:hidden font-[Poppins] sticky top-0 left-0 w-[65px] bg-[#586734] h-screen flex flex-col items-center justify-between py-4">
        <div className="flex flex-col w-full">
          
          <MobileIcon to="/teacher" img={<img src="/dashboard.svg" alt="" className="h-[50px] w-[50px]" />} label="Dashboard" />
          <MobileIcon to="/teacherdetails" img= { <img src ="/teacher-16 1.svg" alt="" className="h-[50px] w-[50px]"/>} label="Details" />
          <MobileIcon to="/teacherattendance" img={<img src ="/calendar-29 1.svg" alt=""  className="h-[50px] w-[50px] " />  } label="Mark Attendance" />
          <MobileIcon to="/teacherassign" img={<img src ="/Bug 2 1.svg"alt=""  className="h-[50px] w-[50px] " />  }  label="Assign Work" />
          <MobileIcon to="/teacherselfat" img={<img src ="/calendar-55 1.svg" alt=""  className="h-[50px] w-[50px] " />  } label="Self Attendance" />
          <MobileIcon to="/salary" img={<img src ="/money-transfer-78 1.svg" alt=""  className="h-[50px] w-[50px] " />  } label="Salary" />
          <MobileIcon to="/submission" img={<img src ="/Bug 2 1.svg" alt=""  className="h-[50px] w-[50px] " />  } label="Submission" />
        </div>

        <div className="flex flex-col gap-3 items-center">
          <a
            href="https://wa.me/919564259749?text=Hello%20I%20need%20support"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/customer-support_svgrepo.com.svg"
              alt="Support"
              className="w-[32px] h-[32px]  "
            />
          </a>
          <button onClick={HandleLogout}>
            <img
              src="/log-out_svgrepo.com.svg"
              className="text-white h-[32px] w-[32px]"
            />
          </button>
        </div>
      </div>
    </>
  );
};

const NavItem = ({ img, label, to }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-[15px] pl-[23px] cursor-pointer border-b border-[#F0EADC]
        ${isActive ? "bg-[#7c8b4f]" : "hover:bg-[#7c8b4f]"}`}
    >
      {typeof img === "string" ? <img src={img} alt={label} className="h-10 w-10" /> : img}
      <span
        className={`text-base font-semibold font-['Poppins'] py-[21px] capitalize
          ${isActive ? "text-white" : "text-white"}`}
      >
        {label}
      </span>
    </Link>
  );
};

const MobileIcon = ({ img, to, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <div className="w-full flex justify-center border-b border-[#F0EADC] py-2 border-opacity-50">
      <Link
        to={to}
        className={`flex flex-col items-center justify-center w-[60px] h-[70px] transition-all p-1
          ${isActive ? "bg-[#7c8b4f] rounded-lg" : ""}`}
      >
       {typeof img === "string" ? (
  <img
    src={img}
    alt={label || ""}
    className={`w-[26px] h-[26px] object-contain ${label ? "mb-1" : ""}`}
  />
) : (
  img
)}
        {label && (
          <span className="text-white text-[8px] font-semibold text-center leading-tight">
            {label}
          </span>
        )}
      </Link>
    </div>
  );
};

export default TSidemenu;
