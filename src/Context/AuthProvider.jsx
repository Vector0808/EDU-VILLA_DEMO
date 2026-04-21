import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Initialize user from localStorage
    const savedUser = {
      user_id: localStorage.getItem("user_Id"),
      student_Id: localStorage.getItem("student_Id"),
      teacher_Id: localStorage.getItem("teacher_Id"),
      role: localStorage.getItem("role"),
      token: localStorage.getItem("token"),
    };

    if (savedUser.user_id) {
      setUser(savedUser);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Fixed hook
export const useAuth = () => {
  return useContext(AuthContext);
};

export default AuthProvider