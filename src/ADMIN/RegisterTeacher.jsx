/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/axiosConfig";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { toast } from "react-toastify";
const RegisterTeacher = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
  const [teacherImage, setTeacherImage] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    mobile: "",
    gender: "",
    email: "",
    idMark: "",
    bloodGroup: "",
    village: "",
    po: "",
    ps: "",
    pinCode: "",
    district: "",
    state: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      setError("Full name is required");
      return false;
    }
    if (!formData.mobile.trim() || !/^\d{10}$/.test(formData.mobile)) {
      setError("Valid 10-digit mobile number is required");
      return false;
    }
    if (!formData.dob) {
      setError("Date of birth is required");
      return false;
    }
    return true;
  };

  {
    /*} const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      const payload = {
        ...formData,
        
      };

      const response = await fetch(
        "https://erp-backend-2-rajv.onrender.com/api/teachers/register-teacher",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          }, 
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      alert("Teacher registered successfully!");
      // Reset form
      setFormData({
        fullName: "",
        dob: "",
        mobile: "",
        gender: "",
        email: "",
        idMark: "",
        bloodGroup: "",
        
        village: "",
        po: "",
        ps: "",
        pinCode: "",
        district: "",
        state: "",
      });
      
    } catch (err) {
      console.error("Registration error:", err);
      const errMsg = err.message || "Error occurred while registering teacher";
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };{*/
  }

  //file handle re

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");

      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });

      if (teacherImage) {
        formDataToSend.append("teacherImage", teacherImage);
      }

      const response = await fetch(
        "https://erp2-0-2.onrender.com/api/teachers/register-teacher", 
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formDataToSend,
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Registration failed");

      toast.success("Teacher registered successfully!");

      setFormData({
        fullName: "",
        dob: "",
        mobile: "",
        gender: "",
        email: "",
        idMark: "",
        bloodGroup: "",
        village: "",
        po: "",
        ps: "",
        pinCode: "",
        district: "",
        state: "",
      });
      setTeacherImage(null);
    } catch (err) {
      console.error("Registration error:", err);
      const errMsg = err.message || "Error occurred while registering teacher";
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // Format for responsive design
  return (
    <div className=" mx-auto flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
        <ADSidemenu />
      </aside>

      <main className="overflow-x-auto w-[100vw]  h-screen bg-[var(--bg-app)]">
        <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)] pr-8 pl-4    font-sans ">
          {/* Header */}
          <div className="flex pt-[10px]    flex-row justify-between items-center mb-[10px]  ">
            <h1 className="font-['Poppins'] justify-start text-[var(--text-brand)]  text-4xl font-semibold ">
              REGISTER TEACHER
            </h1>

            <div className="flex items-center gap-4">
              <ThemeToggle />
              <div className="flex items-center  space-x-[15px]">
                <div className="bg-[var(--bg-brand)] text-white w-[40px] h-[40px] rounded-full flex items-center justify-center">
                  👤
                </div>
                <div className="text-sm text-[var(--text-primary)]">
                  <div className="font-semibold">{admininfo?.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">{admininfo?.email}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-b border-[var(--border-brand)] mt-[16px]  -mx-8 mb-[30px] "></div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-1 bg-[#B40003] font-semibold  text-white text-[20px] rounded">
              {error}
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleRegister}
            className="grid grid-cols-1 md:grid-cols-2 pb-[30px]  gap-[125px]"
          >
            {/* Personal Info */}
            <div>
              <h2 className="text-lg  font-semibold mb-4">
                Personal Information
              </h2>
              <div className="space-y-4 rounded-[10px]">
                <label className="block text-sm font-medium"></label>
                <Input
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Enter Name here"
                />
                <Input
                  label="Mobile Number"
                  name="mobile"
                  type="tel"
                  value={formData.mobile}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  required
                  placeholder="Enter Mobile Number"
                />
                <Input
                  label="D.O.B"
                  name="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                  placeholder=""
                />
                <Select
                  label="Gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  options={["Male", "Female", "Other"]}
                  required
                  placeholder=""
                />
                <Input
                  label="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter Email here"
                  type="email"
                />
                <Input
                  label="ID Mark"
                  name="idMark"
                  value={formData.idMark}
                  onChange={handleChange}
                  placeholder="Enter ID mark"
                  required
                />
                <Select
                  label="Blood group"
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  options={["A+", "B+", "A-", "B-", "AB+", "AB-", "O+", "O-"]}
                  onChange={handleChange}
                  placeholder="Enter Blood Group"
                  required
                />
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Upload Image
                  </label>
                  <label className="w-96 h-12 px-3 py-2 border border-[var(--border-input)] rounded-[10px] bg-[var(--bg-input)] flex items-center justify-center cursor-pointer hover:bg-[var(--bg-dropdown-hover)] relative overflow-hidden">
                    <span className="text-[var(--text-body)]">
                      {teacherImage ? teacherImage.name : "Choose File"}
                    </span>
                    <input
                      type="file"
                      name="teacherImage"
                      accept="image/*"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={(e) => setTeacherImage(e.target.files[0])}
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <h2 className="text-lg font-semibold mb-4">Address</h2>
              <div className="space-y-4">
                <Input
                  label="Village"
                  name="village"
                  value={formData.village}
                  onChange={handleChange}
                  placeholder="Enter Village Name"
                  required
                />
                <Input
                  label="P.O"
                  name="po"
                  value={formData.po}
                  onChange={handleChange}
                  placeholder="Enter Post Office"
                  required
                />
                <Input
                  label="P.S"
                  name="ps"
                  value={formData.ps}
                  onChange={handleChange}
                  placeholder="Enter Police Station"
                  required
                />
                <Input
                  label="Pin Code"
                  name="pinCode"
                  type="number"
                  value={formData.pinCode}
                  onChange={handleChange}
                  placeholder="Enter PIN Code"
                  required
                />
                <Input
                  label="District"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  placeholder="Enter District "
                  required
                />
                <Select
                  label="State"
                  name="state"
                  value={formData.state}
                  options={[
                    "Andhra Pradesh",
                    "Arunachal Pradesh",
                    "Assam",
                    "Bihar",
                    "Chhattisgarh",
                    "Goa",
                    "Gujarat",
                    "Haryana",
                    "Himachal Pradesh",
                    "Jharkhand",
                    "Karnataka",
                    "Kerala",
                    "Madhya Pradesh",
                    "Maharashtra",
                    "Manipur",
                    "Meghalaya",
                    "Mizoram",
                    "Nagaland",
                    "Odisha",
                    "Punjab",
                    "Rajasthan",
                    "Sikkim",
                    "Tamil Nadu",
                    "Telangana",
                    "Tripura",
                    "Uttar Pradesh",
                    "Uttarakhand",
                    "West Bengal",
                    "Andaman and Nicobar Islands",
                    "Chandigarh",
                    "Dadra and Nagar Haveli and Daman and Diu",
                    "Delhi",
                    "Jammu and Kashmir",
                    "Ladakh",
                    "Lakshadweep",
                    "Puducherry",
                  ]}
                  onChange={handleChange}
                  placeholder="Enter State"
                  required
                />
              </div>

              <div className="mt-[38px] ">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-56 ml-40 mr-[124px] h-12 mb-2 p-2 bg-sky-800 rounded-[10px]  outline-[1.50px] outline-offset-[-1.50px] outline-sky-950 inline-flex justify-center items-center gap-2 text-white font-semibold px-6 py-2  hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <ActionButtonLoader variant="save" label="Registering..." />
                  ) : (
                    "Register"
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

// Improved Input Component with support for different types and validation
const Input = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = "",
  ...props
}) => (
  <div>
    <label className="block text-sm  font-medium mb-1">
      {label}
      {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      className="w-96 h-12 px-3 py-2 border border-[var(--border-input)] rounded-[10px] bg-[var(--bg-input)] text-[var(--text-input)] placeholder:text-[var(--placeholder-input)]"
      {...props}
    />
  </div>
);

// Improved Select Component
const Select = ({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
  placeholder = "",
}) => (
  <div>
    <label className="block text-sm font-medium mb-1">
      {label}
      {required && <span className="text-red-500">*</span>}
    </label>
    <SelectDropdown
      size="lg"
      variant="form"
      wrapperClassName="w-96 max-w-full"
      name={name}
      value={value}
      onChange={onChange}
      required={required}
    >
      <option value="">Select {label.toLowerCase()}</option>

      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </SelectDropdown>
  </div>
);

export default RegisterTeacher;
