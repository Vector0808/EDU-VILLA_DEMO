import React from "react";

import { useLocation } from "react-router-dom";
import { useGlobalLoading } from "../src/Context/LoadingContext";
import GlobalSkeleton from "./GlobalSkeleton";
import {motion, AnimatePresence} from "motion/react"


const variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.32 } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.28 } },
};

export default function PageTransitionManager({ children }) {
  const location = useLocation();
  const { isLoading } = useGlobalLoading();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname + (isLoading ? "-loading" : "-ready")}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="min-h-screen bg-gray-50"
      >
        {isLoading ? children : children}
      </motion.div>
    </AnimatePresence>
  );
}





