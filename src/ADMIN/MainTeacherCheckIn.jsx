/* eslint-disable no-unused-vars */
import React, { useCallback, useEffect, useState } from "react";
import { FaCheckCircle, FaUserCircle, FaEdit } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import ADSidemenu from "./ADSidemenu";
import { ArrowLeft } from "lucide-react";
import API from "../API/axiosConfig";
import { useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";

import DeleteTeacher from "./DeleteTeacher.jsx";
import UpdateTeacher from "./UpdateTeacher.jsx";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";

const MainTeacherCheckIn = () => {
  const [teacher, setTeacher] = useState({});
  const [active, setActive] = useState(null); // 👈 NEW
  const navigate = useNavigate();
  const [attendance, setAttendance] = useState(0);
  const [salaryMonth, setSalaryMonth] = useState("Month");
  const [amount, setAmount] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const { teacher_id } = useParams();
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
  const fetchTeacher = useCallback(async () => {
    const id = teacher_id ?? localStorage.getItem("teacher_Id");
    try {
      const res = await API.get(`/api/admin/teacher/${id}`);
      setTeacher(res.data);
      // Attendance without % sign
      setAttendance(Number(res.data.attendance.percentage.replace("%", "")));
    } catch (err) {
      console.error("Error fetching teacher:", err);
    }
  }, [teacher_id]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    teacherDetails: fetchTeacher,
  });

  useEffect(() => {
    fetchTeacher();
  }, [fetchTeacher]);

  // Example teacher data from backend

  // ✅ Place this function ABOVE return (NOT inside useEffect)
  const handlePaid = async () => {
    if (isPaying) return;
    if (salaryMonth === "Month" || !amount) {
      alert("Please select a month and enter amount before marking paid");
      return;
    }

    try {
      setIsPaying(true); // 🔄 start loader
      const response = await API.post(
        `/api/admin/teacher/${teacher_id}/pay-salary`,
        {
          month: salaryMonth,
          amount: amount,
        }
      );

      alert("Salary marked as paid successfully!");
      setSalaryMonth("Month");
      setAmount("");
    } catch (err) {
      console.error("Error marking salary as paid:", err);
      alert("Failed to mark salary as paid. Check console for details.");
    } finally {
      setIsPaying(false); // ✅ stop loader (success or error)
    }
  };

  return (
    <div className="flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
        <ADSidemenu />
      </aside>

      <main className="overflow-x-auto w-[100vw]  h-screen bg-[var(--bg-app)]">
        <div className="bg-[var(--bg-app)] text-[var(--text-primary)]  min-h-screen print:p-0 print:bg-white">
          {/* Header */}
          <div className="flex justify-between items-center mb-[16px]">
            <h1 className="text-4xl font-semibold ml-[48px] mt-[10px] font-['Poppins'] text-[var(--text-brand)]">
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

          <div className="border-b mb-[30px] border-[var(--border-brand)]"></div>

          {/* Teacher Name */}
          <div className="flex items-center justify-between gap-3 ml-[10px] mr-[15px] mb-[30px]">
            <div className="flex items-center gap-3">
              {/* Back Arrow */}
              <button
                onClick={() => navigate(-1)}
                className="bg-[var(--bg-brand-strong)] hover:bg-[var(--bg-brand-hover-alt)] text-white rounded-full w-10 h-10 flex items-center justify-center shadow-md transition-all"
              >
                <ArrowLeft size={22} />
              </button>

              {/* Student Button */}
              <button className="text-[var(--text-pill-gold)] text-2xl font-semibold font-['Poppins'] capitalize flex justify-center items-center gap-2 h-[52px] w-auto px-3.5 py-2 bg-[var(--bg-pill-gold)] rounded-[5px]">
                {teacher.name}
              </button>
            </div>
            <RefreshButton
              loading={isRefreshing("teacherDetails")}
              onRefresh={() => refreshCard("teacherDetails")}
              ariaLabel="Refresh Teacher Details and Attendance"
            />
          </div>

          {/* Information Section */}

          <div className="h-auto w-auto  mr-[15px] ml-[10px] mb-6 bg-transparent rounded-md border border-[var(--border-primary)] ">
            <table className="w-full  border-collapse">
              <thead className="">
                <tr className="bg-[var(--bg-table-header)] text-[var(--text-table-header)]">
                  <th className="px-4 py-2 text-left text-xl font-semibold font-['Poppins'] capitalize">
                    Personal Information
                  </th>
                  <th className="px-4 py-2 text-left text-xl font-semibold font-['Poppins'] capitalize">
                    <div className="flex justify-between items-center">
                      <span>Address</span>
                      <div className="flex justify-center items-center gap-[15px]">
                        <button
                          onClick={() => setActive("delete")}
                          className="cursor-pointer flex items-center gap-1 justify-center"
                        >
                          <MdDelete />
                          <span>Delete</span>
                        </button>
                        <button
                          onClick={() => setActive("edit")}
                          className="cursor-pointer"
                        >
                          ✎ Edit
                        </button>
                      </div>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="text-[var(--text-primary)] text-base font-semibold font-['Poppins'] capitalize">
                <tr className="border-b border-[var(--border-divider-subtle)]">
                  <td className="px-4 py-2">Date of Birth: {teacher.dob}</td>
                  <td className="px-4 py-2">
                    Village: {teacher.address?.village}
                  </td>
                </tr>

                <tr className="border-b border-[var(--border-divider-subtle)]">
                  <td className="px-4 py-2">Gender: {teacher.gender}</td>
                  <td className="px-4 py-2">
                    District: {teacher.address?.district}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border-divider-subtle)]">
                  <td className="px-4 py-2">ID Mark: {teacher.idMark}</td>
                  <td className="px-4 py-2">
                    Pin Code: {teacher.address?.pinCode}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2">
                    Blood Group: {teacher.bloodGroup}
                  </td>
                  <td className="px-4 py-2">State: {teacher.address?.state}</td>
                </tr>
                <tr className="border-t border-[var(--border-divider-subtle)]">
                  <td className="px-4 py-2">P.S: {teacher.address?.ps}</td>
                  <td className="px-4 py-2">P.O: {teacher.address?.po}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/*}   <div className="border rounded-md overflow-hidden">
        <div className="flex justify-between items-center bg-[#3f5327] text-white px-4 py-2 font-bold">
          <span>Personal Information</span>
          <span>Address</span>
          <FaEdit className="cursor-pointer" />
        </div>

        <div className="grid grid-cols-2 text-sm bg-white text-black px-4 py-2 border-t">
          <div className="space-y-1">
            <div>Date Of Birth : {teacher.dob}</div>
            <div>Admission No : {teacher.admissionNo}</div>
            <div>Gender : {teacher.gender}</div>
            <div>ID Mark : {teacher.idMark}</div>
            <div>Blood Group : {teacher.bloodGroup}</div>
          </div>
          <div className="space-y-1">
            <div>Village : {teacher.village}</div>
            <div>P.O. : {teacher.po}</div>
            <div>P.S. : {teacher.ps}</div>
            <div>Pin Code : {teacher.pin}</div>
            <div>District : {teacher.district}</div>
            <div>State : {teacher.state}</div>
          </div>
        </div>
      </div>*/}

          {/* Attendance */}
          <div className="  border-t border-b border-[var(--border-sage)] justify-between items-center flex flex-row   ">
            <h3 className="text-[var(--text-brand)] pt-[15px] text-6xl  ml-[30px] font-semibold font-['Poppins'] capitalize mb-2">
              ATTENDANCE
            </h3>
            <div className="flex gap-[80px]">
              <img
                src="/Data_Analysis.png"
                alt="attendance"
                className="w-[150px]  "
              />
              <span className="text-8xl mt-7 mr-[30px] font-extrabold font-['Poppins'] capitalize   text-[var(--text-brand)]">
                {attendance}%
              </span>
            </div>
          </div>

          {/* Salary Section */}
          {/* Top Row: Heading + Dropdown */}
          <div className="flex items-center ml-[30px] mt-[30px] gap-[27px]  mb-6">
            <h4 className=" justify-start text-[var(--text-brand)] text-4xl font-bold font-['Poppins'] capitalize">
              PAY SALARY
            </h4>
            <select
              className="border border-[var(--border-brand)] bg-[var(--bg-input-card)] text-center justify-start text-[var(--text-primary)] text-lg font-semibold font-['Poppins'] capitalize rounded  h-[43px] w-[107px]"
              value={salaryMonth}
              onChange={(e) => setSalaryMonth(e.target.value)}
            >
              <option>Month</option>
              <option>January</option>
              <option>February</option>
              <option>March</option>
              <option>April</option>
              <option>May</option>
              <option>June</option>
              <option>July</option>
              <option>August</option>
              <option>September</option>
              <option>October</option>
              <option>November</option>
              <option>December</option>
              {/* Add all months */}
            </select>
          </div>

          {/* Second Row: Input + Button */}
          <div className="flex items-center ml-[30px] mt-[30px] gap-4 mb-6">
            <input
              type="number"
              placeholder="Enter Amount here"
              className="pl-3 bg-[var(--bg-input)] text-center  text-lg font-bold font-['Poppins']  text-[var(--text-primary)] placeholder:text-[var(--placeholder-input)] rounded-[10px] outline-[1.5px] outline-[var(--border-brand)] outline-offset-[-1.50px]  inline-flex justify-center w-[203px] h-[45px] items-center "
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <button
              onClick={handlePaid}
              disabled={isPaying}
              className={`w-[376px] h-11 text-white font-semibold font-['Poppins'] bg-[#59BE4C] rounded-[10px] inline-flex justify-center items-center gap-3.5
    ${isPaying ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {isPaying ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Paying...
                </>
              ) : (
                <>
                  PAID <FaCheckCircle className="text-base" />
                </>
              )}
            </button>
          </div>

          {/* Caution Section */}
          <div className="justify-start text-[var(--text-primary)] text-xl font-bold font-['Poppins'] ml-[30px] underline">
            CAUTION
          </div>
          <p className="justify-start text-[var(--text-primary)] text-xl pb-[60px] font-semibold font-['Poppins'] ml-[30px]  ">
            Enter the amount and click on the paid button and the data will be
            saved.
          </p>
        </div>
      </main>
      {active === "delete" && (
        <DeleteTeacher
          teacherId={teacher_id}
          onClose={() => {
            setActive(null);
          }}
        />
      )}
      {active === "edit" && (
        <UpdateTeacher
          teacherID={teacher_id}
          onClose={() => {
            setActive(null);
          }}
        />
      )}
    </div>
  );
};

export default MainTeacherCheckIn;
