/* eslint-disable no-unused-vars */
import React from "react";
import { Router, Route, Routes, useParams } from "react-router-dom";

import { Check } from "lucide-react";


//admin components

import ADSidemenu from "./ADMIN/ADSidemenu";
import CheckInClass from "./ADMIN/CheckInClass";
import CheckInfee from "./ADMIN/CheckInfee";
import CheckInsalary from "./ADMIN/CheckInsalary";
import CheckInTattendance from "./ADMIN/CheckInTattendance";
import CheckInTeacher from "./ADMIN/CheckInTeacher";
import MainCheckIn from "./ADMIN/MainCheckIn";
import MainTeacherCheckIn from "./ADMIN/MainTeacherCheckIn";
import MarkAttendance from "./ADMIN/MarkAttendance";
import RegisterStudent from "./ADMIN/RegisterStudent";
import RegisterTeacher from "./ADMIN/RegisterTeacher";
import StudentAttendance from "./ADMIN/StudentAttendance";
import Addashboard from "./ADMIN/Addashboard";



//teacher components
import Salary from "./TEACHER/Salary";
import TeacherAssign from "./TEACHER/TeacherAssign";
import TeacherAttendance from "./TEACHER/TeacherAttendance";
import TeacherDetails from "./TEACHER/TeacherDetails";
import TeacherSelfat from "./TEACHER/TeacherSelfat";
import Tsidemenu from "./TEACHER/TSidemenu";
import Teacher from "./TEACHER/Teacher"; 
import Submission from "./TEACHER/Submission";

//student components
import Academic from "./Pages/Academic";
import Assignment from "./Pages/Assignment";
import Attendance from "./Pages/Attendance";
import Dashboard from "./Pages/DashBoard";
import Payment1 from "./Pages/Payment1";
import Payments2 from "./Pages/Payments2";
import Sidemenu from "./Pages/Sidemenu";
import Students from "./Pages/Students";


//extra routes
 import ProtectedRoutes from "./ProtectedRoutes";
 import Login2 from "./Auth/Login2"
 import Error from "./Error";
