issues to be resolved later

1. checkinclass
2. mainteavhercheckin
3. tchrassn
4. tchrslfat
5. floating bug


  
  def _do_login(allowed_roles=None, use_dob_as_password=False):
    
   
    if request.is_json or request.method == 'POST':
        # 1. Get data from JSON body or form
        if request.is_json:
            data = request.get_json(silent=True) or {}
        else:
            data = {
                "phone": request.form.get("phone"),
                "username": request.form.get("username"),
                "password": request.form.get("password"),
                "dob": request.form.get("dob")
            }

        print("🔍 [DEBUG] Request data:", data)

        # 2. Extract identifier (phone or username)
        identifier = (data.get("phone") or data.get("username") or "").strip()
        print(f"📱 [DEBUG] Login attempt → Identifier: '{identifier}'")

        if not identifier:
            print("❌ [DEBUG] Missing phone/username")
            if request.is_json:
                return jsonify({"error": "Phone or username is required"}), 400
            return render_template("login.html", error="Phone or username is required")

        # 3. Get the password from the request data
        password_input = data.get("password")
        if use_dob_as_password:
            
            
            password_input = data.get("password") 

        # 4. Find the user in the database
        user = User.query.filter(or_(User.phone == identifier, User.username == identifier)).first()

        if not user:
            print("❌ [DEBUG] User not found")
            if request.is_json:
                return jsonify({"error": "User not found"}), 401
            return render_template("login.html", error="User not found")

        # 5. Check if the user's role is allowed for this login portal
        if allowed_roles and user.role not in allowed_roles:
            print(f"🚫 [DEBUG] Role mismatch → User role: {user.role} | Allowed: {allowed_roles}")
            if request.is_json:
                return jsonify({"error": "Access denied for this portal"}), 403
            return render_template("login.html", error="Access denied for this portal")

        # 6. Verify password
        if use_dob_as_password:
            # Check if the DOB matches the stored password.
            dob_string = datetime.strptime(user.dob, "%Y-%m-%d").strftime("%d%m%Y")
            if password_input != dob_string:
                print(f"❌ [DEBUG] DOB mismatch → User DOB: {dob_string} | Input: '{password_input}'")
                if request.is_json:
                    return jsonify({"error": "Invalid credentials"}), 401
                return render_template("login.html", error="Invalid credentials")
        else:
            # Check the hashed password for admin login.
            if not bcrypt.check_password_hash(user.password, password_input):
                print(f"❌ [DEBUG] Password mismatch → DB Hash: {user.password} | Input: '{password_input}'")
                if request.is_json:
                    return jsonify({"error": "Invalid credentials"}), 401
                return render_template("login.html", error="Invalid credentials")

        # 7. JWT creation (success)
        print(f"✅ [DEBUG] Login successful → User: {user.username} | Role: {user.role}")

       #changes from this line to 88
        identity_data = {
            'id' : user.id,
            'username' : user.username,
            'role' : user.role
        } 
        #token = create_access_token(identity=str(user.id))

        #token = create_access_token(identity=str(user.id), additional_claims={"role": user.role})

        if user.role == "student":
            student = Student.query.filter_by(user_id=user.id).first()
            token = create_access_token(identity={
                "user_id": user.id,
                "role": user.role,
                "student_id": student.id if student else None
            })

        elif user.role == "staff":
            teacher = Teacher.query.filter_by(user_id=user.id).first()
            token = create_access_token(identity={
                "user_id": user.id,
                "role": user.role,
                "teacher_id": teacher.id if teacher else None
            })

        else:  # admin
            token = create_access_token(identity={
                "user_id": user.id,
                "role": user.role
            })

        
        if request.is_json:
            return jsonify({"token": token, "role": user.role, "id": user.id}), 200
        else:
            response = redirect(url_for("admin_auth_bp.register_student"))
            response.set_cookie('access_token', token, httpy=True, secure=False, samesite='Lax')
            return response
 


            ----------------------------------------------------------------------------------------------------------------------------------------
TEACHER ASSIGN 

OLD CODE

import React, { useState } from "react";
import API from "../API/axiosConfig"; // centralized axios instance
import Group from "../assets/Group.png"
import { IoIosCheckmarkCircle } from "react-icons/io";
import TSidemenu from "./TSidemenu";

