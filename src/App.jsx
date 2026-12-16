import React, { Suspense, lazy, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTheme } from "./Context/ThemeContext";
import { requestForToken, onMessageListener } from "./firebase";


const Login2 = lazy(() => import("./Auth/Login2"));
const ErrorPage = lazy(() => import("./Error"));

// Admin routes
const ADSidemenu = lazy(() => import("./ADMIN/ADSidemenu"));
const CheckInClass = lazy(() => import("./ADMIN/CheckInClass"));
const CheckInfee = lazy(() => import("./ADMIN/CheckInfee"));
const CheckInsalary = lazy(() => import("./ADMIN/CheckInsalary"));
const CheckInTattendance = lazy(() => import("./ADMIN/CheckInTattendance"));
const CheckInTeacher = lazy(() => import("./ADMIN/CheckInTeacher"));
const MainCheckIn = lazy(() => import("./ADMIN/MainCheckIn"));
const MainTeacherCheckIn = lazy(() => import("./ADMIN/MainTeacherCheckIn"));
const MarkAttendance = lazy(() => import("./ADMIN/MarkAttendance"));
const RegisterStudent = lazy(() => import("./ADMIN/RegisterStudent"));
const RegisterTeacher = lazy(() => import("./ADMIN/RegisterTeacher"));
const StudentAttendance = lazy(() => import("./ADMIN/StudentAttendance"));
const Addashboard = lazy(() => import("./ADMIN/Addashboard"));
const UpdateStudent = lazy(() => import("./ADMIN/UpdateStudent"));
const UpdateTeacher = lazy(() => import("./ADMIN/UpdateTeacher"));
const Notices = lazy(() => import("./ADMIN/Notices"));
const Competition = lazy(() => import("./ADMIN/Competition"));
const DailyPerformance = lazy(() => import("./ADMIN/DailyPerformance"));
const AssignmentSupervision = lazy(() => import("./ADMIN/AssignmentSupervision"));

// Teacher routes
const Salary = lazy(() => import("./TEACHER/Salary"));
const TeacherAssign = lazy(() => import("./TEACHER/TeacherAssign"));
const TeacherAttendance = lazy(() => import("./TEACHER/TeacherAttendance"));
const TeacherDetails = lazy(() => import("./TEACHER/TeacherDetails"));
const TeacherSelfat = lazy(() => import("./TEACHER/TeacherSelfat"));
const Tsidemenu = lazy(() => import("./TEACHER/TSidemenu"));
const Teacher = lazy(() => import("./TEACHER/Teacher"));
const Submission = lazy(() => import("./TEACHER/Submission"));
const TeacherCompetition = lazy(() => import("./TEACHER/Competition"));

// Student routes
const Academic = lazy(() => import("./Pages/Academic"));
const Assignment = lazy(() => import("./Pages/Assignment"));
const Attendance = lazy(() => import("./Pages/Attendance"));
const Dashboard = lazy(() => import("./Pages/DashBoard"));
const Payment1 = lazy(() => import("./Pages/Payment1"));
const Payments2 = lazy(() => import("./Pages/Payments2"));
const Sidemenu = lazy(() => import("./Pages/Sidemenu"));
const Students = lazy(() => import("./Pages/Students"));
const StudentSubmit = lazy(() => import("./Pages/studentSubmit"));
const StudentCompetition = lazy(() => import("./Pages/Competition"));

function App() {
  const { theme } = useTheme();

  useEffect(() => {
    // Request permission and get push token
    requestForToken();

    // Listen for incoming foreground messages
    onMessageListener().then(payload => {
      console.log('Received foreground message: ', payload);
      const title = payload?.notification?.title;
      const body = payload?.notification?.body;
      if (title || body) {
        toast.info(title ? (body ? `${title}: ${body}` : title) : body);
      }
    }).catch(err => console.log('Failed to listen to messages: ', err));
  }, []);

  return (
    <>
    <ToastContainer
      position="top-right"
      autoClose={3000}
      newestOnTop
      closeOnClick
      pauseOnHover
      draggable
      theme={theme === "dark" ? "dark" : "light"}
    />
    <Suspense>
     
      <Routes>
        <Route path="/" element={<Login2 />} />

        <Route
          path="/adsidmenu"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <ADSidemenu />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/checkinclass/:Id"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInClass />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/checkinfee/:classname/section/:section"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInfee />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/checkinsalary/:teacher_id"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInsalary />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/checkintattendance/:teacher_id"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInTattendance />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/checkinteacher/:teacher_id"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <CheckInTeacher />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/maincheckin/:classname/section/:section"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <MainCheckIn />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/mainteachercheckin/:teacher_id"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <MainTeacherCheckIn />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/markattendance"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <MarkAttendance />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/registerstudent"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <RegisterStudent />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/registerteacher"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <RegisterTeacher />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/updateteacher"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <UpdateTeacher />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/studentattendance/:classname/section/:section"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <StudentAttendance />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/updatestudent/:Id"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <UpdateStudent />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/updateteacher/:id"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <UpdateTeacher />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <Addashboard />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/notices"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <Notices />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/competition"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <Competition />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/dailyperformance"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <DailyPerformance />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/assignmentsupervision"
          element={
            <ProtectedRoutes allowedRoles={["admin"]}>
              <AssignmentSupervision />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/salary"
          element={
            <ProtectedRoutes allowedRoles={["staff"]}>
              <Salary />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/teacherassign"
          element={
            <ProtectedRoutes allowedRoles={["staff"]}>
              <TeacherAssign />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/teacherattendance"
          element={
            <ProtectedRoutes allowedRoles={["staff"]}>
              <TeacherAttendance />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/teacherdetails"
          element={
            <ProtectedRoutes allowedRoles={["staff"]}>
              <TeacherDetails />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/teacherselfat"
          element={
            <ProtectedRoutes allowedRoles={["staff"]}>
              <TeacherSelfat />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/tsidemenu"
          element={
            <ProtectedRoutes allowedRoles={["staff"]}>
              <Tsidemenu />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/teacher"
          element={
            <ProtectedRoutes allowedRoles={["staff"]}>
              <Teacher />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/submission"
          element={
            <ProtectedRoutes allowedRoles={["staff"]}>
              <Submission />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/teacher/competition"
          element={
            <ProtectedRoutes allowedRoles={["staff"]}>
              <TeacherCompetition />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/academic"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <Academic />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/assignment"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <Assignment />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/attendance"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <Attendance />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <Dashboard />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/payment1"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <Payment1 />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/payments2"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <Payments2 />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/sidemenu"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <Sidemenu />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/student"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <Students />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/studentsubmit"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <StudentSubmit />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/student/competition"
          element={
            <ProtectedRoutes allowedRoles={["student"]}>
              <StudentCompetition />
            </ProtectedRoutes>
          }
        />

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    
    </Suspense>
    </>
  );
}

export default App;

