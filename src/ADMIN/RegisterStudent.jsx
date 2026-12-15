/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { toast } from "react-toastify";

//------------------------------------date picker

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../Styles/DatePicker.css";

const RegisterStudent = () => {
  const navigate = useNavigate();
  const [studentImage, setStudentImage] = useState(null);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));

  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    mobile: "",
    gender: "",
    email: "",
    admissionNo: "",
    rollNo: "",
    section: "",
    idMark: "",
    bloodGroup: "",
    fatherName: "",
    occupation: "",
    village: "",
    po: "",
    ps: "",
    pinCode: "",
    district: "",
    state: "",
    fee: "",
  });

  // Fetch classes when component mounts
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          "http://192.168.43.7:5001/api/classes",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setClasses(data.classes);
        }
      } catch (err) {
        console.error("Error fetching classes:", err);
      }
    };

    fetchClasses();
  }, []);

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
    if (!selectedClass) {
      setError("Please select a class");
      return false;
    }
    return true;
  };

  {
    /*}  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) return;
    
    setIsLoading(false);
    
    try {
      const token = localStorage.getItem('token');
      const payload = {
        ...formData,
        classname: selectedClass 
      };

      const response = await fetch('https://erp-backend-2-rajv.onrender.com/api/students/register-student', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      alert('Student registered successfully!');
      // Reset form
      setFormData({
        fullName: '', dob: '', mobile: '', gender: '', email: '', admissionNo: '', rollNo:"", section:'',
        idMark: '', bloodGroup: '', fatherName: '', occupation: '',
        village: '', po: '', ps: '', pinCode: '', district: '', state: '',
      });
      setSelectedClass('');
      
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.message || 'Error occurred while registering student');
    } finally {
      setIsLoading(false);
    }
  };{*/
  }

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      const formPayload = new FormData(); // Use FormData for file upload

      // Add all form data
      Object.keys(formData).forEach((key) => {
        formPayload.append(key, formData[key]);
      }); 

      formPayload.append("classname", selectedClass);

      if (studentImage) {
        formPayload.append("image", studentImage); // add the image file
      }
  
      const response = await fetch(
        "https://erp2-0-2.onrender.com/api/students/register-student",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formPayload,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      toast.success("Student registered successfully!");

      setFormData({
        fullName: "",
        dob: "",
        mobile: "",
        gender: "",
        email: "",
        admissionNo: "",
        rollNo: "",
        section: "",
        idMark: "",
        bloodGroup: "",
        fatherName: "",
        occupation: "",
        village: "",
        po: "",
        ps: "",
        pinCode: "",
        district: "",
        state: "",
        fee: "",
      });
      setSelectedClass("");
      setStudentImage(null); // Reset image
    } catch (err) {
      console.error("Registration error:", err);
      const errMsg = err.message || "Error occurred while registering student";
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // Format for responsive design
  return (
    <div className="mx-auto flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[var(--bg-sidebar)] sticky top-0 left-0">
        <ADSidemenu />
      </aside>

      <main className="overflow-x-auto w-[100vw]  h-screen bg-[var(--bg-app)]">
        <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)] pr-8 pl-4     font-sans">
          {/* Header */}
          <div className="flex pt-[10px]    flex-row justify-between items-center mb-[10px]  ">
            <h1 className="justify-start font-['Poppins'] text-[var(--text-brand)]  text-4xl font-semibold ">
              REGISTER STUDENT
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
          <div className="border-b border-[var(--border-brand)] mt-[16px] -mx-8 mb-[30px]  "></div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-800 font-semibold  text-white text-2xl rounded">
              {error}
            </div>
          )}

          {/* Select Class */}

          <div className="mb-6 flex  items-center  gap-4">
            <SelectDropdown
              size="md"
              wrapperClassName="w-full md:w-auto md:min-w-[180px]"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              required
            >
              <option value="">Select Class</option>
              <option value="class1">Class 1</option>
              <option value="class2">Class 2</option>
              <option value="class3">Class 3</option>
              <option value="class4">Class 4</option>
              <option value="class5">Class 5</option>
              <option value="class6">Class 6</option>
              <option value="class7">Class 7</option>
              <option value="class8">Class 8</option>
              <option value="class9">Class 9</option>
              {/* Dynamically render classes */}
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name}
                </option>
              ))}
            </SelectDropdown>
            <label className="w-44 h-10 relative rounded  outline-2 outline-dashed flex  justify-center  gap-2">
              <input
                placeholder="Upload file"
                type="file"
                accept="image/*"
                onChange={(e) => setStudentImage(e.target.files[0])}
                className="hidden "
              />
              {studentImage ? (
                <span className="text-sm text-[var(--text-body)] p-2 font-medium truncate max-w-[160px]">
                  {studentImage.name}
                </span>
              ) : (
                <span className="flex items-center gap-2 text-[var(--text-subtle)] text-sm">
                  <img
                    src="/image-plus_svgrepo.com.svg"
                    alt="Upload"
                    className="w-4 h-4"
                  />
                  Upload Image
                </span>
              )}
            </label>
          </div>

          {/* Form */}
          <form
            onSubmit={handleRegister}
            className="grid grid-cols-1 md:grid-cols-2  gap-[125px]"
          >
            {/* Personal Info */}
            <div className="mb-[175px]">
              <h2 className="text-lg  font-semibold ">Personal Information</h2>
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
                  label="Admission No"
                  name="admissionNo"
                  type="text"
                  value={formData.admissionNo}
                  onChange={handleChange}
                  required
                  placeholder="Admission no "
                />

                <Input
                  label="Roll No"
                  name="rollNo"
                  type="Number"
                  value={formData.rollNo}
                  onChange={handleChange}
                  required
                  placeholder="Roll No "
                />

                <Input
                  label="Section"
                  name="section"
                  type="text"
                  value={formData.section}
                  onChange={handleChange}
                  required
                  placeholder="Section"
                />

                <Input
                  label="Fee Amount"
                  name="fee"
                  type="number"
                  value={formData.fee}
                  onChange={handleChange}
                  required
                  placeholder="Enter Fee Amount"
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
              </div>
            </div>

            {/* Address */}
            <div>
              <h2 className="text-lg font-semibold mb-4">Other Information</h2>
              <div className="space-y-4">
                <Input
                  label="Father Name"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleChange}
                  required
                  type="text"
                  placeholder="Father Name"
                />

                <Input
                  label="Occuption"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  required
                  type="text"
                  placeholder="Occupation"
                />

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

              <div className="mt-[30px] ">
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

const Input = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = "",
  ...props
}) => {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">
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
        className="w-96 h-12 px-3 py-2 border border-[var(--border-input)] rounded-[10px] bg-[var(--bg-input)] text-[var(--text-input)] placeholder:text-[var(--placeholder-input)] focus:ring-2 focus:ring-[var(--border-brand)] outline-none"
        {...props}
      />
    </div>
  );
};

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
        <option className="rounded-[10px]" key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </SelectDropdown>
  </div>
);

export default RegisterStudent;
