import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ADSidemenu from "./ADSidemenu";
import ThemeToggle from "../components/ThemeToggle";
import SelectDropdown from "../components/SelectDropdown";
import ActionButtonLoader from "../components/ActionButtonLoader";
import { toast } from "react-toastify";

const UpdateStudent = ({ studentID, onClose }) => {
  const { id: paramId } = useParams();
  const id = studentID || paramId;
  
  console.log("Student ID:", id);
  const navigate = useNavigate();
  const admininfo = JSON.parse(localStorage.getItem("adminInfo"));

 const [formData, setFormData] = useState({
  fullName: "",
  dob: "",
  mobile: "",
  gender: "",
  email: "",
  admissionNo: "",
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
  classname: "",
  fee: "",
  photo: null,
});

  const [classes, setClasses] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Fetch student and classes
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        // ✅ Fetch class list
        const resClass = await fetch(
          "https://erp2-0-2.onrender.com/api/admin/classes",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const classData = await resClass.json();
        //console.log("Fetched classes:", classData);
        setClasses(classData.classes || []);

        // ✅ Fetch student data
        const resStudent = await fetch(
          `https://erp2-0-2.onrender.com/api/admin/student/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const studentData = await resStudent.json();

        if (!resStudent.ok)
          throw new Error(studentData.message || "Fetch failed");

        // ✅ Map backend keys to frontend field names
        setFormData({
          fullName: studentData.FullName || "",
          dob: studentData.dob || "",
          mobile: studentData.phone || "",
          gender: studentData.gender || "",
          email: studentData.email || "",
          admissionNo: studentData.admissionNo || "",
          idMark: studentData.idMark || "",
          bloodGroup: studentData.bloodGroup || "",
          fatherName: studentData.fatherName || "",
          occupation: studentData.occupation || "",
          village: studentData.village || "",
          po: studentData.po || "",
          ps: studentData.ps || "",
          pinCode: studentData.pinCode || "",
          district: studentData.district || "",
          state: studentData.state || "",
          classname: studentData.classname || "",
          fee: studentData.fee || "",
        });
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      setError("Full name required");
      return false;
    }
    if (!formData.mobile.trim() || !/^\d{10}$/.test(formData.mobile)) {
      setError("Valid 10-digit mobile required");
      return false;
    }
    if (!formData.dob) {
      setError("DOB required");
      return false;
    }
    if (!formData.classname) {
      setError("Class selection required");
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
      const form = new FormData();

      // Append fields
      form.append("FullName", formData.fullName);
      form.append("phone", formData.mobile);
      form.append("dob", formData.dob);
      form.append("gender", formData.gender);
      form.append("email", formData.email);
      form.append("admissionNo", formData.admissionNo);
      form.append("idMark", formData.idMark);
      form.append("bloodGroup", formData.bloodGroup);
      form.append("fatherName", formData.fatherName);
      form.append("occupation", formData.occupation);
      form.append("village", formData.village);
      form.append("po", formData.po);
      form.append("ps", formData.ps);
      form.append("pinCode", formData.pinCode);
      form.append("district", formData.district);
      form.append("state", formData.state);
      form.append("classname", formData.classname);
      form.append("fee", formData.fee);

      // Append photo if changed
      if (formData.photo) {
        form.append("photo", formData.photo);
      }

      const res = await fetch(
        `https://erp2-0-2.onrender.com/api/admin/student/${id}`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
          body: form, // ✅ No Content-Type header manually
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      toast.success("Student updated successfully!");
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
        <h1 className="justify-start text-[var(--text-brand)] text-4xl font-semibold ">
          UPDATE STUDENT
        </h1>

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

      <form
        onSubmit={handleUpdate}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div>
            <h2 className="text-lg font-semibold mb-4">Personal Info</h2>
            <Input
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <Input
              label="Mobile"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
            <Input
              label="D.O.B"
              name="dob"
              type="date"
              value={formData.dob}
              onChange={handleChange}
              required
            />
            <Select
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              options={["Male", "Female", "Other"]}
              required
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Input
              label="Admission No"
              name="admissionNo"
              value={formData.admissionNo}
              onChange={handleChange}
              required
            />
            <Input
              label="ID Mark"
              name="idMark"
              value={formData.idMark}
              onChange={handleChange}
              required
            />
            <Select
              label="Blood Group"
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              options={["A+", "B+", "A-", "B-", "AB+", "AB-", "O+", "O-"]}
              required
            />
            <Input
              label="Father Name"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleChange}
              required
            />
            <Input
              label="Occupation"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4">Address & Class</h2>
            <Input
              label="Village"
              name="village"
              value={formData.village}
              onChange={handleChange}
              required
            />
            <Input
              label="P.O"
              name="po"
              value={formData.po}
              onChange={handleChange}
              required
            />
            <Input
              label="P.S"
              name="ps"
              value={formData.ps}
              onChange={handleChange}
              required
            />
            <Input
              label="Pin Code"
              name="pinCode"
              type="number"
              value={formData.pinCode}
              onChange={handleChange}
              required
            />
            <Input
              label="Profile Photo"
              name="photo"
              type="file"
              onChange={(e) =>
                setFormData({ ...formData, photo: e.target.files[0] })
              }
            />
            <Input
              label="District"
              name="district"
              value={formData.district}
              onChange={handleChange}
              required
            />
            <Select
              label="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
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
              required
            />
            <Select
              label="Class"
              name="classname"
              value={formData.classname}
              onChange={handleChange}
              options={classes}
              required
            />
            <Input
              label="Fee Amount"
              name="fee"
              type="number"
              value={formData.fee}
              onChange={handleChange}
              required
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

const Input = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
}) => (
  <div className="mb-3">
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
      className="w-full h-12 px-3 border border-[var(--border-input)] rounded-[10px] bg-[var(--bg-input)] text-[var(--text-input)] "
    />
  </div>
);

const Select = ({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
}) => (
  <div className="mb-3">
    <label className="block text-[var(--text-primary)] text-sm font-medium mb-1">
      {label}
      {required && <span className="text-red-500">*</span>}
    </label>
    <SelectDropdown
      size="lg"
      variant="form"
      wrapperClassName="w-full"
      name={name}
      value={value}
      onChange={onChange}
      required={required}
    >
      <option className="text-[var(--text-dropdown)]" value="">
        Select {label}
      </option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </SelectDropdown>
  </div>
);

export default UpdateStudent;
