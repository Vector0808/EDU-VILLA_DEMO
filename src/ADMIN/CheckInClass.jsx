import React, { useCallback, useEffect, useState } from "react";
import API from "../API/axiosConfig.js";
import { Check, Trash, Loader2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ADSidemenu from "./ADSidemenu";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import Delete from "./Delete.jsx";
import UpdateStudent from "./UpdateStudent.jsx";
import ThemeToggle from "../components/ThemeToggle";
import RefreshButton from "../components/RefreshButton";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { toast } from "react-toastify";
import { useCardRefresh } from "../hooks/useCardRefresh";

const CheckInClass = () => {
  const [student, setStudent] = useState("");
  console.log(student.id);
  const [examName, setExamName] = useState("Select Term");
  const [active, setActive] = useState(null);

  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
  const { Id } = useParams();

  const [remarks, setRemarks] = useState("");
  const [remarksLoading, setRemarksLoading] = useState(false);
  const [resultUploading, setResultUploading] = useState(false);
  const [admitUploading, setAdmitUploading] = useState(false);
  const [paidLoading, setPaidLoading] = useState(false);
  const [feePayLoading, setFeePayLoading] = useState(false);
  const [fileNames, setFileNames] = useState({ result: "", admit: "" });
  const [attendance, setAttendance] = useState(0); // dummy percentage
  const [fee, setFee] = useState({
    monthly: 0,
    sports: 0,
    others: 0,
    total: 0,
  });
  const navigate = useNavigate();

  const fetchStudent = useCallback(async () => {
    try {
      const res = await API.get(`/api/admin/student/checkin/${Id}/detail`);
      setStudent(res.data);
      setAttendance(res.data.attendance_percentage); // Use actual data if available
    } catch (err) {
      console.error("Error fetching student:", err);
    }
  }, [Id]);

  useEffect(() => {
    fetchStudent();
  }, [fetchStudent]);

  const handleRemarksSubmit = async (student_Id) => {
    try {
      if (!student || !student_Id) {
        toast.warning("Invalid student or ID");
        return;
      }
      if (!examName || examName === "Select term" || examName === "Select Term") {
        toast.warning("Please select an exam name");
        return;
      }
      setRemarksLoading(true);
      await API.post(`/api/admin/student/${Id}/remarks`, {
        remarks,
        exam_name: examName,
      });
      toast.success("Remarks submitted!");
      setRemarks("");
    } catch (err) {
      console.error("Error uploading remarks:", err);
      toast.error(err.response?.data?.error || "Failed to submit remarks");
    } finally {
      setRemarksLoading(false);
    }
  };

  const handlepaid = async (student_Id) => {
    if (!selectedMonth || selectedMonth === "Month") {
      toast.warning("Please select a month first");
      return;
    }

    setPaidLoading(true);
    try {
      await API.post("/api/admin/cash/mark-paid", {
        student_id: student_Id,
        month: selectedMonth,
      });

      toast.success(`Fee marked as PAID for ${selectedMonth}`);
    } catch (err) {
      console.error("Error marking fee as paid:", err.response?.data || err);
      toast.error(err.response?.data?.error || "Failed to mark fee as paid");
    } finally {
      setPaidLoading(false);
    }
  };

  // eslint-disable-next-line no-unused-vars
  const handleFileUpload = async (e, type, student_id) => {
    const file = e.target.files[0];
    if (!file) return;

    if (type === "result") {
      setResultUploading(true);
      setFileNames((prev) => ({ ...prev, result: file.name }));
    } else if (type === "admit") {
      setAdmitUploading(true);
      setFileNames((prev) => ({ ...prev, admit: file.name }));
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("exam_name", examName);
    formData.append("student_id", String(student.id));

    try {
      await API.post(`/api/admin/upload/${type}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success(`${type} uploaded successfully!`);
    } catch (err) {
      console.error("File upload error:", err);
      toast.error(err.response?.data?.error || `Failed to upload ${type}`);
    } finally {
      if (type === "result") {
        setResultUploading(false);
      } else if (type === "admit") {
        setAdmitUploading(false);
      }
      e.target.value = null; // reset input
    }
  };

  const [selectedMonth, setSelectedMonth] = useState("Month");
  const handleFeePayment = async () => {
    if (!selectedMonth || selectedMonth === "Month") {
      toast.warning("Please select a month!");
      return;
    }

    setFeePayLoading(true);
    try {
      // Step 1: Create order from backend
      const res = await API.post("/api/admin/proceedToPay/forStudent", {
        student_id: student.id,
        month: selectedMonth,
        upi_id: "tausif@upi",
      });

      const { order_id, razorpay_key, amount, currency } = res.data;

      // Step 2: Initialize Razorpay payment
      const options = {
        key: razorpay_key,
        amount: amount,
        currency: currency,
        name: "School Fee Payment",
        description: `Fee payment for ${selectedMonth}`,
        order_id: order_id,
        handler: async function (response) {
          try {
            const verifyRes = await API.post("/api/admin/verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              month: selectedMonth,
            });
            toast.success("Payment successful and verified!");
            console.warn("Verify Response:", verifyRes.data);
          } catch (verifyErr) {
            console.error(
              "Verification failed:",
              verifyErr.response?.data || verifyErr
            );
            toast.error("Payment verification failed!");
          }
        },
        prefill: {
          name: student.name,
          email: admininfo?.email,
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

      rzp.on("payment.failed", function (response) {
        console.error("Payment failed:", response.error);
        toast.error("Payment failed. Please try again.");
      });
    } catch (err) {
      console.error("Fee payment error:", err.response?.data || err);
      toast.error("Failed to create order. Please try again.");
    } finally {
      setFeePayLoading(false);
    }
  };

  const fetchFeeDetails = useCallback(async () => {
    if (!selectedMonth || !student?.id) return;
    try {
      const res = await API.get(
        `/api/admin/collect-fee/${selectedMonth}?student_id=${student.id}`
      );
      const data = res.data.fee_structure;

      setFee({
        monthly: data.school_fee,
        sports: data.sports_fee,
        others: data.other_fee,
        total: data.total,
      });
    } catch (err) {
      console.error("Fee fetch error:", err.response?.data || err);
    }
  }, [selectedMonth, student]);

  useEffect(() => {
    fetchFeeDetails();
  }, [fetchFeeDetails]);

  const { refreshCard, isRefreshing } = useCardRefresh({
    studentDetails: fetchStudent,
    feeBreakdown: fetchFeeDetails,
  });
 
  // if (!student) return <div>Loading...</div>;

  return (
    <div className=" mx-  flex h-screen ">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
        <ADSidemenu />
      </aside>
      <main className="overflow-y-auto h-screen bg-[var(--bg-app)]">
        <div className="bg-[var(--bg-app)] text-[var(--text-primary)] w-full min-h-screen ">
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

          {/* Student Header */}
          <div className="flex items-center justify-between gap-3 mx-[10px] mb-[30px]">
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
                {student.name}
              </button>
            </div>
            <RefreshButton
              loading={isRefreshing("studentDetails")}
              onRefresh={() => refreshCard("studentDetails")}
              ariaLabel="Refresh Student Details and Attendance"
            />
          </div>

          {/* Personal Info */}
          <div className="h-[300px] w-auto  mr-[10px] ml-[10px] mb-6 bg-transparent rounded-4xl border border-[var(--border-primary)] ">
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
                          className="cursor-pointer flex items-center gap-1 justify-center "
                        >
                          <MdDelete /> <span>Delete</span>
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
                  <td className="px-4 py-2">Date of Birth: {student.dob}</td>
                  <td className="px-4 py-2">Village: {student.village}</td>
                </tr>
                <tr className="border-b border-[var(--border-divider-subtle)]">
                  <td className="px-4 py-2">
                    Admission No: {student.admissionNo}
                  </td>
                  <td className="px-4 py-2">P.O: {student.po}</td>
                </tr>
                <tr className="border-b border-[var(--border-divider-subtle)]">
                  <td className="px-4 py-2">Class: {student.classname}</td>
                  <td className="px-4 py-2">P.S: {student.ps}</td>
                </tr>
                <tr className="border-b border-[var(--border-divider-subtle)]">
                  <td className="px-4 py-2">Gender: {student.gender}</td>
                  <td className="px-4 py-2">Pin Code: {student.pinCode}</td>
                </tr>
                <tr className="border-b border-[var(--border-divider-subtle)]">
                  <td className="px-4 py-2">ID Mark: {student.idMark}</td>
                  <td className="px-4 py-2">District: {student.district}</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">
                    Blood Group: {student.bloodgroup}
                  </td>
                  <td className="px-4 py-2">State: {student.state}</td>
                </tr>
              </tbody>
            </table>
          </div>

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
                {attendance}
              </span>
            </div>
          </div>

          {/* Result Section */}
          <div className=" ml-[30px]     mt-[38px] mb-[18px] mr-[95px]">
            <table className="w-full  ">
              <thead>
                <tr>
                  <span className="">
                    {" "}
                    <th className=" justify-start  text-[var(--text-primary)] text-left text-2xl font-semibold font-['Poppins']">
                      Academic
                    </th>{" "}
                  </span>
                  <th className="text-left pb-2">
                    <SelectDropdown
                      size="sm"
                      wrapperClassName="min-w-[140px]"
                      value={examName}
                      onChange={(e) => setExamName(e.target.value)}
                    >
                      <option value="Select term">Select Term</option>
                      <option value="Term 1">Term 1</option>
                      <option value="Half Yearly">Half Yearly</option>
                      <option value="Final">Final</option>
                    </SelectDropdown>
                  </th>
                </tr>
              </thead>

              <tbody className="text-sm  font-['Poppins']">
                <tr className="border-t   border-[var(--border-primary)]">
                  <td className=" justify-start  text-[var(--text-primary)] text-3xl font-semibold font-['Poppins']">
                    {examName}
                  </td>
                  <td className="py-3 flex gap-2 justify-end">
                    <input
                      type="text"
                      placeholder="Remarks"
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      className=" opacity-90 text-center mr-[7px] text-[var(--text-primary)] placeholder:text-[var(--placeholder-input)] text-xl font-bold font-['Poppins'] w-36 h-10 px-2.5 py-2 bg-[var(--bg-input)] rounded-[10px] outline-[1px] outline-[var(--border-brand)]  outline-offset-[-1.50px] inline-flex justify-center items-center gap-2"
                    />
                    <button
                      onClick={handleRemarksSubmit}
                      disabled={remarksLoading}
                      className="bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] cursor-pointer w-10 h-10 text-white p-2 rounded-[10px] inline-flex justify-center items-center gap-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {remarksLoading ? (
                        <ActionButtonLoader variant="attendance" compact />
                      ) : (
                        <img src="/done-ring-round_svgrepo.com.png" alt="" />
                      )}
                    </button>
                  </td>
                </tr>

                <tr className="border-t border-[var(--border-primary)]">
                  <td className="justify-start text-[var(--text-primary)] text-2xl font-semibold font-['Poppins']">
                    Upload Result
                  </td>
                  <td className="py-3 text-right">
                    <input
                      type="file"
                      onChange={(e) => handleFileUpload(e, "result")}
                      className="hidden"
                      id="resultUpload"
                    />
                    <label
                      htmlFor={!resultUploading ? "resultUpload" : undefined}
                      className={`w-48 p-2 font-semibold font-['Poppins'] text-[#ffffff] bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] rounded-[10px] inline-flex justify-center items-center gap-3.5 ${!resultUploading ? 'cursor-pointer' : 'cursor-not-allowed opacity-80'}`}
                      style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                    >
                      {resultUploading ? (
                        <ActionButtonLoader
                          variant="upload"
                          label={fileNames.result || "Uploading..."}
                          className="max-w-full [&>span:last-child]:truncate [&>span:last-child]:max-w-[110px]"
                        />
                      ) : (
                        <>
                          Upload <img src="/Upload.png" alt="" className="w-5 h-5" />
                        </>
                      )}
                    </label>
                  </td>
                </tr>

                <tr className="border-t  border-[var(--border-primary)]">
                  <td className=" justify-start text-[var(--text-primary)] text-2xl font-semibold font-['Poppins']">
                    Admit Card
                  </td>
                  <td className="py-3   text-right">
                    <input
                      type="file"
                      onChange={(e) => handleFileUpload(e, "admit")}
                      className="hidden"
                      id="admitUpload"
                    />
                    <label
                      htmlFor={!admitUploading ? "admitUpload" : undefined}
                      className={`w-48 pb-2 py-3 font-semibold font-['Poppins'] text-[#ffffff] bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] rounded-[10px] inline-flex justify-center items-center gap-3.5 ${!admitUploading ? 'cursor-pointer' : 'cursor-not-allowed opacity-80'}`}
                      style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                    >
                      {admitUploading ? (
                        <ActionButtonLoader
                          variant="upload"
                          label={fileNames.admit || "Uploading..."}
                          className="max-w-full [&>span:last-child]:truncate [&>span:last-child]:max-w-[110px]"
                        />
                      ) : (
                        <>
                          Upload <img src="/Upload.png" alt="" className="w-5 h-5" />
                        </>
                      )}
                    </label>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="border-b border-[var(--border-primary)]"></div>

          {/* Collect Fee */}
          <div className="bg-transparent   ml-[30px]  ">
            {/* Header */}
            <div className="flex mt-[30px] justify-between pr-[30px] items-center mb-6">
              <div className="flex gap-[117px] items-center">
                <h4 className="text-[var(--text-brand)]  text-4xl font-semibold font-['Poppins'] capitalize ">
                  COLLECT FEE
                </h4>
                <SelectDropdown
                  size="md"
                  wrapperClassName="min-w-[155px]"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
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
                </SelectDropdown>
              </div>
              <RefreshButton
                loading={isRefreshing("feeBreakdown")}
                onRefresh={() => refreshCard("feeBreakdown")}
                ariaLabel="Refresh Fee Breakdown"
              />
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-2 ">
              {/* Left Side - Fee Breakdown */}
              <div>
                <h5 className=" justify-star ml-[52px] text-[var(--text-primary)] text-lg font-semibold font-['Poppins'] mb-2">
                  FEE BREAKDOWN
                </h5>
                <table className="w-full ml-[67px] justify-start text-[var(--text-primary)] text-lg font-semibold   font-['Poppins']">
                  <tbody>
                    <tr className="border-b  border-[var(--border-primary)]">
                      <td className="py-2">School monthly fee</td>
                      <td className="py-2 text-right">{fee.monthly}</td>
                    </tr>
                    <tr className="border-b border-[var(--border-primary)]">
                      <td className="py-2">Sports fee</td>
                      <td className="py-2 text-right">{fee.sports}</td>
                    </tr>
                    <tr className="border-b border-[var(--border-primary)]">
                      <td className="py-2">Others</td>
                      <td className="py-2 text-right">{fee.others}</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-bold">TOTAL AMOUNT</td>
                      <td className="py-2 text-right font-bold">{fee.total}</td>
                    </tr>
                  </tbody>
                </table>

                <button
                  onClick={handleFeePayment}
                  disabled={feePayLoading}
                  className="w-[539px] ml-[80px] mt-[10px] text-white font-semibold font-['Poppins']  h-11  bg-[var(--bg-btn-primary)] hover:bg-[var(--bg-btn-primary-hover)] rounded-[10px] flex  justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {feePayLoading ? (
                    <ActionButtonLoader variant="payment" label="Sending ₹..." />
                  ) : (
                    <span className="m-[137px]">
                      Proceed to Pay - {fee.total}$
                    </span>
                  )}
                </button>
              </div>

              {/* Right Side - Caution */}
              <div className="text-sm ml-[103px] mb-[63px] mr-[30px] mt-[95px] text-[var(--text-secondary)] ">
                <p className="w-24 text-center justify-start text-[var(--text-primary)] text-xl font-bold font-['Poppins'] underline">
                  CAUTION
                </p>
                <p className="mb-4 w-96 justify-start text-[var(--text-primary)] text-lg font-semibold font-['Poppins']">
                  If fees has been paid by cash then just click on the paid
                  button and the data will be saved.
                </p>
                <button
                  onClick={() => handlepaid(student.id)}
                  disabled={paidLoading}
                  className=" rounded-[10px] w-96 h-11 bg-[#59BE4C] text-white font-semibold py-3 flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {paidLoading ? (
                    <ActionButtonLoader variant="payment" label="Processing ₹..." />
                  ) : (
                    "PAID ✓"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      {active === "delete" && (
        <Delete
          studentID={student.id}
          onClose={() => {
            setActive(null);
          }}
        />
      )}
      {active === "edit" && (
        <UpdateStudent
          studentID={student.id}
          onClose={() => {
            setActive(null);
          }}
        />
      )}
    </div>
  );
};

export default CheckInClass;
