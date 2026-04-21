import React from 'react'
import { useState } from 'react'
import API from '../API/axiosConfig'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
const Login = () => {

  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [role, setrole] = useState('student')
  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/login", {
      username: name,
      password,
      role,
    });

    // Assuming the backend returns a JWT token like this
    const token = res.data.token;

    localStorage.setItem("token", token);
    localStorage.setItem("role", role);

    // Redirect to dashboard
    navigate("/dashboard");
  } catch (error) {
    alert("Login failed: " + error.response?.data?.message || error.message);
  }
};


  return (
    <div className='bg-[#f0eadc] h-screen flex items-center justify-between flex-row selection:bg-[#ffd95d]'>
      <img src="./Login.jpg" alt="Login" className='w-[720px] h-screen' />
      <div className='flex flex-col justify-center mr-[158px] mt-[10px]'>
        <h1 className="text-center justify-start text-black text-6xl  font-['Audiowide']">Nurul Huda<br/>Academy</h1>
           <div className="flex items-center justify-center gap-4 mt-10">
          {["student", "staff", "admin"].map((r) => (
            <label key={r} className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="radio"
                name="role"
                value={r}
                checked={role === r}
                onChange={(e) => setrole(e.target.value)}
              />
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </label>
          ))}
        </div>
     <div className='flex flex-col items-center justify-center mt-10 gap-[15px]'>

        <form action="" method='post' onSubmit={handleLogin} className='flex flex-col items-center justify-center gap-4 mt-10'>
              <input onChange={(e) => setName(e.target.value)} type="text" placeholder='User Name' className='w-80 h-14 pl-3.5 pr-14 py-2 bg-[#ffd95d] rounded-[10px] inline-flex justify-start items-center '/>
         <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder='Password' className='w-80 h-14 pl-3.5 pr-14 py-2 bg-[#ffd95d] rounded-[10px] inline-flex justify-start items-center '/>
        </form>
        <button type='Submit' onClick={handleLogin} className='w-80 h-11 px-7 py-1.5 bg-[#576238] rounded-[10px] inline-flex justify-center  items-center  text-white text-base font-semibold font-[inter] hover:cursor-pointer hover:bg-[#3e4628] duration-300'>

<Link to="/dashboard" className='text-white'>Login</Link>

        </button>
     </div>

     </div>
    </div>
  )
}

export default Login