import UpdateStudent from "./ADMIN/UpdateStudent";
import UpdateTeacher from "./ADMIN/UpdateTeacher";
import Delete from "./ADMIN/Delete";
import Notices from "./ADMIN/Notices";
import StudentSubmit from "./Pages/studentSubmit";

 
const App = () => {
const { classname, Id , section, Class} = useParams();
const { teacher_id } = useParams();
const { id } = useParams();


  {
    /*}  useEffect(() => {
    fetch("https://erp-backend-2-rajv.onrender.com/api/users/login2",  {
      method: "POST",
      headers: {
        authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: "9134100244",
        password: "11022005",
        role: "admin"
      }),
    })
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
  }, []);  */
  }
  return (
    <>
    
      <Routes>
        {/*}
         <Route path="/" element ={<Login2 />} />
        // Admin Routes 
       {/*} <Route path="/adsidemenu" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <ADSidemenu />
            </ProtectedRoutes>} />
        <Route path="/checkinclass" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInClass />
            </ProtectedRoutes>} />
        <Route path="/checkinfee" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInfee />
            </ProtectedRoutes>} />
        <Route path="/checkinsalary" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInsalary />
            </ProtectedRoutes>} />
        <Route path="/checkintattendance" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInTattendance />
            </ProtectedRoutes>} />
        <Route path="/checkinteacher" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInTeacher />
            </ProtectedRoutes>} />
        <Route path="/maincheckin" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <MainCheckIn />
            </ProtectedRoutes>} />
        <Route path="/mainteachercheckin" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <MainTeacherCheckIn />
            </ProtectedRoutes>} />
        <Route path="/markattendance" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <MarkAttendance />
            </ProtectedRoutes>} />
        <Route path="/registerstudent" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <RegisterStudent />
            </ProtectedRoutes>} />
        <Route path="/registerteacher" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <RegisterTeacher />
            </ProtectedRoutes>} />
        <Route path="/studentattendance" element ={<ProtectedRoutes allowedRoles={["admin"]}>
              <StudentAttendance />
            </ProtectedRoutes>} />

        {/* Teacher Routes */}
       {/*} <Route path="/salary" element ={<ProtectedRoutes allowedRoles={["teacher"]}>
              <Salary />
            </ProtectedRoutes>} />
        <Route path="/teacherassign" element ={<ProtectedRoutes allowedRoles={["teacher"]}>
              <TeacherAssign />
            </ProtectedRoutes>} />
        <Route path="/teacherattendance" element ={<ProtectedRoutes allowedRoles={["teacher"]}>
              <TeacherAttendance />
            </ProtectedRoutes>} />
        <Route path="/teacherdetails" element ={<ProtectedRoutes allowedRoles={["teacher"]}>
              <TeacherDetails />
            </ProtectedRoutes>} />
        <Route path="/teacherselfat" element ={<ProtectedRoutes allowedRoles={["teacher"]}>
              <TeacherSelfat />
            </ProtectedRoutes>} />
        <Route path="/tsidemenu" element ={<ProtectedRoutes allowedRoles={["teacher"]}>
              <Tsidemenu />
            </ProtectedRoutes>} />

        {/* Student Routes */}
       {/*} <Route path="/academic" element ={<ProtectedRoutes allowedRoles={["student"]}>
              <Academic />
            </ProtectedRoutes>} />
        <Route path="/assignment" element ={<ProtectedRoutes allowedRoles={["student"]}>
              <Assigment />
            </ProtectedRoutes>} />
        <Route path="/attendance" element ={<ProtectedRoutes allowedRoles={["student"]}>
              <Attendance />
            </ProtectedRoutes>} />
        <Route path="/dashboard" element ={<ProtectedRoutes allowedRoles={["student"]}>
              <Dashboard />
            </ProtectedRoutes>} />
        <Route path="/payment1" element ={<ProtectedRoutes allowedRoles={["student"]}>
              <Payment1 />
            </ProtectedRoutes>} />
        <Route path="/payments2" element ={<ProtectedRoutes allowedRoles={["student"]}>
              <Payments2 />
            </ProtectedRoutes>} />
        <Route path="/sidemenu" element ={<ProtectedRoutes allowedRoles={["student"]}>
              <Sidemenu />
            </ProtectedRoutes>} />*/}
            <Route path="/" element={<Login2 />} />
            <Route path="/adsidmenu" element= {<ADSidemenu />} />
        <Route path="/checkinclass/:Id" element={<CheckInClass />} /> 
        <Route path={`/checkinfee/:classname/section/:section`} element={<CheckInfee />} />
        <Route path="/checkinsalary/:teacher_id" element={<CheckInsalary />} />
        <Route path="/checkintattendance/:teacher_id" element={<CheckInTattendance />} />
        <Route path="/checkinteacher/:teacher_id" element={<CheckInTeacher />} />
        <Route path={`/maincheckin/:classname/section/:section`} element={<MainCheckIn />} />
        <Route path={`/mainteachercheckin/:teacher_id`} element={<MainTeacherCheckIn />} /> /
        <Route path="/markattendance" element={<MarkAttendance />} />
        <Route path="/registerstudent" element={<RegisterStudent />} />
        <Route path="/registerteacher" element={<RegisterTeacher />} />
        <Route path="/updateteacher" element={<UpdateTeacher />} />
        <Route path="/studentattendance/:classname/section/:section" element={<StudentAttendance />} />
        <Route path="/admin" element={<Addashboard />} />
        <Route path="/notices" element={<Notices />}/>
 
        {/* ...Teacher Routes */}
        <Route path="/salary" element={<Salary />} />
        <Route path="/teacherassign" element={<TeacherAssign />} /> //ALIGNMENT, float
        <Route path={`/teacherattendance`} element={<TeacherAttendance />} />
        <Route path="/teacherdetails" element={<TeacherDetails />} />
        <Route path="/teacherselfat" element={<TeacherSelfat />} />
        <Route path="/tsidemenu" element={<Tsidemenu />} /> 
        <Route path="/teacher" element={<Teacher />} />  
        <Route path="/submission" element={<Submission />} />  
        {/* Student Routes */}
        <Route path="/academic" element={<Academic />} /> //redesign
        <Route path="/assignment" element={<Assignment />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/payment1" element={<Payment1 />} />
        <Route path="/payments2" element={<Payments2 />} />
        <Route path="/sidemenu" element={<Sidemenu />} />
        <Route path="/student" element={<Students/>} />
        <Route path="/studentsubmit" element={<StudentSubmit />}/>

        <Route path="*" element={<Error />} />
        <Route path="/updatestudent/:Id" element ={<UpdateStudent />} />
        <Route path={`/updateteacher/:id`} element ={<UpdateTeacher />} />
      </Routes>
   
       
    </>
  );
};

export default App;

