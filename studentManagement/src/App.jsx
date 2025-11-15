import React from 'react'
import {toast , ToastContainer} from "react-toastify"
import "react-toastify/dist/ReactToastify.css";
import StudentManagement from './Components/StudentManagement '
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom'
import StudentList from './Components/StudentList'
import EditStudent from './Components/EditStudent'
import About from './Components/About'

const App = () => {
  return (
    <div className='h-full w-full '>
   <Navbar/>
   <ToastContainer/>
   
      <Routes>
        <Route path="/" element={<StudentManagement />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/edit/:id" element={<EditStudent />} />
        <Route path="/about" element={<About />} />


      </Routes>
      
      <Footer/>
    </div>
  )
}

export default App
