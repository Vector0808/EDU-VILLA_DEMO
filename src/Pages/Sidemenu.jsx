/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FaSignOutAlt } from "react-icons/fa";
import Academic from "../assets/Academic.svg";
import { Link } from "react-router";
import { useNavigate, useLocation } from "react-router-dom";

const Sidemenu = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [classMenu, setClassMenu] = useState(false);
  const [activeClass, setActiveClass] = useState(null);

  const classes = [
    "Class 1", 
    "Class 2",
    "Class 3",
    "Class 4",
    "Class 5",
    "Class 6",
  ];
  const students = ["Student 1", "Student 2", "Student 3"];

  const HandleLogout = () => {
    // Remove token or any user data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Optionally clear session storage too
    sessionStorage.clear();

    // Redirect to login page
    navigate("/");
  };

  return (
    <>
      <div className=" hidden sm:flex w-[270px] text-white sticky bg-[#586734] top-0 h-screen  flex-col">
        {/* Header */}
        <div className="border-b-3 h-[62px] pr-[32px] pl-[32px] items-center justify-center border-white flex gap-[8px]">
          <img
            src="/Group 27.png"
            alt="icon"
            className=" bg-transparent w-6 h-6 "
          />
          <span className="text-white text-2xl pt-[20px]  mb-[20px] font-semibold font-['Poppins']">
            DASHBOARD
          </span>
        </div>

        {/* Main Navigation (scrollable section) */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <NavItem
            img={
              <img
                src="/profile-analysis-41 1.svg"
                alt="Dashboard"
                className="h-10 w-10"
              />
            }
            label="Dashboard"
            to="/student"
          />
          <NavItem
            img={
              <img
                src="/profile-analysis-41 1.svg"
                alt="Dashboard"
                className="h-10 w-10"
              />
            }
            label="Student Details"
            to="/dashboard"
          />
          <NavItem
            img={
              <img
                src="/calendar-55 1.svg"
                alt="Attendance"
                className="h-10 w-10"
              />
            }
            label="Attendance"
            to="/attendance"
          />
          <NavItem
            img={
              <img
                src="/checklist-1-7 1.svg"
                alt="Homework"
                className="h-10 w-10"
              />
            }
            label="Homework"
            to="/assignment"
          />
          <NavItem
            img={<img src={Academic} alt="Academic" className="h-10 w-10" />}
            label="Academic Update"
            to="/academic"
          />

          <NavItem
            img={
              <img
                src="/money-transfer-78 1.svg"
                alt="Fee"
                className="h-10 w-10"
              />
            }
            label="Payments"
            to="/payment1"
          />
        </div>

        {/* Bottom Buttons */}
        <div className="space-y-2 p-3">
          <a
            href="https://wa.me/919564259749?text=Hello%20I%20need%20support"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-[15px] w-full bg-[#F2F2DF] text-[#586734] py-2 px-3 rounded-[5px] cursor-pointer text-center justify-start text-Moss font-semibold font-['Poppins'] capitalize"
          >
            <img src="/Customer.png" alt="" className="w-6 h-6" />
            Customer Support
          </a>
          <button
            onClick={HandleLogout}
            className="flex items-center gap-[15px] w-full bg-[#F2F2DF] text-[#586734] py-2 px-3 rounded-[5px] cursor-pointer text-center justify-start font-semibold font-['Poppins'] capitalize"
          >
            <FaSignOutAlt className="h-6 w-6" /> Log Out
          </button>
        </div>
      </div>
      <div className="sm:hidden sticky top-0 left-0 w-[65px] bg-[#586734] h-screen flex flex-col items-center justify-between py-4">
        <div className="flex flex-col gap-3">
          <img
            src="/Group 27.png"
            alt="logo"
            className="h-[35px] w-[35px] ml-2"
          />
          <MobileIcon to="/student" img="/profile-analysis-41 1.svg" />
          <MobileIcon to="/dashboard" img="/profile-analysis-41 1.svg" />
          <MobileIcon to="/attendance" img="/calendar-55 1.svg" />
          <MobileIcon to="/assignment" img="/checklist-1-7 1.svg" />
          <MobileIcon to="/academic" img={Academic} />
          <MobileIcon to="/payment1" img="/money-transfer-78 1.svg" />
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
              className="w-[32px] h-[32px]"
            />
          </a>
          <button onClick={HandleLogout}>
            <img src="/log-out_svgrepo.com.svg" className="text-white h-[32px] w-[32px]" />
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
      {img}
      <span
        className={`text-base font-semibold font-['Poppins'] py-[21px] capitalize
          ${isActive ? "" : "text-white"}`}
      >
        {label}
      </span>
    </Link>
  );
};


const CheckInItem = ({ img, label }) => (
  <div className="flex items-center  hover:bg-[#7c8b4f]  pl-[23px] cursor-pointer ">
    {img}{" "}
    <span className="  text-white text-base font-semibold font-['Poppins']  pb-[21px] capitalize">
      {label}
    </span>
  </div>
);

const MobileIcon = ({ img, to }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <div className="w-full flex flex-col items-center">
      {/* ITEM SLOT */}
      <Link
        to={to}
        className={` flex items-center justify-center w-[50px] h-[50px]  transition-all
          ${isActive ? "bg-[#7c8b4f] rounded-2xl" : ""}`}
      >
        <img
          src={img}
          alt=""
          className="w-[34px] h-[34px]"
        />
      </Link>

      {/* DIVIDER */}
      
    </div>
  );
};


export default Sidemenu;
