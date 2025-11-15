import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t-2 h-[130px] bg-black text-white flex items-center">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-6">

        {/* Left Section */}
        <div className="text-center md:text-left mb-3 md:mb-0">
          <h3 className="text-xl font-semibold">Student Management System</h3>
          <p className="text-sm text-gray-300">
            Manage student records quickly & efficiently.
          </p>
        </div>

       
        <div className="flex space-x-6 text-gray-200 text-sm">
          <h1 >Quick Links:</h1>
          <a href="/" className="hover:text-cyan-200 transition">Home</a>
          <a href="/students" className="hover:text-cyan-200 transition">Students</a>
          <a href="/about" className="hover:text-cyan-200 transition">About</a>
        </div>

       
        <div className="text-gray-300 text-sm">
          © 2025 Student Manager
        </div>
      </div>
    </footer>
  )
}

export default Footer
