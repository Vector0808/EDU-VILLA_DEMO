/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import API from "../API/axiosConfig";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Check, GraduationCap, BookOpen, Users } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ThemeToggle from "../components/ThemeToggle";
import { toast } from "react-toastify";

const Login2 = () => {
  const [role, setRole] = useState("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Added for animation
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    let endpoint = "";
    if (role === "admin") {
      endpoint = "/admin_auth/login2";
    } else {
      endpoint = "/user_auth/login2";
    }

    try {
      const res = await API.post(endpoint, {
        username,
        password,
        role,
      });

      if (res.status === 200 && res.data.token) {
        if (res.data.role !== role) {
          setLoading(false);
          toast.error("Login failed: Invalid role selection");
          return;
        }

        // ✅ success animation first
        setLoading(false);
        setSuccess(true);
        toast.success("Login successful!");

        localStorage.setItem("role", res.data.role);
        localStorage.setItem("token", res.data.token);

        if (res.data.role === "student" && res.data.user_id) {
          localStorage.setItem("user_Id", res.data.user_id);
          localStorage.setItem("student_Id", res.data.student_id);

          setTimeout(() => navigate("/student"), 600);
        } else if (res.data.role === "staff") {
          localStorage.setItem("user_Id", res.data.user_id);
          localStorage.setItem("teacher_Id", res.data.teacher_id);

          setTimeout(() => navigate("/teacher"), 600);
        } else if (res.data.role === "admin") {
          localStorage.setItem(
            "adminInfo",
            JSON.stringify({
              name: res.data.name,
              email: res.data.email,
            })
          );

          setTimeout(() => navigate("/admin"), 600);
        }
      } else {
        setLoading(false);
        toast.error("Login failed");
      }
    } catch (error) {
      setLoading(false);
      toast.error(error.response?.data?.message || error.response?.data?.error || "Login failed");
    }
  };

  return (
    <div
      className="w-screen h-screen flex items-center justify-center bg-cover bg-center relative
      max-sm:p-4"
      style={{ backgroundImage: "url('/Login.jpg')" }}
    >
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      {/* Card Wrapper */}
      <div
        className="bg-[var(--bg-app)] w-[800px] h-[550px] rounded-[30px] overflow-hidden flex shadow-[var(--shadow-modal)]
        max-sm:flex-col max-sm:w-[90%] max-sm:h-auto max-sm:rounded-[20px]"
      >
        {/* Left Section */}
        <div
          className="w-1/2 bg-[var(--bg-login-panel)] p-10 flex flex-col justify-center rounded-[30px]
          shadow-[3px_0px_4px_0px_rgba(0,0,0,0.1)]
          max-sm:w-full max-sm:items-center max-sm:p-6 max-sm:rounded-b-none"
        >
          <h1 className="font-bold text-[var(--text-brand)] text-5xl ml-[30px] mb-2 max-sm:ml-0 max-sm:text-3xl text-center">
            Welcome to
          </h1>
          <h2 className="text-5xl font-extrabold text-[var(--text-brand)] ml-[30px] mb-6 max-sm:ml-0 max-sm:text-4xl text-center">
            EDU-VILLa
          </h2>

          {/* Role Selection */}
          <div
            className="flex items-center justify-around gap-8 mb-6 text-[var(--text-brand)] 
            font-medium max-sm:gap-3"
          >
            {["student", "staff", "admin"].map((item) => (
              <label key={item} className="flex items-center gap-1">
                <input
                  type="radio"
                  value={item}
                  checked={role === item}
                  onChange={(e) => setRole(e.target.value)}
                />
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </label>
            ))}
          </div>

          {/* Form */}
          <form
            onSubmit={handleLogin}
            className="flex flex-col gap-4 justify-center items-center w-full"
          >
            <input
              type="text"
              placeholder="User Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="p-3 bg-[var(--bg-pill-gold)] text-[var(--text-pill-gold)] placeholder:text-gray-700 focus:outline-none 
              w-[70%] h-12 rounded-[10px] shadow-[-3px_4px_6px_rgba(0,0,0,0.25)]
              max-sm:w-[90%]"
              required
              maxLength={20}
            />

            {/* Password */}
            <div className="relative w-[70%] max-sm:w-[90%]">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-3 bg-[var(--bg-pill-gold)] text-[var(--text-pill-gold)] placeholder:text-gray-700 focus:outline-none 
                w-full h-12 rounded-[10px] shadow-[-3px_4px_6px_rgba(0,0,0,0.25)]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* ✅ Animated Login Button */}
            <motion.button
              type="submit"
              disabled={loading || success}
              whileTap={!loading && !success ? { scale: 0.95 } : {}}
              className={`mt-2 bg-[var(--bg-brand-strong)] text-white transition 
              w-[70%] h-10 rounded-[10px] shadow-[-3px_5px_7px_rgba(0,0,0,0.25)]
              flex justify-center items-center gap-2 max-sm:w-[90%]
              ${loading ? "cursor-not-allowed opacity-80" : "hover:bg-[var(--bg-brand-hover)]"}`}
            >
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.span
                    key="success"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-2"
                  >
                    <Check size={20} className="text-white" />
                    Success
                  </motion.span>
                ) : loading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2"
                  >
                    <motion.div
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.6, ease: "linear" }}
                    />
                    Logging in...
                  </motion.div>
                ) : (
                  <motion.span
                    key="text"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    Log In
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>
        </div>

        {/* Right Section */}
        <div className="w-1/2 bg-[var(--bg-app)] flex items-center justify-center p-8 max-sm:w-full max-sm:order-first max-sm:p-4">
          <div className="relative w-[340px] h-[340px] flex items-center justify-center max-sm:w-[70%] max-sm:h-auto">
            {/* Rotating Dashed Circle */}
            <div className="absolute inset-[-20px] border-[3px] border-dashed border-[var(--border-brand)] rounded-full animate-[spin_12s_linear_infinite] opacity-40 max-sm:hidden"></div>
            
            {/* Floating Icons */}
            <div className="absolute top-4 right-0 -mr-6 animate-bounce max-sm:hidden">
              <div className="bg-[var(--bg-card)] p-3 rounded-full shadow-md border border-[var(--border-card)]">
                <GraduationCap className="w-8 h-8 text-[var(--text-brand)]" />
              </div>
            </div>
            
            <div className="absolute bottom-12 left-0 -ml-8 animate-bounce max-sm:hidden" style={{ animationDelay: "150ms" }}>
              <div className="bg-[var(--bg-card)] p-3 rounded-full shadow-md border border-[var(--border-card)]">
                <BookOpen className="w-8 h-8 text-[var(--text-info)]" />
              </div>
            </div>

            <div className="absolute bottom-0 right-10 -mb-6 animate-bounce max-sm:hidden" style={{ animationDelay: "300ms" }}>
              <div className="bg-[var(--bg-card)] p-3 rounded-full shadow-md border border-[var(--border-card)]">
                <Users className="w-8 h-8 text-[var(--text-success)]" />
              </div>
            </div>

            {/* Central Image */}
            <motion.img
              src="/school-19.png"
              alt="Login Illustration"
              className="w-full h-full object-contain relative z-10"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              whileHover={{ scale: 1.05 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login2;

