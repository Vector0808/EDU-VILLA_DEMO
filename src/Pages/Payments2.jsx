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
       <div className="flex flex-row gap-[30px]  ">
          <img
            src="/men.png"
            className="w-[40px] h-[51px] mt-[15px] mb-[10px] ml-[30px] "
          />

          <div className="flex mt-[10px] gap-[300px] ">
           <div className="flex flex-col justify-center items-start  gap-2 ">
             <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
                Name: {student.name}
            </p>

               <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
                class: {student.class}
            </p>
           </div>
           <div className="flex flex-col justify-center items-start gap-2">
                 <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
              Ph No: {student.phone}
            </p>
            <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
             Email: {student.email}
            </p>
           </div>
          </div>
        </div>
        <div className="border-b -mx-0.25 mb-[30px] border-[#A3A68A]"></div>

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
