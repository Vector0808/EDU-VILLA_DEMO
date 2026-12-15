/* eslint-disable no-unused-vars */
import React, { useCallback, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidemenu from "./Sidemenu";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { useCardRefresh } from "../hooks/useCardRefresh";
import API from "../API/axiosConfig";
import { toast } from "react-toastify";
import { Download, CreditCard, Landmark, ReceiptText, ImagePlus } from "lucide-react";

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
  const [receiptFile, setReceiptFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [payingFor, setPayingFor] = useState(null);

  const fetchPaymentData = useCallback(async () => {
    const studentId = localStorage.getItem("student_Id");
    const token = localStorage.getItem("token");

    if (!token || !studentId) return;

    setLoading(true);
    try {
      const res = await API.get(
        `/api/student/payment/fee-structure/${month || "January"}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setStudent(res.data.student || {});

      // only update fees if month selected
      if (month) {
        setFees(res.data.fee_structure || {});
      }
    } catch (err) {
      console.error("Error fetching payment data:", err);
    } finally {
      setLoading(false);
    }
  }, [month]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    feeBreakdown: fetchPaymentData,
  });

  useEffect(() => {
    fetchPaymentData();
  }, [fetchPaymentData]);

  const handlePayment = async (paymentFor) => {
  try {
    if (!month) {
      toast.warning("Please select a month first");
      return;
    }

    setPayingFor(paymentFor);
    const token = localStorage.getItem("token");

    const res = await API.post(
      "/api/student/pay-now/initiate-payment",
      {
        month: month,
        payment_for: paymentFor
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = res.data;

    // UAE - STRIPE
    if (paymentFor === "uae") {
      if (!data.checkout_url) {
        throw new Error("Stripe checkout URL missing");
      }

      window.location.href = data.checkout_url;
      return;
    }

    // INDIA - RAZORPAY
    if (paymentFor === "india") {
      const options = {
        key: data.razorpay_key,
        amount: Number(data.amount) * 100,
        currency: data.currency || "INR",
        name: "School Fee Payment",
        description: "Monthly fee collection",
        order_id: data.order_id,

        handler: function () {
          toast.info("Payment completed. Awaiting server verification.");
        },

        prefill: {
          name: student.FullName,
          email: student.email,
          contact: student.phone
        },

        theme: { color: "#3399cc" }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    }

  } catch (err) {
    console.error("Payment Error:", err.response?.data || err);
    toast.error(err.response?.data?.error || err.message || "Payment Failed");
  } finally {
    setPayingFor(null);
  }
};
  

  const totalAmount = fees.Total || 0;

  // const handlePayment = async () => {
  //   try {
  //     const token = localStorage.getItem("token");

  //     const res = await API.post(
  //       "/api/student/pay-now/initiate-payment",
  //       { month: month, upi_id: "test@upi" },
  //       { headers: { Authorization: `Bearer ${token}` } }
  //     );

  //     const data = res.data;
      

  //     const options = {
  //       key: data.razorpay_key,
  //       amount: data.amount * 100,
  //       currency: data.currency,
  //       name: "School Fee Payment",
  //       description: "Monthly fee collection",
  //       order_id: data.order_id,
  //       handler: function (response) {
  //         alert("Payment Successful!");
  //       },
  //       prefill: {
  //         name: student.name,
  //         email: student.email,
  //         contact: student.phone,
  //       },
  //       theme: { color: "#3399cc" },
  //     };

  //     const rzp = new window.Razorpay(options);
  //     rzp.open();
  //   } catch (err) {
  //     console.error("Payment Error:", err);
  //     alert("Payment Failed ❌");
  //   }
  // };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setReceiptFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUploadReceipt = async () => {
    if (!receiptFile) {
      toast.warning("Please select a file first");
      return;
    }
    if (!month) {
      toast.warning("Please select a month first");
      return;
    }
    
    setUploading(true);
    const formData = new FormData();
    formData.append("receipt", receiptFile);
    formData.append("month", month);
    
    try {
      const token = localStorage.getItem("token");
      await API.post("/api/student/payment/upload-receipt", formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });
      toast.success("Receipt uploaded successfully. Waiting for admin approval.");
      setReceiptFile(null);
      setPreview(null);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(error.response?.data?.error || "Failed to upload receipt");
    } finally {
      setUploading(false);
    }
  };

  // if (loading) return <div className="p-6 text-lg">Loading payment details...</div>;

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidemenu />

      <main className="flex-1 overflow-y-auto w-full bg-[var(--bg-app)]">
        <div className="w-full min-h-screen pb-[30px] text-[var(--text-primary)] bg-[var(--bg-app)]">

          {/*  STUDENT HEADER (Responsive) */}
          <div className="hidden sm:flex flex-row justify-between items-center pr-8">
            <div className="flex flex-row gap-[30px]">
              <img
                src={student.photo || "/men.png"}
                alt="Student"
                className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
              />
              <div className="flex mt-[30px] gap-[30px]">
                <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                  Name: {student.FullName}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                  Class: {student.classname || student.class_id}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                  Roll No: {student.rollNo}
                </p>
                <p className="text-[var(--text-primary)] text-sm font-[Poppins] font-semibold">
                  Ph No: {student.phone}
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
                <div className="flex items-start w-full">
                  <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Name :</span>
                  <span className=" flex-1 min-w-0 font-semibold text-xs font-[Poppins] text-[var(--text-primary)] truncate ">{student.FullName}</span>
                </div>
                <div className="flex items-start w-full">
                  <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Class :</span>
                  <span className=" flex-1 min-w-0 font-semibold text-xs font-[Poppins] text-[var(--text-primary)] truncate ">{student.classname || student.class_id}</span>
                </div>
                <div className="flex items-start w-full">
                  <span className="w-[52px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Roll No :</span>
                  <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.rollNo}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[50px] font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">Ph No :</span>
                  <span className="font-semibold text-xs font-[Poppins] text-[var(--text-primary)]">{student.phone}</span>
                </div>
              </div>
            </div>
            <ThemeToggle className="ml-2" />
          </div>

          <div className="border-b sm:mt-[5.7px] mb-[30px] border-[var(--border-divider)]" />

          {/* PAGE TITLE */}
          <h2 className="text-[var(--text-primary)] text-5xl font-semibold capitalize mb-[30px] ml-[35px] max-sm:text-2xl max-sm:ml-2 max-sm:text-center">
            FEE COLLECTION
          </h2>

          {/* Month Selector - Mobile full width */}
          <div className="mb-[15px] max-sm:flex max-sm:justify-center">
            <SelectDropdown
              size="md"
              wrapperClassName="ml-[35px] min-w-[180px] max-sm:ml-0 max-sm:w-[90%]"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >
              <option value="">Select Month</option>
              {[
                "January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December",
              ].map((m) => (
                 <option key={m}>{m}</option>
              ))}
            </SelectDropdown>
          </div>

          {/*  TWO COLUMN LAYOUT */}
          <div className="flex flex-row max-sm:flex-col gap-[50px] w-full mt-[10px]">
            {/* LEFT SIDE (Table + Buttons) */}
            <div className="max-w-[600px] w-full max-sm:px-3 flex-shrink-0">

              <table className="w-full text-left border-collapse max-sm:w-full">
                <thead>
                  <tr>
                    <th colSpan={2}>
                      <div className="ml-[30px] mr-[40px] w-[85%] border-b border-[var(--border-divider-warm)] max-sm:ml-0 max-sm:mr-0 max-sm:w-full">
                        <div className="pb-[10px] text-lg text-[var(--text-primary)] font-semibold flex items-center justify-between gap-2">
                          <span>FEE BREAKDOWN</span>
                          <RefreshButton
                            loading={isRefreshing("feeBreakdown")}
                            onRefresh={() => refreshCard("feeBreakdown")}
                            ariaLabel="Refresh Fee Breakdown"
                          />
                        </div>
                      </div>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {Object.entries(fees).map(([item, amount]) => (
                    <tr key={item}>
                      <td colSpan={2}>
                        <div className="ml-[50px] mr-[40px] w-[80%] border-b border-[var(--border-divider-warm)]
                        max-sm:ml-0 max-sm:mr-0 max-sm:w-full">
                          <div className="flex justify-between py-3 text-lg text-[var(--text-primary)] font-semibold max-sm:text-base">
                            <span>{item}</span>
                            <span>{amount}</span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}

                  <tr>
                    <td colSpan={2}>
                      <div className="ml-[50px] mr-[40px] w-[80%] border-[var(--border-divider-warm)] max-sm:ml-0 max-sm:mr-0 max-sm:w-full">
                        <div className="flex justify-between py-3 text-lg text-[var(--text-primary)] font-bold max-sm:text-base">
                          <span>TOTAL AMOUNT</span>
                          <span>{totalAmount}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Payment Buttons */}
              <div className="flex flex-col gap-4 mt-[20px] ml-[30px] max-sm:ml-0">
              payment button 


<button
  onClick={() => handlePayment("india")}
  disabled={Boolean(payingFor)}
  className="w-[539px] h-11 bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] rounded-[10px] flex justify-center items-center text-white font-semibold max-sm:w-full max-sm:h-12 transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
>
  {payingFor === "india" ? (
    <ActionButtonLoader variant="payment" label="Sending ₹..." />
  ) : (
    "Pay to Indian Account"
  )}
</button>

<button
  onClick={() => handlePayment("uae")}
  disabled={Boolean(payingFor)}
  className="w-[539px] h-11 bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] rounded-[10px] flex justify-center items-center text-white font-semibold max-sm:w-full max-sm:h-12 transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
>
  {payingFor === "uae" ? (
    <ActionButtonLoader variant="payment" label="Sending ₹..." />
  ) : (
    "Pay to UAE Account"
  )}
</button>

                {/* Upload Receipt */}
                <div className="w-[539px] max-sm:w-full">
                  <label className="w-full h-11 border-2 border-dashed border-[#5A7E8F] bg-[var(--bg-app)] text-[var(--text-brand)] font-semibold text-lg flex justify-center items-center rounded-[10px] cursor-pointer hover:bg-black/5 transition-colors">
                    <input type="file" className="hidden" accept="image/*,.pdf" onChange={handleFileChange} />
                    Update Receipt <ImagePlus className="ml-2 w-5 h-5 text-[#5A7E8F]" />
                  </label>
                  
                  <p className="text-[10px] text-center text-[var(--text-muted)] font-semibold mt-1 w-full">
                    Upload the screenshot or receipt of the payment paid directly through any payment app not by our software
                  </p>

                  {preview && (
                    <div className="mt-4 flex flex-col items-center border border-[var(--border-input)] p-4 rounded-xl bg-[var(--bg-card)] shadow-sm">
                      <p className="text-sm font-semibold mb-2 text-[var(--text-primary)]">Receipt Preview</p>
                      <img src={preview} alt="Receipt Preview" className="max-h-48 object-contain mb-3 rounded-md border border-[var(--border-card)]" />
                      <div className="flex gap-4">
                        <button 
                          onClick={() => { setPreview(null); setReceiptFile(null); }} 
                          className="bg-red-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-600 transition-colors"
                          disabled={uploading}
                        >
                          Cancel
                        </button>
                        <button 
                          onClick={handleUploadReceipt} 
                          className="bg-green-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-green-700 transition-colors flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                          disabled={uploading}
                        >
                          {uploading ? (
                            <ActionButtonLoader variant="upload" label="Uploading Receipt..." />
                          ) : (
                            "Submit Receipt"
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* RIGHT SIDE (Animation instead of text) */}
            <div className="flex-1 flex justify-center items-center max-sm:hidden mr-10 pb-20">
              <div className="relative w-72 h-72 flex items-center justify-center">
                {/* Rotating Dashed Circle */}
                <div className="absolute inset-0 border-[3px] border-dashed border-[var(--border-brand)] rounded-full animate-[spin_12s_linear_infinite] opacity-40"></div>
                
                {/* Floating Icons */}
                <div className="absolute top-0 -mt-6 animate-bounce">
                  <div className="bg-[var(--bg-card)] p-3 rounded-full shadow-md border border-[var(--border-card)]">
                    <CreditCard className="w-8 h-8 text-[var(--text-brand)]" />
                  </div>
                </div>
                
                <div className="absolute bottom-0 -mb-6 animate-bounce delay-150">
                  <div className="bg-[var(--bg-card)] p-3 rounded-full shadow-md border border-[var(--border-card)]">
                    <Landmark className="w-8 h-8 text-[var(--text-info)]" />
                  </div>
                </div>

                <div className="absolute left-0 -ml-6 animate-bounce delay-300">
                  <div className="bg-[var(--bg-card)] p-3 rounded-full shadow-md border border-[var(--border-card)]">
                    <ReceiptText className="w-8 h-8 text-[var(--text-success)]" />
                  </div>
                </div>

                {/* Center Content */}
                <div className="bg-[var(--bg-brand-strong)] text-white w-36 h-36 rounded-full flex flex-col justify-center items-center shadow-2xl animate-pulse">
                  <span className="font-bold text-lg">PAY FEES</span>
                  <span className="text-xs mt-1 opacity-80">Online & Offline</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Payment1;
 