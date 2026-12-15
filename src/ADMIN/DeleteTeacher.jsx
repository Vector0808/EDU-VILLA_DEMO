/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/axiosConfig";
import { toast } from "react-toastify";
import ButtonLoader from "../components/ButtonLoader";

const DeleteTeacher = ({ teacherId, onClose }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleDelete = async () => {
    const ID = teacherId;
    if (!ID) {
      toast.warning("No user selected!");
      return;
    }
    try {
      setLoading(true);

      const response = await API.delete(`/api/admin/delete/teacher/${ID}`);
      //console.log("Delete Response:", response.data);
      toast.success("User deleted successfully");
      onClose(); // close modal after success
      navigate("/CheckInTeacher/teacher");
    } catch (error) {
      console.error("Delete Error:", error);
      toast.error("Failed to delete user");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-[var(--bg-modal-overlay)]"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-[500px] h-48 relative border border-[var(--border-dark)] bg-[var(--bg-modal-warm)] rounded-2xl p-6 text-[var(--text-primary)] flex flex-col items-center shadow-[var(--shadow-modal)]"
      >
        <p className="justify-start text-[var(--text-primary)] text-base mb-5 font-bold font-['Inter']">
          By selecting delete, all data of this ID will be deleted from all
          across the app.
          <br />
          <br />
          Are you sure you want to delete it!!!
        </p>

        <div className="flex  items-center justify-center gap-[100px]">
          <button
            onClick={handleDelete}
            disabled={loading}
            className="w-36 cursor-pointer h-10 px-2.5 py-2 bg-red-700 rounded-[100px]  outline-[1.50px] outline-offset-[-1.50px] outline-[#576238] inline-flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <span className='text-center justify-start text-white text-xl font-bold font-["Poppins"] inline-flex items-center justify-center'>
              {loading ? <ButtonLoader size={16} label="Deleting..." /> : "Delete"}
            </span>
          </button>

          <button
            className="w-36 h-10 cursor-pointer px-2.5 py-2 bg-sky-800 rounded-full  outline-[1.50px] outline-offset-[-1px] outline-black inline-flex justify-center items-center gap-2"
            onClick={() => onClose()}
          >
            <span className='text-center justify-start text-white text-xl font-bold font-["Poppins"]'>
              Cancel
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default DeleteTeacher;
