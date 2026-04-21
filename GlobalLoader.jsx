import React from "react";

const GlobalLoader = () => {
  return (
    <>
      {/* Local fade-in animation (no tailwind config) */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
           @keyframes fadeOut {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        `}
      </style>

      <div
        className="fixed inset-0 z-[9999] bg-[#F2EBD9] flex items-center justify-center"
        style={{ animation: "fadeIn 0.25s ease-in-out" }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#0A66C2] border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-700 font-medium">Loading...</p>
        </div>
      </div>
    </>
  );
};

export default GlobalLoader;
