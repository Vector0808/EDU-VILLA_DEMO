/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidemenu from "./Sidemenu";
import API from "../API/axiosConfig";
import { Download } from "lucide-react";

const Payment1 = () => {
  const [month, setMonth] = useState("");
  const [student, setStudent] = useState({
    name: "",
    phone: "",
    email: "",
    class: "",
    photo: "",
    rollNo: "",
  });
  const [fees, setFees] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const studentId = localStorage.getItem("student_Id");
    const token = localStorage.getItem("token");

    if (!month || !token || !studentId) return;

    API.get(`/api/student/payment/fee-structure/${month}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        setStudent(res.data.student || {});
        setFees(res.data.fee_structure || {});
      })
      .catch((err) => console.error("Error fetching payment data:", err))
      .finally(() => setLoading(false));
     ;
  }, [month]);
  

  const totalAmount = fees.Total || 0;

  const handlePayment = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/api/student/pay-now/initiate-payment",
        { month: month, upi_id: "test@upi" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const data = res.data;
      

      const options = {
        key: data.razorpay_key,
        amount: data.amount * 100,
        currency: data.currency,
        name: "School Fee Payment",
        description: "Monthly fee collection",
        order_id: data.order_id,
        handler: function (response) {
          alert("✅ Payment Successful!");
        },
        prefill: {
          name: student.name,
          email: student.email,
          contact: student.phone,
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment Error:", err);
      alert("Payment Failed ❌");
    }
  };

  // if (loading) return <div className="p-6 text-lg">Loading payment details...</div>;

  return (
    <div className="flex h-screen  max-sm:h-auto">

      <Sidemenu />

      <main className="overflow-x-auto flex-1 h-screen bg-white max-sm:h-auto">
        <div className="bg-[#F0EADC] h-screen pb-[30px] text-gray-800 max-sm:min-h-0">

          {/* ✅ STUDENT HEADER (Responsive) */}
          <div className="flex flex-row gap-[30px] sm:mt-0  max-sm:flex-row max-sm:items-center max-sm:gap-2 ">
            <img
               src={student.photo || "/men.png"}
              alt="profile"
              className="sm:w-[40px] sm:h-[51px] mt-2 w-[64px] h-[84px] ml-[15px] sm:mt-[10px] sm:ml-[30px] sm:pb-[4px] object-cover rounded-xl sm:rounded-full"
            />

            <div className="flex mt-[10px] gap-[300px] max-sm:flex-col max-sm:gap-0 max-sm:text-center  ml-2 ">
              <div className="flex flex-col justify-center items-start sm:gap-2 max-sm:items-right">
                <p className="text-black sm:text-sm text-xs font-[poppins] font-semibold capitalize">
                  Name: {student.FullName}
                </p>
                <p className="text-black sm:text-sm text-xs font-[poppins] font-semibold capitalize">
                  Class: {student.classname || student.class_id}
                </p>
              </div>

              <div className="flex flex-col justify-center items-start sm:gap-2 max-sm:items-right">
                <p className="text-black sm:text-sm text-xs font-[poppins] font-semibold capitalize">
                  Ph No: {student.phone}
                </p>
                <p className="text-black sm:text-sm text-xs font-[poppins] font-semibold capitalize">
                   Roll No: {student.rollNo}
                </p>
              </div>
            </div>
          </div>

          <div className="border-b sm:mt-[5.7px] mt-2 mb-[30px] border-[#A3A68A] max-sm:mb-4"></div>

          {/* PAGE TITLE */}
          <h2 className="text-black text-5xl font-semibold capitalize mb-[30px] ml-[35px] max-sm:text-2xl max-sm:ml-2 max-sm:text-center">
            FEE COLLECTION
          </h2>

          {/* ✅ Month Selector - Mobile full width */}
          <div className="mb-[15px] max-sm:flex max-sm:justify-center">
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="p-2 ml-[35px] text-center text-black text-lg font-semibold capitalize outline-1 rounded-[5px] outline-[#576238]
              max-sm:ml-0 max-sm:w-[90%]"
            >
              <option value="">Select Month</option>
              {[
                "January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December",
              ].map((m) => (
                 <option key={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* ✅ Fee Breakdown */}
          <div className="max-w-[600px] max-sm:w-full max-sm:px-3">

            <table className="w-full text-left border-collapse max-sm:w-full">
              <thead>
                <tr>
                  <th colSpan={2}>
                    <div className="ml-[30px] mr-[40px] w-[85%] border-b border-[#A09C92] max-sm:ml-0 max-sm:mr-0 max-sm:w-full">
                      <div className="pb-[10px] text-lg text-black font-semibold max-sm:text-center">
                        FEE BREAKDOWN
                      </div>
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody>
                {Object.entries(fees).map(([item, amount]) => (
                  <tr key={item}>
                    <td colSpan={2}>
                      <div className="ml-[50px] mr-[40px] w-[80%] border-b border-[#A09C92]
                      max-sm:ml-0 max-sm:mr-0 max-sm:w-full">
                        <div className="flex justify-between py-3 text-lg text-black font-semibold max-sm:text-base">
                          <span>{item}</span>
                          <span>{amount}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}

                {/* TOTAL */}
                {/*}<tr>
                  <td colSpan={2}>
                    <div className="ml-[50px] mr-[50px] w-[80%] max-sm:ml-0 max-sm:mr-0 max-sm:w-full">
                      <div className="flex justify-between py-3 text-lg text-black font-semibold max-sm:text-base">
                        <span>TOTAL AMOUNT</span>
                        <span>{totalAmount}</span>
                      </div>
                    </div>
                  </td>
                </tr>*/}
              </tbody>
            </table>

            {/* ✅ Payment Button (Full width on mobile) */}
            <button
              onClick={handlePayment}
              className="mt-[30px] w-[539px] h-11 ml-[30px] bg-black rounded-[10px] 
              flex justify-center items-center text-white font-semibold
              max-sm:w-full max-sm:ml-0 max-sm:h-12"
            >
              Proceed to Pay ₹ {totalAmount}
            </button>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Payment1;
