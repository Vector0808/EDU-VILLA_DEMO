/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import axios from "axios";
import TSidemenu from "./TSidemenu";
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

  useEffect(() => {
    fetchSalary();
  }, []);

  return (
    <div className="flex h-screen">
      <TSidemenu />
      <main className="overflow-x-auto flex-1 hidden sm:block h-screen bg-white">
        <div className="bg-[#f5eddd] min-h-screen w-auto pb-[30px] text-gray-800">
          {/* Header */}
          <div className="flex flex-row gap-[30px]">
            <img
              src={teacher?.photo || "/men.png"}
              alt="Teacher"
              className="w-[40px] h-[51px] mt-[9px]  ml-[30px] object-cover rounded-full"
            />
            <div className="flex mt-[20px] gap-[30px]">
              <p className="text-black text-sm font-semibold font-['Poppins'] capitalize">
                Name: {teacher?.name}
              </p>
              <p className="text-black text-sm font-semibold font-['Poppins'] capitalize">
                Ph No: {teacher?.phone}
              </p>
              <p className="text-black text-sm font-semibold font-['Poppins'] capitalize">
                Email: {teacher?.email}
              </p>
            </div>
          </div>

          <div className="border-b mb-[30px] mt-[6px] border-[#A3A68A]"></div>

          {/* Stats */}
          <div className="flex gap-6 mb-6 ml-[30px]">
            <div className="bg-[#99D3FF] h-28 p-4 rounded-[10px] shadow w-48">
              <p className="text-sky-800 text-base items-center flex gap-[10px] font-semibold font-['Inter'] capitalize">
                <img src="/Group 77.png" alt="" className="w-7 h-7" /> Total
                Earnings
              </p>
              <p className="mt-[15px] text-sky-800 text-3xl  font-semibold font-['Inter'] capitalize">
                ₹{totalEarnings.toLocaleString()}
              </p>
            </div>
            <div className="bg-[#FAC1C1] h-28 p-4 rounded-[10px] shadow w-48">
              <p className="text-red-800 text-base font-semibold items-center flex gap-[8px] font-['Inter'] capitalize">
                <img src="/pending.png" alt="" className="w-5 h-5" /> Pending
                Amount
              </p>
              <p className="mt-[15px] text-red-800 text-3xl font-semibold font-['Inter'] capitalize">
                ₹{pendingAmount.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Salary History Table */}
          <div className="rounded-t-md overflow-hidden ml-[30px] mr-[30px] w-auto border-r border-[#CAC8B3]">
            {/* Header */}
            <div className="w-full h-12 flex items-center pl-[21px] bg-[#D3DABE] rounded-tl-[10px] rounded-tr-[10px] text-black text-lg font-semibold font-['Poppins'] capitalize">
              Salary History
            </div>

            <table className="w-full border border-[#CAC8B3] border-collapse">
              <thead>
                <tr className="bg-[#576238] font-semibold font-['Poppins'] text-white">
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
                      <td className="w-[110px] border border-[#CAC8B3]  p-2 text-left justify-start text-black text-base font-semibold font-['Inter'] ">
                        {month}
                      </td>
                      <td className="w-[400px] border border-[#CAC8B3]  p-2 text-left  justify-start text-black text-base font-semibold font-['Inter']">
                        {record.amount !== undefined && record.amount !== ""
                          ? `₹${record.amount}`
                          : ""}
                      </td>
                      <td className="w-[600px] border border-[#CAC8B3]  p-2 text-left  justify-start text-black text-base font-semibold font-['Inter']">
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

      <main className="block sm:hidden flex-1 bg-[#F0EADC] px-2 py-2 overflow-y-auto min-h-screen">
        {/* Header */}
        <div className="flex items-center mb-4">
          <img
            src={teacher?.photo || "/men.png"}
            alt="Teacher"
            className="w-[64px] h-[84px] rounded-md object-cover"
          />
          <div className="ml-4 text-left">
            <p className="text-[#000] font-semibold font-[poppins] text-xs">
              Name: {teacher.name}
            </p>
            <p className="font-semibold font-[poppins] text-xs">
              Ph No: {teacher.phone}
            </p>
            <p className="font-semibold font-[poppins] break-all text-xs">
              Email: {teacher.email}
            </p>
          </div>
        </div>

        <div className="border border-[#A3A68A] -mx-4 mb-5"></div>

        {/* Stats Cards */}
        <div
          className="flex justify-center gap-4 flex-
         mb-6"
        >
          <div className="bg-[#99D3FF] w-[40%] min-w-32 h-24 p-3 rounded-[10px] shadow flex flex-col justify-between">
            <p className="text-sky-800 text-sm flex gap-2 font-semibold">
              <img src="/Group 77.png" alt="" className="w-5 h-5" /> Total 
            </p>
            <p className="text-sky-800 text-xl font-bold">
              ₹{totalEarnings.toLocaleString()}
            </p>
          </div>

          <div className="bg-[#FAC1C1] w-[40%] min-w-32 h-24 p-3 rounded-[10px] shadow flex flex-col justify-between">
            <p className="text-red-800 text-sm flex gap-2 font-semibold">
              <img src="/pending.png" alt="" className="w-5 h-5" /> Pending
            </p> 
            <p className="text-red-800 text-xl font-bold">
              ₹{pendingAmount.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Salary Table */}
        <div className="rounded-md overflow-x-auto">
          <div className="w-[400px]">
            <div className="h-10 flex items-center pl-3  bg-[#D3DABE] text-black text-base font-semibold rounded-t-md">
              Salary History
            </div>
            <table className="min-w-[400px] border border-[#CAC8B3] border-collapse text-sm">
              <thead>
                <tr className="bg-[#576238] text-white">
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
                    <tr key={month} className="border-t border-[#CAC8B3]">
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
