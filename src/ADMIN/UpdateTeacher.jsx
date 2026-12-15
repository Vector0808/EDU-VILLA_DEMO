import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { toast } from "react-toastify";

const UpdateTeacher = ({ teacherID, onClose }) => {
  console.log("UpdateTeacher component rendered");
  const { id: paramId } = useParams();
  const id = teacherID || paramId;
  console.log("Teacher ID:", id);
  const navigate = useNavigate();
  const admininfo = JSON.parse(localStorage.getItem("adminInfo")) 
  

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
    photo: null,
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Fetch existing teacher data
  useEffect(() => {
    const fetchTeacher = async () => {
      try { 
        //console.log("Teacher ID:", id);
        const token = localStorage.getItem("token");
        const res = await fetch(`https://erp2-0-2.onrender.com/api/admin/update-details/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch teacher data");
        const data = await res.json();
        //console.log(data);
        setFormData(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    };
    if (id) fetchTeacher();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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

  const handleUpdate = async (e) => {
  e.preventDefault();
  setError("");
  if (!validateForm()) return;

  setIsLoading(true);

  try {
    const token = localStorage.getItem("token");

    const fd = new FormData();

    // 🔹 text fields
    fd.append("fullName", formData.fullName);
    fd.append("mobile", formData.mobile);
    fd.append("dob", formData.dob);
    fd.append("gender", formData.gender);
    fd.append("email", formData.email);
    fd.append("idMark", formData.idMark);
    fd.append("bloodGroup", formData.bloodGroup);
    fd.append("village", formData.village);
    fd.append("po", formData.po);
    fd.append("ps", formData.ps);
    fd.append("pinCode", formData.pinCode);
    fd.append("district", formData.district);
    fd.append("state", formData.state);

    // 🔹 photo (KEY NAME MUST MATCH BACKEND)
    if (formData.photo) {
      fd.append("teacherImage", formData.photo);
    }

    const res = await fetch(
      `https://erp2-0-2.onrender.com/api/admin/update-details/${id}`,
      {
        method: "PUT", 
        headers: {
          Authorization: `Bearer ${token}`,
          // ❌ Content-Type MAT DO
        },
        body: fd,
      }
    );

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Update failed");

    toast.success("Teacher updated successfully!");
    if (onClose) {
      onClose();
    } else {
      navigate(-1);
    }

  } catch (err) {
    console.error(err);
    setError(err.message);
    toast.error(err.message || "Update failed");
  } finally {
    setIsLoading(false);
  }
};
  const formContent = (
    <>
      <div className="flex pt-[px] flex-row justify-between items-center mb-[6px]">
        <h1 className="justify-start text-[var(--text-brand)] text-4xl font-semibold ">UPDATE TEACHER</h1>

        <div className="flex items-center space-x-[15px]">
          {!onClose && <ThemeToggle />}
          <div className="bg-[var(--bg-brand)] text-white w-[40px] h-[40px] rounded-full flex items-center justify-center">
            👤
          </div>
          <div className="text-sm text-[var(--text-primary)]">
            <div className="font-semibold">{admininfo?.name}</div>
            <div className="text-xs text-[var(--text-muted)]">{admininfo?.email}</div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-4xl text-[var(--text-brand)] hover:text-red-600 ml-4 pb-2"
              type="button"
            >
              &times;
            </button>
          )}
        </div>
      </div>
      <div className="border-b-2 border-[var(--border-brand)] -mx-8 mb-[30px]"></div>
      {error && <div className="mb-4 p-2 bg-red-700 text-white">{error}</div>}

      <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
            <h2 className="text-lg font-semibold mb-4">Personal Information</h2>
            <Input label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />
            <Input label="Mobile" name="mobile" value={formData.mobile} onChange={handleChange} required />
            <Input label="D.O.B" name="dob" type="date" value={formData.dob} onChange={handleChange} required />
            <Select label="Gender" name="gender" value={formData.gender} onChange={handleChange} options={["Male", "Female", "Other"]} required />
            <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
            <Input label="ID Mark" name="idMark" value={formData.idMark} onChange={handleChange} required />
            <Select label="Blood Group" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} options={['A+','B+','A-','B-','AB+','AB-','O+','O-']} required />
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4">Address</h2>
            <Input label="Village" name="village" value={formData.village} onChange={handleChange} required />
            <Input label="P.O" name="po" value={formData.po} onChange={handleChange} required />
            <Input label="P.S" name="ps" value={formData.ps} onChange={handleChange} required />
            <Input label="Pin Code" name="pinCode" type="number" value={formData.pinCode} onChange={handleChange} required />
            <Input label="District" name="district" value={formData.district} onChange={handleChange} required />
            <Select
              label="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              options={[
                "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
                "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu",
                "Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu",
                "Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"
              ]}
              required
            />
            <Input
              label="Profile Photo"
              name="photo"
              type="file"
              onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })}
            />
     <div className="mt-[38px] ">
            <button
              type="submit"
              disabled={isLoading}
              className="w-56 ml-[265px] mr-[12px] h-12 mb-2 p-2 bg-sky-800 rounded-[10px]  outline-[1.50px] outline-offset-[-1.50px] outline-sky-950 inline-flex justify-center items-center gap-2 text-white font-semibold px-6 py-2  hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <ActionButtonLoader variant="save" label="Updating..." />
              ) : (
                "Update"
              )}
            </button> 
          </div>
        </div>
      </form>
    </>
  );

  if (onClose) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg-modal-overlay)] backdrop-blur-sm">
        <div className="bg-[var(--bg-modal-warm)] text-[var(--text-primary)] border border-[var(--border-modal)] p-8 rounded-2xl w-[90%] max-w-5xl max-h-[90vh] overflow-y-auto shadow-[var(--shadow-modal)] relative overflow-x-hidden">
          {formContent}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen">
      <aside className="w-[270px] bg-[var(--bg-sidebar)]">
        <ADSidemenu />
      </aside>
      <main className="flex-1 bg-[var(--bg-app)] text-[var(--text-primary)] p-4 overflow-auto">
        {formContent}
      </main>
    </div>
  );
};

// Reusable Input Component
const Input = ({ label, name, value, onChange, type="text", required=false }) => (
  <div className="mb-3">
    <label className="block text-sm font-medium mb-1">{label}{required && <span className="text-red-500">*</span>}</label>
    <input type={type} name={name} value={value} onChange={onChange} required={required} className="w-full h-12 px-3 border border-[var(--border-input)] bg-[var(--bg-input)] text-[var(--text-input)] rounded-[10px]" />
  </div>
);

// Reusable Select Component
const Select = ({ label, name, value, onChange, options, required=false }) => (
  <div className="mb-3">
    <label className="block text-sm font-medium mb-1">{label}{required && <span className="text-red-500">*</span>}</label>
    <SelectDropdown size="lg" variant="form" wrapperClassName="w-full" name={name} value={value} onChange={onChange} required={required}>
      <option value="">Select {label}</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </SelectDropdown>
  </div>
);

export default UpdateTeacher;
