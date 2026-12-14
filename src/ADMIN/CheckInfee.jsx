import React, { useCallback, useEffect, useState, useRef } from "react";
import API from "../API/axiosConfig";
import { Link, useParams } from "react-router-dom";

import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";



const CheckInfee = () => {
  const [students, setStudents] = useState([]);
  const [month, setMonth] = useState("Select Month");
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
  const { classname, Id, section } = useParams();
  const printRef = useRef();
 
  const fetchFees = useCallback(async () => {
    if (!month || month === "Select Month") return;
    try {
      const res = await API.get(
        `/api/admin/payment-status/${classname.toLowerCase()}/${section}/${month.toLowerCase()}`
      );
      setStudents(res.data); // Must return: [{ id, name, status, amount }]
    } catch (err) {
      console.error("Failed to fetch fee data:", err);
    }
  }, [classname, month, section]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    fees: fetchFees,
  });

  useEffect(() => {
    fetchFees();
  }, [fetchFees]);

  const handlePrint = () => {
    const printContents = printRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload(); // ensures React re-renders after restoring
  };

  return (
    <div className="flex h-screen w-auto  ">
      <aside className="w-[270px]  h-screen bg-[var(--bg-sidebar)] sticky print:hidden top-0 left-0">
        <ADSidemenu />
      </aside>
      <main className="overflow-y-auto flex-1   h-screen bg-[var(--bg-app)]">
        <div
          ref={printRef}
          className="bg-[var(--bg-app)] text-[var(--text-primary)] w-full min-h-screen print:p-0 print:bg-[#F0EADC]"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-[16px] print:hidden">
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

          {/* Buttons */}
          <div className="flex gap-3 mb-[30px] ml-[30px] items-center print:hidden">
            <Link
              to={`/maincheckin/${classname}/section/${section}`}
              className="border border-[var(--border-dark)] text-[var(--text-primary)] h-[36px] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
            >
              {classname} {section}
            </Link>
            <button className="text-[var(--text-pill-gold)] flex justify-center items-center gap-2 h-[36px] w-auto px-3.5 py-2 bg-[var(--bg-pill-gold)] rounded-[5px] font-bold">
              FEE LOOKUP
            </button>
            <Link
              to={`/studentattendance/${classname.replace(
                " ",
                ""
              )}/section/${section}`}
              className="border border-[var(--border-dark)] text-[var(--text-primary)] h-[36px] flex justify-center items-center w-auto px-3.5 py-2 hover:cursor-pointer rounded font-bold"
            >
              Attendance LOOKUP
            </Link>
            <button
              onClick={handlePrint}
              className="ml-auto bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] text-white mr-[30px] h-[43px] w-[91px] justify-center text-lg font-['Poppins'] capitalize rounded font-semibold"
            >
              <span className="w-4 h-5 relative overflow-hidden"> 🖨️ </span>{" "}
              Print
            </button>
          </div>

          <div className="flex items-center justify-between ml-[28px] mr-[30px] mb-[19.5px] print:hidden">
            <select
              className="border-2 border-[var(--border-sage)] bg-[var(--bg-input-card)] text-[var(--text-primary)] px-1 py-1 font-semibold font-['Poppins']"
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
            <RefreshButton
              loading={isRefreshing("fees")}
              onRefresh={() => refreshCard("fees")}
              ariaLabel="Refresh Fee Lookup"
            />
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-3 bg-[var(--bg-table-header)] text-[var(--text-table-header)] font-['Poppins'] text-lg font-bold ml-[30px] mr-[30px] px-4 py-2 rounded">
            <div>STUDENT NAME</div>
            <div>STATUS</div>
            <div>AMOUNT</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-[var(--border-table)] ml-[30px] mr-[30px] bg-transparent">
            {students.map((s) => (
              <div
                key={s.id}
                className="grid grid-cols-3 px-4 py-2 items-center text-sm font-semibold text-[var(--text-primary)]"
              >
                <div>{s.name}</div>
                <div>
                  <span
                    className={`px-3 py-1 rounded-sm text-white text-xs ${
                      s.status === "Paid" ? "bg-[#59BE4C]" : "bg-[var(--bg-neutral-badge)] text-[var(--text-neutral-badge)]"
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
