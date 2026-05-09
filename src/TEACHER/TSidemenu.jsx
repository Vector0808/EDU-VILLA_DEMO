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
      <div className="sm:hidden  sticky top-0 left-0 w-[65px] bg-[#586734] h-screen flex flex-col items-center justify-between py-4">
        <div className="flex flex-col gap-3">
          
          <MobileIcon to="/teacher" img="/dashboard.svg" />
          <MobileIcon to="/teacherdetails" img="/teacher-16 1.svg" />
          <MobileIcon to="/teacherattendance" img="/calendar-29 1.svg" />
          <MobileIcon to="/teacherassign" img="/Bug 2 1.svg" />
          <MobileIcon to="/teacherselfat" img="/calendar-55 1.svg" />
          <MobileIcon to="/salary" img="/money-transfer-78 1.svg" />
          <MobileIcon to="/submission" img="/Bug 2 1.svg" />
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

const MobileIcon = ({ img, to }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <div className="w-full flex justify-center  border-[#F0EADC] ">
      <Link
        to={to}
        className={`flex items-center justify-center w-[50px] h-[50px] transition-all
          ${isActive ? "bg-[#7c8b4f] rounded-2xl" : ""}`}
      >
        <img
          src={img}
          alt=""
          className={`
            ${isActive ? "" : ""}`}
        />
      </Link>
    </div>
  );
};

export default TSidemenu;
