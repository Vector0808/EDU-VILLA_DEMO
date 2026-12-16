/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FaSignOutAlt, FaTrophy } from "react-icons/fa";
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
      <div className=" hidden sm:flex w-[270px] text-[var(--text-sidebar)] sticky bg-[var(--bg-sidebar)] top-0 h-screen  flex-col">
        {/* Header */}
      

        {/* Main Navigation (scrollable section) */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
        
          <NavItem 
          to="/student" 
          label = "Dashboard"
          img={
           <img
            src="/dashboard.svg"
            alt="icon"
            className=" w-7 h-7 mr-2 ml-1.5 "
          
            />
          }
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
  img={
    <img
      src="/checklist-1-7 1.svg"
      alt="Fee"
      className="h-10 w-10"
    />
  }
  label="Submit Homework"
  to="/studentsubmit"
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
          <NavItem
            img={
              <FaTrophy className="h-7 w-7 text-[var(--bg-brand)] mx-1 bg-[var(--bg-card)] p-1 rounded-full" />
            }
            label="Competition"
            to="/student/competition"
          />
        </div>

        {/* Bottom Buttons */}
        <div className="space-y-2 p-3">
          <a
            href="https://wa.me/919564259749?text=Hello%20I%20need%20support"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-[15px] w-full bg-[var(--bg-sidebar-btn)] text-[var(--text-sidebar-btn)] py-2 px-3 rounded-[5px] cursor-pointer text-center justify-start font-semibold font-['Poppins'] capitalize"
          >
            <img src="/Customer.png" alt="" className="w-6 h-6" />
            Customer Support
          </a>
          <button
            onClick={HandleLogout}
            className="flex items-center gap-[15px] w-full bg-[var(--bg-sidebar-btn)] text-[var(--text-sidebar-btn)] py-2 px-3 rounded-[5px] cursor-pointer text-center justify-start font-semibold font-['Poppins'] capitalize"
          >
            <FaSignOutAlt className="h-6 w-6" /> Log Out
          </button>
        </div>
      </div>
      <div className="sm:hidden sticky top-0 left-0 w-[65px] bg-[var(--bg-sidebar)] h-screen flex flex-col items-center justify-between py-4">
        <div className="flex flex-col font-[Poppins] w-full">
         
          <MobileIcon to="/student" img=  { <img src = "/dashboard.svg" alt="" className="h-[50px] w-[50px] " />} label="Dashboard" />
          <MobileIcon to="/dashboard" img= { <img src = "/profile-analysis-41 1.svg" alt="" className="h-[50px] w-[50px] " />} label="Details" />
          <MobileIcon to="/attendance" img= { <img src = "/calendar-55 1.svg" alt="" className="h-[50px] w-[50px] " />} label="Attendance" />
          <MobileIcon to="/assignment" img= { <img src = "/checklist-1-7 1.svg" alt="" className="h-[50px] w-[50px] " />} label="Homework" />
          <MobileIcon to="/studentsubmit" img= { <img src = "/checklist-1-7 1.svg" alt="" className="h-[50px] w-[50px] " />} label="Submit" />
          <MobileIcon to="/academic" img={<img src = {Academic} alt="" className="h-[50px] w-[50px] " />}  label="Academic" />
          <MobileIcon to="/payment1" img= { <img src = "/money-transfer-78 1.svg" alt="" className="h-[50px] w-[50px] " />} label="Payments" />
          <MobileIcon
            to="/student/competition"
            img={<FaTrophy className="w-[24px] h-[24px] text-white mb-1" />}
            label="Competition"
          />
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
      className={`flex items-center gap-[15px] pl-[23px] cursor-pointer border-b border-[var(--border-sidebar)]
        ${isActive ? "bg-[var(--bg-sidebar-active)]" : "hover:bg-[var(--bg-sidebar-hover)]"}`}
    >
      {img}
      <span
        className={`text-base font-semibold font-['Poppins'] py-[21px] capitalize text-[var(--text-sidebar)]`}
      >
        {label}
      </span>
    </Link>
  );
};


const CheckInItem = ({ img, label }) => (
  <div className="flex items-center  hover:bg-[var(--bg-sidebar-hover)]  pl-[23px] cursor-pointer ">
    {img}{" "}
    <span className="  text-[var(--text-sidebar)] text-base font-semibold font-['Poppins']  pb-[21px] capitalize">
      {label}
    </span>
  </div>
);

const MobileIcon = ({ img, to, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <div className="w-full flex justify-center border-b border-[var(--border-sidebar)] py-2 border-opacity-50">
      <Link
        to={to}
        className={`flex flex-col items-center justify-center w-[60px] h-[70px] transition-all p-1
          ${isActive ? "bg-[var(--bg-sidebar-active)] rounded-lg" : ""}`}
      >
        {typeof img === "string" ? (
          <img
            src={img}
            alt={label || ""}
            className={`w-[26px] h-[26px] object-contain ${
              label ? "mb-1" : ""
            }`}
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


export default Sidemenu;