const TeacherAssign = () => {
  const [classSelected, setClassSelected] = useState("Class 1");
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleClassClick = (className) => {
    setClassSelected(className);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file to upload.");
    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      const res = await API.post("/api/teachers/assign-work", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("File uploaded successfully!");
      setUploading(false);
    } catch (error) {
      console.error("Upload error:", error);
      alert("File upload failed.");
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (!title || !subject || !description || !file)
      return alert("Fill all fields and upload the file.");

    const payload = {
      class: classSelected,
      title,
      subject,
      description,
      filename: file.name,
    };

    try {
      await API.post("/api/teachers/assign-work", payload);
      alert("Assignment submitted!");
      // Clear form
      setTitle("");
      setSubject("");
      setDescription("");
      setFile(null);
    } catch (error) {
      console.error("Submit error:", error);
      alert("Assignment submission failed.");
    }
  };

  return (
<div className="flex h-screen">
  <aside className="w-[270px] grid-cols-[270px_1fr]  h-screen bg-[#586734] sticky top-0 left-0">
      <TSidemenu />
    </aside>

   <main className="overflow-x-auto w-[1127px]  h-screen bg-white">
       <div className="bg-[#F0EADC] min-h-screen w-[1127px] pb-[30px] text-gray-800">
      <div>
        {/* Header */}

        <div className="flex flex-row gap-[30px]  ">
          <img
            src="/men.png"
            className="w-[40px] h-[51px] mt-[15px] mb-[10px] ml-[30px] "
          />

          <div className="flex mt-[30px] gap-[30px] ">
            <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
              Name: Teacher Name
            </p>

            <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
              Ph No: 9556842265
            </p>
            <p className="text-center justify-start text-black text-sm font-semibold font-['Poppins'] capitalize">
              Email: mdraihanraza88@gmail.com
            </p>
          </div>
        </div>
        <div className="border-b -mx-0.25 mb-[30px] border-[#A3A68A]"></div>

      {/* Title */}
      <div className=" w-[1110px] h-14 bg-[#D3DABE] ml-[30px] rounded-[5px] gap-[2.5px] border-b-[3px] border-[#38283E] flex items-center justify-center ">
        <img src="/assign.svg" alt="" className="w-6 h-6  " />
      <p className="text-center justify-start text-black text-2xl font-semibold font-['Inter'] capitalize">
         Assignment
        </p>  
      </div>

      {/* Body */}
      <div className="flex ml-[30px]">
        {/* Sidebar */}
        <div className="bg-transparent mt-[20px]  mr-[40px] rounded">
          <h2 className="w-36  rounded-[5px]  outline-1 outline-offset-[-1px] outline-[#38283E] inline-flex justify-center items-center text-center  mb-[20px]  text-black text-2xl font-semibold font-['Inter'] capitalize">CLASSES</h2>
          <ul className="space-y-[15px]">
            {Array.from({ length: 8 }).map((_, i) => {
              const cls = `Class ${i + 1}`;
              return (
                <>
                
                <li
                  key={cls}
                  onClick={() => handleClassClick(cls)}
                  className={` w-36 rounded-[5px] border-r-[3px] border-black  gap-2 cursor-pointer px-2 py-1 flex items-center   text-center  text-black text-2xl font-semibold font-['Inter'] capitalize ${
                    classSelected === cls ? "bg-[#D3DABE]" : ""
                  }`}
                >
               <div><img src={Group} alt="" className="w-5 h-5" /> </div>  {cls}
                </li>
                </>
              );
            })}
          </ul>
        </div>

        
       {/* Assignment Form */}
<div className="flex flex-col border w-[920px] h-[531px] border-[#38283E] rounded-[10px] mt-[20px] ">
  {/* Two-column layout */}
  <div className="flex ">

    {/* Left side: Title + Subject + Textarea + Submit */}
    <div className="flex flex-col gap-[30px]">
      {/* Title & Subject */}
      <div className="flex gap-4 mt-[55px] pl-[15px]">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="h-[40px] w-[216px] px-2 bg-[#D3DABE] rounded-[10px] 
                     text-black text-xl font-semibold font-['Clash_Display'] 
                     placeholder:text-center placeholder:align-middle"
        />
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject"
          className="h-[40px] w-[216px] px-2 bg-[#D3DABE] rounded-[10px] 
                     text-black text-xl font-semibold font-['Clash_Display'] 
                     placeholder:text-center placeholder:align-middle"
        />
      </div>

      <div className="ml-[15px]">
        {/* Assignment textarea */}
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Assignment"
          className="w-112 h-48 bg-[#D3DABE] rounded-[10px] p-2 
                     text-black text-xl font-semibold font-['Clash_Display'] 
                     placeholder:text-center placeholder:align-bottom "
        ></textarea>
      </div>

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        className="w-36 mt-[20px] h-12  bg-[#005596] rounded-[10px]   items-center ml-[15px]"
      >
        <span className="justify-center flex items-center gap-[8px]  text-white text-xl font-semibold font-['Inter'] leading-loose">
          Submit <IoIosCheckmarkCircle />
        </span>
      </button>
    </div>

    {/* Right side: File Upload + Upload button */}
    <div className="flex flex-col justify-start gap-4 px-[15px]">
      {/* File Upload Box */}
      <div className="border-2 border-dashed w-106 h-48 mt-[55px] border-[#38283E] rounded-[10px] flex items-center justify-center text-[#38283E] text-lg font-semibold cursor-pointer">
        <label className="cursor-pointer flex flex-col items-center justify-center text-xl font-bold">
          <input
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
          Select assignment 📎
        </label>
      </div>

      {/* Upload button */}
     <button
  onClick={handleUpload}
  className={`bg-[#005596] w-106 h-10 mt-[15px] rounded-[10px] 
              hover:bg-[#23608e] text-white text-xl font-semibold 
              font-['Inter'] leading-loose inline-flex items-center justify-center gap-2 ${
                uploading ? "opacity-50 cursor-not-allowed" : ""
              }`}
  disabled={uploading}
>
  {uploading ? "Uploading..." : "Upload"}
  <img
    src="/Upload.png" // ✅ adjust path if needed
    alt="upload"
    className="w-5 h-5"
  />
</button>

    </div>
  </div>
</div>



      </div>
    </div>
    </div>
  </main>
</div>
  );
}; 

export default TeacherAssign;


-----------------------------------------------------------------------------------

teacher assign new code

import React, { useState, useEffect } from "react";

import API from "../API/axiosConfig";

import Group from "../assets/Group.png";

import { IoIosCheckmarkCircle } from "react-icons/io";

import TSidemenu from "./TSidemenu";

const TeacherAssign = () => {
  const [classSelected, setClassSelected] = useState("Class 1");

  const [title, setTitle] = useState("");

  const [subject, setSubject] = useState("");

  const [description, setDescription] = useState("");

  const [file, setFile] = useState(null);

  const [uploading, setUploading] = useState(false);

  const [assignments, setAssignments] = useState([]);

  // Fetch all assignments

  const fetchAssignments = async () => {
    try {
      const res = await API.get("/api/teachers/assignments");

      setAssignments(res.data);
    } catch (error) {
      console.error("Error fetching assignments:", error);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleClassClick = (className) => {
    setClassSelected(className);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file to upload.");

    const formData = new FormData();

    formData.append("file", file);

    try {
      setUploading(true);

      await API.post("/api/teachers/assign-work", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("File uploaded successfully!");

      setUploading(false);

      fetchAssignments();
    } catch (error) {
      console.error("Upload error:", error);

      alert("File upload failed.");

      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (!title || !subject || !description )
      return alert("Fill all fields and upload the file.");

    const payload = {
      class: classSelected,

      title,

      subject,

      description,

      
    };

    try {
      await API.post("/api/teachers/assign-work", payload);

      alert("Assignment submitted!");

      setTitle("");

      setSubject("");

      setDescription("");

      setFile(null);

      fetchAssignments();
    } catch (error) {
      console.error("Submit error:", error);

      alert("Assignment submission failed.");
    }
  };

  const handleEdit = async (assignment) => {
    const newTitle = prompt("Edit Title:", assignment.title);

    const newSubject = prompt("Edit Subject:", assignment.subject);

    const newDescription = prompt("Edit Description:", assignment.description);

    try {
      await API.put(`/api/teachers/assignments/${assignment.id}`, {
        title: newTitle,

        subject: newSubject,

        description: newDescription,
      });

      alert("Assignment updated!");

      fetchAssignments();
    } catch (err) {
      console.error("Edit error:", err);

      alert("Failed to update assignment.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this assignment?"))
      return;

    try {
      await API.delete(`/api/teachers/assignments/${id}`);

      alert("Assignment deleted.");

      fetchAssignments();
    } catch (err) {
      console.error("Delete error:", err);

      alert("Failed to delete assignment.");
    }
  };

  return (
    <div className="flex h-screen">
      <aside className="w-[270px] grid-cols-[270px_1fr] h-screen bg-[#586734] sticky top-0 left-0">
        <TSidemenu />
      </aside>

      <main className="overflow-x-auto w-[1127px] h-screen bg-white">
        <div className="bg-[#F0EADC] min-h-screen w-[1127px] pb-[30px] text-gray-800">
          {/* Header */}

          <div className="flex flex-row gap-[30px]">
            <img
              src="/men.png"
              className="w-[40px] h-[51px] mt-[15px] mb-[10px] ml-[30px]"
            />

            <div className="flex mt-[30px] gap-[30px]">
              <p className="text-sm font-semibold text-black">
                Name: Teacher Name
              </p>

              <p className="text-sm font-semibold text-black">
                Ph No: 9556842265
              </p>

              <p className="text-sm font-semibold text-black">
                Email: mdraihanraza88@gmail.com
              </p>
            </div>
          </div>

          <div className="border-b mb-[30px] border-[#A3A68A]"></div>

          {/* Title */}

          <div className="w-[1110px] h-14 bg-[#D3DABE] ml-[30px] rounded-[5px] border-b-[3px] border-[#38283E] flex items-center justify-center">
            <img src="/assign.svg" alt="" className="w-6 h-6" />

            <p className="text-2xl font-semibold text-black ml-2">Assignment</p>
          </div>

          {/* Body */}

          <div className="flex ml-[30px]">
            {/* Sidebar */}

            <div className="bg-transparent mt-[20px] mr-[40px] rounded">
              <h2 className="w-36 rounded-[5px] outline  outline-[#38283E] inline-flex justify-center items-center text-center mb-[20px] text-2xl font-semibold text-black">
                CLASSES
              </h2>

              <ul className="space-y-[15px]">
                {Array.from({ length: 8 }).map((_, i) => {
                  const cls = `Class ${i + 1}`;

                  return (
                    <li
                      key={cls}
                      onClick={() => handleClassClick(cls)}
                      className={`w-36 rounded-[5px] border-r-[3px] border-black cursor-pointer px-2 py-1 flex items-center text-2xl font-semibold ${
                        classSelected === cls ? "bg-[#D3DABE]" : ""
                      }`}
                    >
                      <img src={Group} alt="" className="w-5 h-5 mr-2" /> {cls}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Assignment Form */}

            <div className="flex flex-col border w-[920px] h-[531px] border-[#38283E] rounded-[10px] mt-[20px]">
              <div className="flex">
                {/* Left side */}

                <div className="flex flex-col gap-[30px]">
                  <div className="flex gap-4 mt-[55px] pl-[15px]">
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Title"
                      className="h-[40px] w-[216px] px-2 bg-[#D3DABE] rounded-[10px] text-black text-xl font-semibold placeholder:text-center"
                    />

                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Subject"
                      className="h-[40px] w-[216px] px-2 bg-[#D3DABE] rounded-[10px] text-black text-xl font-semibold placeholder:text-center"
                    />
                  </div>

                  <div className="ml-[15px]">
                    <textarea
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Assignment"
                      className="w-112 h-48 bg-[#D3DABE] rounded-[10px] p-2 text-black text-xl font-semibold placeholder:text-center"
                    ></textarea>
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="w-36 mt-[20px] h-12 bg-[#005596] rounded-[10px] items-center ml-[15px]"
                  >
                    <span className="flex items-center justify-center gap-[8px] text-white text-xl font-semibold">
                      Submit <IoIosCheckmarkCircle />
                    </span>
                  </button>
                </div>

                {/* Right side */}

                <div className="flex flex-col justify-start gap-4 px-[15px]">
                  <div className="border-2 border-dashed w-106 h-48 mt-[55px] border-[#38283E] rounded-[10px] flex items-center justify-center text-[#38283E] text-lg font-semibold cursor-pointer">
                    <label className="cursor-pointer flex flex-col items-center justify-center text-xl font-bold">
                      <input
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                      Select assignment 📎
                    </label>
                  </div>

                  <button
                    onClick={handleUpload}
                    className={`bg-[#005596] w-106 h-10 mt-[15px] rounded-[10px] text-white text-xl font-semibold flex items-center justify-center gap-2 ${
                      uploading ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    disabled={uploading}
                  >
                    {uploading ? "Uploading..." : "Upload"}

                    <img src="/Upload.png" alt="upload" className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Uploaded Assignments */}

          <div className="mt-10 ml-[45px] w-[1000px]">
            {assignments.length === 0 ? (
              <p className="text-gray-600 text-lg font-semibold">
                No assignments uploaded yet.
              </p>
            ) : (
              assignments.map((a) => (
                <div
                  key={a.id}
                  className="flex justify-between items-center bg-[#D3DABE] p-4 mb-3 rounded-[8px]"
                >
                  <div>
                    <h3 className="text-xl font-bold">{a.subject}</h3>

                    <p className="text-lg font-semibold">{a.title}</p>

                    {a.description && (
                      <p className="text-gray-700 mt-1">{a.description}</p>
                    )}
                  </div>

                  <div className="flex gap-3">
                    {a.filename && (
                      <a
                        href={`${API.defaults.baseURL}/api/teachers/assignments/download/${a.filename}`}
                        className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
                        download
                      >
                        Download
                      </a>
                    )}

                    <button
                      onClick={() => handleEdit(a)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-md"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(a.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded-md"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherAssign;

            