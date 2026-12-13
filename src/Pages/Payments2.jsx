import React, { useState } from "react";
import { redirect } from "react-router";
import Sidemenu from "./Sidemenu";
import ThemeToggle from "../components/ThemeToggle";

const Payments2 = () => {


  const [method, setMethod] = useState("Google Pay");
  const [upiId, setUpiId] = useState("");
  const [student, setstudent] = useState({
    name:'',
    phone:"",
    email:"",
   
  })
 
  const totalAmount = 1800; 

  const HandleClick = () => {
    if (method === "BHIM UPI") {
      redirect("/bhim-upi");
    }
    if (method === "Google Pay") {
      redirect("/google-pay");
    }
    if (method === "PhonePe") {
      redirect("/phone-pe");
    }
    if (method === "Paytm") {
      redirect("/paytm");
    }
  }

  return (
  <div className="flex h-screen">
     <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
      <Sidemenu />
    </aside>

   <main className="overflow-x-auto w-[1127px]  h-screen bg-[var(--bg-app)]">
        <div className="bg-[var(--bg-app)] min-h-screen  pb-[30px] text-[var(--text-primary)]">
      <div>
          {/* Header */}
          <div className="hidden sm:flex flex-row justify-between items-center pr-8">
            <div className="flex flex-row gap-[30px]">
              <img
                src={student.photo || "/men.png"}
                alt="Student"
                className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
              />
              <div className="flex mt-[30px] gap-[30px]">
                <p className="text-[var(--text-primary)] text-sm font-semibold">
                  Name: {student.name}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold">
                  Class: {student.class}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold">
                  Ph No: {student.phone}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-semibold">
                  Email: {student.email}
                </p>
              </div>
            </div>
            <ThemeToggle className="mt-3" />
          </div>

          <div className="sm:hidden flex items-start justify-between mb-[10px] mt-[22px] px-3">
            <div className="flex items-start flex-1 min-w-0">
              <img
                src={student.photo || "/men.png"}
                alt="Student"
                className="w-[64px] h-[84px] rounded-full object-cover"
              />
              <div className="ml-[20px] space-y-1 flex-1 min-w-0">
                <div className="flex items-start">
                  <span className="w-[90px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Name :</span>
                  <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)] break-words">{student.name}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[90px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Class :</span>
                  <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.class}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[90px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Ph No :</span>
                  <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.phone}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[90px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Email :</span>
                  <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)] break-words">{student.email}</span>
                </div>
              </div>
            </div>
            <ThemeToggle className="ml-2" />
          </div>

          <div className="border-b sm:mt-[5.7px] mb-[30px] border-[var(--border-divider)]" />

      {/* Main Content */}
      <div className="flex-1  ">
        

 <h2 className="justify-start text-[var(--text-primary)] text-5xl font-semibold font-['Poppins'] capitalize mb-[30px] ml-[35px] ">FEE COLLECTION</h2>

        <div className="max-w-md space-y-4">
        <div>
  <h3 className="ml-[30px] mt-[30px] mb-[10px] justify-start text-[var(--text-primary)] text-lg font-semibold font-['Poppins']">
    Select Payment Method
  </h3>

  {[
    { name: "Google Pay", img: "/gpay.png" },
    { name: "PhonePe", img: "/phpe.png" },
    { name: "Paytm", img: "/paytm.png" },
    { name: "BHIM UPI", img: "/bhim.png" },
  ].map((option) => (
    <label
      key={option.name}
      className="flex items-center justify-between  ml-[30px] w-[539px] mb-[6px] px-4 h-12 rounded-[10px] border border-[var(--border-dark)] cursor-pointer text-[var(--text-primary)] text-xl font-semibold font-['Poppins']"
    >
      {/* left side (image + text) */}
      <span className="flex items-center gap-3">
        <img src={option.img} alt={option.name} className="h-10 w-10" />
        {option.name}
      </span>

      {/* radio */}
      <input
        type="radio"
        name="payment"
        value={option.name}
        checked={method === option.name}
        onChange={(e) => setMethod(e.target.value)}
        className="form-radio h-5 w-5 text-blue-600"
      />
    </label>
  ))}
</div>

          <div className="ml-[30px] mt-[63px]">
            <label className="text-center justify-start text-[var(--text-primary)] text-lg font-semibold font-['Poppins']">Enter UPI ID</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="username@upi"
              className="w-[539px] h-11  px-2 bg-[var(--bg-input-card)] text-[var(--text-input)] placeholder:text-[var(--placeholder-input)] rounded-[10px] border border-[var(--border-dark)] mt-[5px] "
            />
          </div>

          <button onClick={HandleClick} className="w-[539px] cursor-pointer h-11 px-52 py-2.5 bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] rounded-[10px] inline-flex justify-center items-center gap-2 ml-[30px]">
           <span className="text-center justify-start text-white text-base font-semibold font-['Poppins']"> Pay Now {totalAmount}₹</span> 
          </button>
        </div>
      </div>
    </div>
    </div>
    </main>
  </div>
  );
};

export default Payments2;
