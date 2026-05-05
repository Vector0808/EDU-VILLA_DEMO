import React, { useEffect, useState, useRef } from "react";
import API from "../API/axiosConfig";
import { Link, useParams } from "react-router-dom";

import ADSidemenu from "./ADSidemenu";



const CheckInfee = () => {
  const [students, setStudents] = useState([]);
  const [month, setMonth] = useState("Select Month");
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
  const { classname, Id, section } = useParams();
  const printRef = useRef();
 
  useEffect(() => {
    if (!month || month === "Select Month") return;
    const fetchFees = async () => {
      //if (!classname || !month) return; // Wait for both to be set
      //console.log(`Fetching fees for ${classname.replace(" ", "")} in ${month}`);

      try {
        const res = await API.get(
          `/api/admin/payment-status/${classname.toLowerCase()}/${section}/${month.toLowerCase()}`
        ); // <- Your backend API
        //console.log(res.data);
        setStudents(res.data); // Must return: [{ id, name, status, amount }]
      } catch (err) {
        console.error("Failed to fetch fee data:", err);

        // 🔹 Dummy data for UI polishing
      }
    };
    fetchFees();
  }, [classname, month, section]);

  const handlePrint = () => {
    const printContents = printRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload(); // ensures React re-renders after restoring
  };

  return (
    <div className="flex h-screen ">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[#586734] sticky print:hidden top-0 left-0">
        <ADSidemenu />
      </aside>
      <main className="overflow-y-auto  h-screen bg-white">
        <div
          ref={printRef}
          className="bg-[#F0EADC] w-[81vw] min-h-screen print:p-0 print: print:bg-[#F0EADC]"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-[10px] print:hidden">
            <h1 className="text-4xl font-semibold ml-[48px] mt-[10px] font-['Poppins'] text-[#576238]">
              CHECK IN
            </h1>
            <div className="flex items-center mt-[10px]">
              <div className="bg-[#576238] text-white w-10 h-10 rounded-full flex items-center justify-center">
                👤
              </div>
              <div className="text-sm ml-[15px] text-[#576238] mr-[15px]">
                <div className="font-semibold">{admininfo?.name}</div>
                <div className="text-xs">{admininfo?.email}</div>
              </div>
            </div>
          </div>

          <div className="border-b mb-[30px] border-[#A3A68A]"></div>

          {/* Buttons */}
          <div className="flex gap-3 mb-[30px] ml-[30px] items-center print:hidden">
            <Link
              to={`/maincheckin/${classname}/section/${section}`}
              className="border border-black h-[36px] flex justify-center items-center w-[121px] px-3.5 py-2 hover:cursor-pointer rounded font-bold"
            >
              {classname} {section}
            </Link>
            <button className="text-black flex justify-center items-center gap-2 h-[36px] w-[140px] px-3.5 py-2 bg-[#FFD95D] rounded-[5px] font-bold">
              FEE LOOKUP
            </button>
            <Link
              to={`/studentattendance/${classname.replace(
                " ",
                ""
              )}/section/${section}`}
              className="border border-black h-[36px] flex justify-center items-center w-[246px] px-3.5 py-2 hover:cursor-pointer rounded font-bold"
            >
              Attendance LOOKUP
            </Link>
            <button
              onClick={handlePrint}
              className="ml-auto bg-[#005596] text-white mr-[30px] h-[43px] w-[91px] justify-center text-lg font-['Poppins'] capitalize rounded font-semibold"
            >
              <span className="w-4 h-5 relative overflow-hidden"> 🖨️ </span>{" "}
              Print
            </button>
          </div>

          <select
            className="border-2 border-[#B6B79E] ml-[28px] mb-[19.5px]  px-1 py-1 font-semibold font-['Poppins']"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          >
            <option>Select Month</option>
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
          </select>

          {/* Table Header */}
          <div className="grid grid-cols-3 bg-[#576238] text-white font-bold ml-[30px] mr-[30px] px-4 py-2 rounded">
            <div>STUDENT NAME</div>
            <div>STATUS</div>
            <div>AMOUNT</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-gray-300 ml-[30px] bg-transparent">
            {students.map((s) => (
              <div
                key={s.id}
                className="grid grid-cols-3 px-4 py-2 items-center text-sm font-semibold"
              >
                <div>{s.name}</div>
                <div>
                  <span
                    className={`px-3 py-1 rounded-sm text-white text-xs ${
                      s.status === "Paid" ? "bg-[#59BE4C]" : "bg-[#CCCCCC]"
                    }`}
                  >
                    {s.status}
                  </span>
                </div>
                <div>₹{s.amount}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CheckInfee;
