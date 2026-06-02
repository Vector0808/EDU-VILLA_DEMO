import React, { useState } from "react";
import { redirect } from "react-router";
import Sidemenu from "./Sidemenu";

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
     <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[#586734] sticky top-0 left-0">
      <Sidemenu />
    </aside>

   <main className="overflow-x-auto w-[1127px]  h-screen bg-white">
        <div className="bg-[#F0EADC] min-h-screen  pb-[30px] text-gray-800">
      <div>
          {/* Header */}
          <div className="hidden sm:flex flex-row gap-[30px]">
            <img
              src={student.photo || "/men.png"}
              alt="Student"
              className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
            />
            <div className="flex mt-[30px] gap-[30px]">
              <p className="text-black text-sm font-semibold">
                Name: {student.name}
              </p>
              <p className="text-black text-sm font-semibold">
                Class: {student.class}
              </p>
              <p className="text-black text-sm font-semibold">
                Ph No: {student.phone}
              </p>
              <p className="text-black text-sm font-semibold">
                Email: {student.email}
              </p>
            </div>
          </div>

          <div className="sm:hidden flex items-start mb-[10px] mt-[22px] px-3">
            <img
              src={student.photo || "/men.png"}
              alt="Student"
              className="w-[64px] h-[84px] rounded-full object-cover"
            />
            <div className="ml-[20px] space-y-1">
              <div className="flex items-start">
                <span className="w-[90px] font-semibold text-xs font-[Poppins] text-black">Name :</span>
                <span className="font-semibold text-xs font-[Poppins] text-black break-words">{student.name}</span>
              </div>
              <div className="flex items-start">
                <span className="w-[90px] font-semibold text-xs font-[Poppins] text-black">Class :</span>
                <span className="font-semibold text-xs font-[Poppins] text-black">{student.class}</span>
              </div>
              <div className="flex items-start">
                <span className="w-[90px] font-semibold text-xs font-[Poppins] text-black">Ph No :</span>
                <span className="font-semibold text-xs font-[Poppins] text-black">{student.phone}</span>
              </div>
              <div className="flex items-start">
                <span className="w-[90px] font-semibold text-xs font-[Poppins] text-black">Email :</span>
                <span className="font-semibold text-xs font-[Poppins] text-black break-words">{student.email}</span>
              </div>
            </div>
          </div>

          <div className="border-b sm:mt-[5.7px] mb-[30px] border-[#A3A68A]" />

      {/* Main Content */}
      <div className="flex-1  ">
        

 <h2 className="justify-start text-black text-5xl font-semibold font-['Poppins'] capitalize mb-[30px] ml-[35px] ">FEE COLLECTION</h2>

        <div className="max-w-md space-y-4">
        <div>
  <h3 className="ml-[30px] mt-[30px] mb-[10px] justify-start text-black text-lg font-semibold font-['Poppins']">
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
      className="flex items-center justify-between  ml-[30px] w-[539px] mb-[6px] px-4 h-12 rounded-[10px] border border-black cursor-pointer text-black text-xl font-semibold font-['Poppins']"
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
            <label className="text-center justify-start text-black text-lg font-semibold font-['Poppins']">Enter UPI ID</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="username@upi"
              className="w-[539px] h-11  px-2 bg-zinc-100 rounded-[10px] border border-black mt-[5px] "
            />
          </div>

          <button onClick={HandleClick} className="w-[539px] cursor-pointer h-11 px-52 py-2.5 bg-black rounded-[10px] inline-flex justify-center items-center gap-2 ml-[30px]">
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
