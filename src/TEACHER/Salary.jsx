/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import axios from "axios";
import TSidemenu from "./TSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import { useCardRefresh } from "../hooks/useCardRefresh";
import API from "../API/axiosConfig";
import { set } from "react-hook-form";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December", 
];

const Salary = () => {
  const [salaryData, setSalaryData] = useState([]);
  const [totalEarnings, setTotalEarnings] = useState("");
  const [pendingAmount, setPendingAmount] = useState("");
  const [teacher, setTeacher] = useState({
    name: "",
    phone: "",
    email: "",
    photo: "",
  });

  // 📦 Fetch salary data from backend
  const fetchSalary = async () => {
    try {
      const res = await API.get(`/api/teachers/salary`);
      //console.log("Salary data fetched successfully:", res.data);
      const { teacher, total_earned, total_due, salary_history } = res.data;
      //console.log("Teacher object from backend:", teacher);

      setTeacher(teacher);
      setTotalEarnings(total_earned);
      setPendingAmount(total_due);
      setSalaryData(salary_history); // Array of 12 items
    } catch (err) {
      console.error("Failed to fetch salary data:", err);
    }
  };

  const { refreshCard, isRefreshing } = useCardRefresh({
    salary: fetchSalary,
  });

  useEffect(() => {
    fetchSalary();
  }, []);

  return (
    <div className="flex h-screen">
      <TSidemenu />
      <main className="overflow-x-auto flex-1 hidden sm:block h-screen bg-[var(--bg-app-warm)]">
        <div className="bg-[var(--bg-app-warm)] min-h-screen w-auto pb-[30px] text-[var(--text-primary)]">
          {/* Header */}
          <div className="flex flex-row justify-between items-center pr-8">
            <div className="flex flex-row gap-[30px]">
              <img
                src={teacher?.photo || "/men.png"}
                alt="Teacher"
                className="w-[40px] h-[51px] mt-[9px]  ml-[30px] object-cover rounded-full"
              />
              <div className="flex mt-[20px] gap-[30px]">
                <p className="text-[var(--text-primary)] text-sm font-semibold font-['Poppins'] capitalize">
                  Name: {teacher?.name}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold font-['Poppins'] capitalize">
                  Ph No: {teacher?.phone}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold font-['Poppins'] capitalize">
                  Email: {teacher?.email}
                </p>
              </div>
            </div>
            <ThemeToggle className="mt-2" />
          </div>

          <div className="border-b mb-[30px] mt-[6px] border-[var(--border-divider)]"></div>

          {/* Stats */}
          <div className="flex gap-6 mb-6 ml-[30px]">
            <div className="bg-[var(--bg-kpi-blue)] h-28 p-4 rounded-[10px] shadow w-48">
              <p className="text-[var(--text-kpi-blue)] text-base items-center flex gap-[10px] font-semibold font-['Inter'] capitalize">
                <img src="/Group 77.png" alt="" className="w-7 h-7" /> Total
                Earnings
              </p>
              <p className="mt-[15px] text-[var(--text-kpi-blue)] text-3xl  font-semibold font-['Inter'] capitalize">
                ₹{totalEarnings.toLocaleString()}
              </p>
            </div>
            <div className="bg-[var(--bg-kpi-red)] h-28 p-4 rounded-[10px] shadow w-48">
              <p className="text-[var(--text-kpi-red)] text-base font-semibold items-center flex gap-[8px] font-['Inter'] capitalize">
                <img src="/pending.png" alt="" className="w-5 h-5" /> Pending
                Amount
              </p>
              <p className="mt-[15px] text-[var(--text-kpi-red)] text-3xl font-semibold font-['Inter'] capitalize">
                ₹{pendingAmount.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Salary History Table */}
          <div className="rounded-t-md overflow-hidden ml-[30px] mr-[30px] w-auto border-r border-[var(--border-table)]">
            {/* Header */}
            <div className="w-full h-12 flex items-center justify-between px-[21px] bg-[var(--bg-card-sage-bar)] rounded-tl-[10px] rounded-tr-[10px] text-[var(--text-primary)] text-lg font-semibold font-['Poppins'] capitalize">
              <span>Salary History</span>
              <RefreshButton
                loading={isRefreshing("salary")}
                onRefresh={() => refreshCard("salary")}
                ariaLabel="Refresh Salary History"
              />
            </div>

            <table className="w-full border border-[var(--border-table)] border-collapse">
              <thead>
                <tr className="bg-[var(--bg-table-header)] font-semibold font-['Poppins'] text-[var(--text-table-header)]">
                  <th className="w-[110px] py-2 text-left pl-3">Month</th>
                  <th className="w-[400px]  py-2 text-left pl-3">Amount</th>
                  <th className="w-[600px]  py-2 text-left pl-3">
                    Payment Date
                  </th>
                </tr>
              </thead>

              <tbody>
                {months.map((month) => {
                  const record =
                    salaryData?.find((s) => s.month === month) || {};
                  return (
                    <tr key={month} className="h-[48px]">
                      <td className="w-[110px] border border-[var(--border-table)]  p-2 text-left justify-start text-[var(--text-primary)] text-base font-semibold font-['Inter'] ">
                        {month}
                      </td>
                      <td className="w-[400px] border border-[var(--border-table)]  p-2 text-left  justify-start text-[var(--text-primary)] text-base font-semibold font-['Inter']">
                        {record.amount !== undefined && record.amount !== ""
                          ? `₹${record.amount}`
                          : ""}
                      </td>
                      <td className="w-[600px] border border-[var(--border-table)]  p-2 text-left  justify-start text-[var(--text-primary)] text-base font-semibold font-['Inter']">
                        {record.payment_date || "_"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* android */}

      <main className="block sm:hidden flex-1 bg-[var(--bg-app)] text-[var(--text-primary)] px-2 py-2 overflow-y-auto min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <img
              src={teacher?.photo || "/men.png"}
              alt="Teacher"
              className="w-[64px] h-[84px] rounded-md object-cover"
            />
            <div className="ml-4 text-left">
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] text-xs">
                Name: {teacher.name}
              </p>
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] text-xs">
                Ph No: {teacher.phone}
              </p>
              <p className="text-[var(--text-primary)] font-semibold font-[poppins] break-all text-xs">
                Email: {teacher.email}
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        <div className="border border-[var(--border-divider)] -mx-4 mb-5"></div>

        {/* Stats Cards */}
        <div
          className="flex justify-center gap-4 flex-
         mb-6"
        >
          <div className="bg-[var(--bg-kpi-blue)] w-[40%] min-w-32 h-24 p-3 rounded-[10px] shadow flex flex-col justify-between">
            <p className="text-[var(--text-kpi-blue)] text-sm flex gap-2 font-semibold">
              <img src="/Group 77.png" alt="" className="w-5 h-5" /> Total 
            </p>
            <p className="text-[var(--text-kpi-blue)] text-xl font-bold">
              ₹{totalEarnings.toLocaleString()}
            </p>
          </div>

          <div className="bg-[var(--bg-kpi-red)] w-[40%] min-w-32 h-24 p-3 rounded-[10px] shadow flex flex-col justify-between">
            <p className="text-[var(--text-kpi-red)] text-sm flex gap-2 font-semibold">
              <img src="/pending.png" alt="" className="w-5 h-5" /> Pending
            </p> 
            <p className="text-[var(--text-kpi-red)] text-xl font-bold">
              ₹{pendingAmount.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Salary Table */}
        <div className="rounded-md overflow-x-auto">
          <div className="w-[400px]">
            <div className="h-10 flex items-center justify-between px-3 bg-[var(--bg-card-sage-bar)] text-[var(--text-primary)] text-base font-semibold rounded-t-md">
              <span>Salary History</span>
              <RefreshButton
                loading={isRefreshing("salary")}
                onRefresh={() => refreshCard("salary")}
                ariaLabel="Refresh Salary History"
              />
            </div>
            <table className="min-w-[400px] border border-[var(--border-table)] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--bg-table-header)] text-[var(--text-table-header)]">
                  <th className="py-2 pl-2 text-left">Month</th>
                  <th className="py-2 pl-2 text-left">Amount</th>
                  <th className="py-2 pl-2 text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                {months.map((month) => {
                  const record =
                    salaryData?.find(
                      (s) =>
                        months[new Date(`1 ${s.month} 2000`).getMonth()] ===
                        month
                    ) || {};
                  return (
                    <tr key={month} className="border-t border-[var(--border-table)]">
                      <td className="p-2">{month.slice(0, 3)}</td>
                      <td className="p-2">
                        {record.amount !== undefined && record.amount !== ""
                          ? `₹${record.amount}`
                          : ""}
                      </td>
                      <td className="p-2">
                        {record.payment_date?.split("-")[2] || "_"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Salary;
