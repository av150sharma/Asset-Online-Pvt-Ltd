
import React from 'react'
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className='h-17 border-b flex items-center justify-between bg-[#ffffff] shadow-[0px_4px_25px_0px_#0000000D]'>
       
      <div className='flex items-center gap-3'>
        <Link to={"/"}>
          <img 
            src="https://t3.ftcdn.net/jpg/16/04/40/16/240_F_1604401681_rTmKbGYP8nXkX1sVFXgvRhOVdP05UNmT.jpg" 
            alt="" 
            className='h-[60px] w-[75px] rounded-[50px]' 
          />
        </Link>

        <h1 className='font-bold text-3xl'>ASSET ONLINE PVT LTD</h1>
      </div>
{/* 
      <div className='w-2xl bg-blue-300 h-8 rounded-2xl pl-5 flex justify-center items-center'>
        <input 
          type="search" 
          className='w-2xl placeholder:font-bold placeholder:text-xl rounded-2xl border-none outline-none text-xl' 
          placeholder='search' 
        />
      </div> */}

      <div className='flex gap-12 m-25'>
        <Link to={"/"} className='text-xl font-bold text-black hover:text-gray-500'>Home</Link>
        <Link to="/about" className="text-xl font-bold text-black hover:text-gray-500">About</Link>
        <Link to={"/students"} className='text-xl font-bold text-black hover:text-gray-500'>Student List</Link>
      </div>
       
    </nav>
  )
}

export default Navbar
