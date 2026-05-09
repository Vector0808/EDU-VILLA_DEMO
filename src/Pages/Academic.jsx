import React, { useState, useEffect } from "react";
import { Download } from "lucide-react";
import Sidemenu from "./Sidemenu";
import API from "../API/axiosConfig";

const Academic = () => {
  const terms = ["Select Term", "Term 1", "Half Yearly", "Final"];
  const [selectedTerm, setSelectedTerm] = useState("Select Term");
  const [academic, setAcademic] = useState({});
   const [student, setStudent] = useState({
    name: "",
    phone: "",
    class: "",
    rollNo: "",
    photo: "",
  });

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await API.get("/api/student/details");
        setStudent(res.data);
      } catch (err) {
        console.error("Error fetching student details:", err);
      }
    };
    fetchStudent();
  }, []);

  const handleTermChange = async (e) => {
    const term = e.target.value;
    setSelectedTerm(term);
    if (term === "Select Term") return setAcademic({});

    try {
      const res = await API.get(`/api/student/academic-update?term=${term}`);
      setAcademic(res.data);
    } catch (err) {
      console.error("Error fetching academic data:", err);
    }
  };

  const handlePreview = (url) => {
    if (url) window.open(url, "_blank");
  };

  const remarks = academic?.remarks || "N/A";
  const resultAvailable = Boolean(academic?.result_download);
  const admitAvailable = Boolean(academic?.admit_download);
  const termStatus = academic?.status || "Select a term";

  return (
    <div className="flex h-auto ">
      <Sidemenu />

      <main className="overflow-x-auto flex-1 h-auto bg-white max-sm:h-auto">
        <div className="flex min-h-auto text-gray-800 max-sm:flex-col max-sm:min-h-0">
          <div className="w-full h-screen bg-[#F0EADC] p-0 max-sm:p-3">
            {/* Header */}
            <div className="hidden sm:flex flex-row gap-[30px]">
              <img
                src={student.photo || "/men.png"}
                alt="Student"
                className="w-[40px] h-[51px] mt-[10px] ml-[30px] pb-[4px] object-cover rounded-full"
              />
              <div className="flex mt-[30px] gap-[30px]">
                <p className="text-black text-sm font-[Poppins] font-semibold">
                  Name: {student.name}
                </p>
                <p className="text-black text-sm font-[Poppins] font-semibold">
                  Class: {student.class || student.class_id}
                </p>
                <p className="text-black text-sm font-[Poppins] font-semibold">
                  Roll No: {student.rollNo}
                </p>
                <p className="text-black text-sm font-[Poppins] font-semibold">
                  Ph No: {student.phone}
                </p>
              </div>
            </div>

            <div className="sm:hidden flex items-start mb-4 mt-4 px-3">
              <img
                src={student.photo || "/men.png"}
                alt="Student"
                className="w-[64px] h-[84px] rounded-full"
              />
              <div className="ml-4 space-y-1">
                <div className="flex items-start">
                  <span className="w-[90px] font-semibold text-xl text-black" >Name :</span>
                  <span className="font-semibold text-xl break-words" >{student.name}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[90px] font-semibold text-xl ">Class :</span>
                  <span className="font-semibold text-xl ">{student.class || student.class_id}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[90px] font-semibold text-xl" >Roll No :</span>
                  <span className="font-semibold text-xl" >{student.rollNo}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-[90px] font-semibold text-xl ">Ph No :</span>
                  <span className="font-semibold text-xl" >{student.phone}</span>
                </div>
              </div>
            </div>

            <div className="border-b sm:mt-[5.7px] mb-[30px] border-[#A3A68A]" />

            {/* Grades Section */}
            <div>
              <h2 className="ml-[35px] text-black text-3xl font-semibold max-sm:text-xl max-sm:ml-2 mb-2">
                Grades
              </h2>

              <div className="bg-[#576238] text-white p-3 ml-[30px] rounded-t-md w-[920px] max-sm:w-full max-sm:ml-0">
                <div className="flex gap-[111px] items-center max-sm:flex-col max-sm:gap-3 max-sm:justify-center">
                  <span className="text-white text-lg font-semibold ml-[30px] max-sm:ml-0">
                    Result
                  </span>
                  <select
                    value={selectedTerm}
                    onChange={handleTermChange}
                    className="outline-none p-2 bg-transparent text-white text-lg font-semibold max-sm:w-[90%] max-sm:border max-sm:border-white max-sm:rounded-md"
                  >
                    {terms.map((term) => (
                      <option
                        key={term}
                        value={term}
                        className="text-white bg-[#576238]"
                      >
                        {term}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-[#BCC79E] p-4 ml-[30px] rounded-b-md flex justify-between items-center w-[920px] mb-6 max-sm:flex-col max-sm:w-full max-sm:ml-0 max-sm:gap-3">
                <p className="ml-[30px] text-white text-lg font-semibold max-sm:ml-0 max-sm:text-center">
                  {selectedTerm} Exam
                </p>

                {resultAvailable ? (
                  <button
                    onClick={() => handlePreview(academic.result_download)}
                    className="w-40 h-8 p-2 bg-sky-800 rounded-[10px] inline-flex justify-center items-center gap-3.5 mr-[95px] text-white text-xs font-semibold max-sm:mr-0 max-sm:w-[80%]"
                  >
                    Download
                    <Download size={16} />
                  </button>
                ) : (
                  <button
                    disabled
                    className="bg-gray-300 text-gray-500 px-4 py-1 rounded cursor-not-allowed max-sm:w-[80%]"
                  >
                    Not Available
                  </button>
                )}
              </div>

              {/* Score Display */}
              <div className="flex items-center gap-20 mb-6 max-sm:flex-col max-sm:gap-10">
                <img
                  src="/Score.png"
                  alt="Result"
                  className="w-60 h-60 max-sm:w-40 max-sm:h-40"
                />
                <div>
                  <p className="text-6xl font-extrabold text-[#556a2f] max-sm:text-5xl">
                    {remarks}
                  </p>
                </div>
              </div>

              {/* Admit Card */}
              <div className="space-y-4 ml-10 max-sm:space-y-3">
                <div className="flex items-center justify-between max-w-xl max-sm:flex-col max-sm:w-full max-sm:gap-3">
                  <span className="text-lg font-medium">Admit Card</span>
                  <div className="flex items-center gap-4 max-sm:flex-col max-sm:gap-2">
                    {admitAvailable ? (
                      <>
                        <span className="text-green-600 text-sm">
                          Available
                        </span>
                        <button
                          onClick={() => handlePreview(academic.admit_download)}
                          className="sm:w-[250px] sm:h-[40px] w-40 h-8 p-2 bg-sky-800 rounded-[10px] inline-flex justify-center items-center gap-3.5 text-white text-xs font-semibold "
                        >
                          <span className="sm:block hidden">
                            <Download size={16} />
                          </span>
                          Download
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="text-red-500 text-sm">
                          Not Available
                        </span>
                        <button
                          disabled
                          className="bg-gray-300 text-gray-500 w-[250px] h-[40px] p-2 rounded-[10px] inline-flex justify-center items-center gap-3.5 cursor-not-allowed text-xs font-semibold max-sm:w-[80%]"
                        >
                          <span>Download</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Term Status */}
              <div className="mt-6 ml-[35px] max-sm:ml-0 max-sm:text-center">
                <p className="text-sm text-gray-700 font-medium">
                  Status: {termStatus}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Academic;
