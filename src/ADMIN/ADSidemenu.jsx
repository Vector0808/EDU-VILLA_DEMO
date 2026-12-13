import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FaHeadset, FaSignOutAlt, FaTrophy, FaChartLine, FaClipboardList } from "react-icons/fa";
import Ghulam from "../assets/Ghulam.png";
import Calender from "../assets/Calendar.png"
import dashboard from  "../assets/dashboard.svg"
import Enroll from "../assets/Enroll.png";
import Fee from "../assets/Fee.png";
import Checkin from "../assets/Checkin.png";
import Customer from "../assets/Customer.png";
import { Link } from "react-router";
import { useNavigate } from "react-router-dom";
import API from "../API/axiosConfig"

const ADSidemenu = () => {
  const navigate = useNavigate();
  const [sectionsByClass, setsectionsByClass] = useState({})
  const [openClass, setopenClass] = useState(null);
  const [checkInOpen, setCheckInOpen] = useState( 
    localStorage.getItem("checkInOpen") === "true"
  );
  const [classMenu, setClassMenu] = useState(
    localStorage.getItem("classMenu") || null
  );
  const [activeItem, setActiveItem] = useState(
    localStorage.getItem("activeItem") || ""
  );
  const location = useLocation();

  useEffect(() => {
    // Persist menu state on change
    localStorage.setItem("checkInOpen", checkInOpen);
    localStorage.setItem("classMenu", classMenu || "");
  }, [checkInOpen, classMenu]);

  // Track current active route
  useEffect(() => {
    setActiveItem(location.pathname);
    localStorage.setItem("activeItem", location.pathname);
  }, [location]);

  const fetchSections = async(cls) => {
    try {
      const res = await API.get(`/api/admin/class/${encodeURIComponent(cls)}/sections`);
      setsectionsByClass(prev => ({...prev, [cls]: res.data.sections}));
    } catch (error) {
      console.error("Error fetching sections:", error);
      setsectionsByClass((prev) => ({ ...prev, [cls]: [] }));
    }
  };

  const classes = [
    "Class 1",
    "Class 2",
    "Class 3",
    "Class 4",
    "Class 5",
    "Class 6",
    "Class 7",
    "Class 8",
    "Class 9",
    "Class 10",
    "Class 11",
    "Class 12",
  ];
  // eslint-disable-next-line no-unused-vars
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
    <div className="w-[270px] text-[var(--text-sidebar)] sticky bg-[var(--bg-sidebar)] left-0 top-0 h-screen flex flex-col">
      {/* Header 
      <div className="border-b-3 h-[62px] border-white flex gap-[8px]">
        <img
          src="/Manager 1-Photoroom.png"
          alt="icon"
          className="w-15 bg-transparent ml-[16px] h-15"
        />
        <span className="text-white text-2xl pt-[16px] mb-[20px] font-semibold font-['Poppins']">
          OFFICE ADMIN
        </span>
      </div> */}

      {/* Main Navigation (scrollable section) */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <NavItem
          img={<img src={dashboard} alt="dashboard" className="h-7 w-7 mr-2 ml-1.5" />}
          label="Dashboard"
          to="/admin"
        />
        <NavItem
          img={<img src={Ghulam} alt="Ghulam" className="h-10 w-10" />}
          label="Enroll Students"
          to="/registerstudent"
        />
        <NavItem
          img={<img src={Enroll} alt="Enroll" className="h-10 w-10" />}
          label="Enroll Teachers"
          to="/registerteacher"
        />
        <NavItem
          img={<img src={Calender} alt="Calender" className="h-10 w-10" />}
          label="Mark Attendance"
          to="/markattendance"
        />

        {/* Check In */}
        <div>
          <div onClick={() => setCheckInOpen((prev) => !prev)}>
            <NavItem
              img={<img src={Checkin} alt="checkin" className="h-10 w-10" />}
              label="Check In"
              active={checkInOpen}
            />
          </div>

          {checkInOpen && (
            <div className="ml-6 mt-2 text-sm font-semibold font-['Poppins'] space-y-2">
              {/* STUDENTS */}
              <div>
                <div
                  onClick={() =>
                    setClassMenu((prev) =>
                      prev === "students" ? null : "students"
                    )
                  }
                  className="cursor-pointer flex items-center gap-2"
                >
                  <span className="text-[var(--text-sidebar)]">├</span>
                  <span className="hover:text-[var(--text-sidebar-muted)]">STUDENTS</span>
                </div>

                {classMenu === "students" && (
                  <div className="ml-6 mt-1 flex flex-col gap-1 text-[var(--text-sidebar)] text-sm font-normal">
                    {classes.map((cls) => (
                      <div key={cls}>
                        {/* Class Name (click to toggle sections) */}
                      <div
  onClick={() => {
    if (openClass === cls) {
      setopenClass(null);
    } else {
      setopenClass(cls);
      fetchSections(cls); // ✅ fetch sections dynamically
    }
  }}
  className="cursor-pointer hover:text-[var(--text-sidebar-muted)]"
>
  └ {cls}
</div>

                        {/* Sections (only visible when this class is open) */}
                        {openClass === cls && (
                          <div className="ml-6 flex flex-col gap-1 mt-1">
                            {(sectionsByClass[cls] || []).map((sec) => {
                              const path = `/maincheckin/${encodeURIComponent(
                                cls
                              )}/section/${sec}`;
                              const isActive = activeItem === path;
                              return (
                                <Link key={sec} to={path}>
                                  <div
                                    className={`cursor-pointer transition-colors ${
                                      isActive
                                        ? "text-[var(--text-sidebar-active)] font-semibold"
                                        : "hover:text-[var(--text-sidebar-muted)]"
                                    }`}
                                  >
                                    ↳ Section {sec}
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* TEACHERS */}
              <div className="cursor-pointer flex items-center gap-2">
                <span className="text-[var(--text-sidebar)]">└</span>
                <Link
                  to={`/CheckInTeacher/${encodeURIComponent("teacher")}`}
                  className={`hover:text-[var(--text-sidebar-muted)] ${
                    activeItem === "/CheckInTeacher/teacher"
                      ? "text-[var(--text-sidebar-active)] font-semibold"
                      : ""
                  }`}
                >
                  TEACHERS
                </Link>
              </div>
            </div>
          )}
        </div> 

        <NavItem img={<img src={Fee} alt="notice" className="h-10 w-10" />} label="Notices" to = "/notices" /> 
        <NavItem img={<FaTrophy className="h-7 w-7 text-[var(--bg-brand)] mx-1 bg-[var(--bg-card)] p-1 rounded-full" />} label="Competition" to="/competition" />
        <NavItem img={<FaChartLine className="h-7 w-7 text-[var(--bg-brand)] mx-1 bg-[var(--bg-card)] p-1 rounded-full" />} label="Daily Performance" to="/dailyperformance" />
        <NavItem img={<FaClipboardList className="h-7 w-7 text-[var(--bg-brand)] mx-1 bg-[var(--bg-card)] p-1 rounded-full" />} label="Assignment Supervision" to="/assignmentsupervision" />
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
  );
};

const NavItem = ({ img, label, to, active }) => {
  const location = useLocation();
  const isActive = to && location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-[15px] border-b border-[var(--border-sidebar)] -mx-2 pl-[23px] cursor-pointer transition-colors ${
        isActive || active ? "bg-[var(--bg-sidebar-active)] " : "hover:bg-[var(--bg-sidebar-hover)]"
      }`}
    >
      {img}
      <span className="text-[var(--text-sidebar)] text-base font-semibold font-['Poppins'] mt-[21px] pb-[21px] capitalize">
        {label}
      </span>
    </Link>
  );
};

export default ADSidemenu;
