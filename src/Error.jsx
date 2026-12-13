import React from 'react'

const Error = () => {
  return (
    <div className="flex justify-center items-center flex-col h-screen bg-[var(--bg-app)]">
        <h1 className="text-center justify-start text-[var(--text-primary)] text-8xl font-semibold font-['Poppins'] capitalize">404</h1>
        <h2 className="text-center justify-start text-[var(--text-primary)] text-2xl font-semibold font-['Poppins'] capitalize">page not found</h2>
        <img src="/  /Error 2 1.svg" alt="" />
    </div>
  )
}

export default Error