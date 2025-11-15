import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import {toast} from "react-toastify"



const StudentManagement  = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.course) {
      toast.error("All fields are required");
      return;
    }

    const oldData = JSON.parse(localStorage.getItem("students")) || [];
    localStorage.setItem("students", JSON.stringify([...oldData, form]));
     setForm({
    name: "",
    email: "",
    course: "",
  });
    toast.success("Student added successfully!");

    navigate("/students"); 
  };
  return (
    <div className=' h-[80vh] w-full  bg-[linear-gradient(to_bottom,#ffffff,#f3f3f3,#e7e7e7,#dbdbdb,#cfcfcf,#c4c4c4,#bababa,#afafaf,#a3a3a3,#979797,#8b8b8b,#7f7f7f)] flex justify-center items-center flex-col gap-4'>
      <h1 className='text-4xl font-bold text-black'>Student Management System</h1>

      <fieldset className='border-2 border-[#000000] w-[900px] h-[500px] p-7 bg-[#bbbbbb] bg-cover bg-center'>
        <legend className='text-2xl font-semibold text-black'>Student Data</legend>
        <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
          <div>
            <label htmlFor="nameInp" className='text-[25px] font-semibold  '>Name: </label>
          <input type="text" className='border-2 w-full pl-3 h-[45px] font-semibold text-2xl' id='name'  value={form.name}
              onChange={handleChange} />
          </div>
          
         <div>
           <label htmlFor="emailInp" className='text-[25px] font-semibold  '>Email</label>
          <input type="email" className='border-2 w-full pl-3 h-[45px] font-semibold text-2xl' id='email' placeholder='example@gmail.com'  value={form.email} onChange={handleChange}/>
         </div>
         <div>
           <label htmlFor="course" className='text-[25px] font-semibold '>Select your Course</label>
          <select name="" id="course" className='w-full border-2 pl-3 font-semibold text-2xl h-[45px] ' value={form.course} onChange={handleChange}
              >
             <option value="">Select a course</option>
<option value="HTML">HTML</option>
<option value="CSS">CSS</option>
<option value="JavaScript">JavaScript</option>
<option value="ReactJS">ReactJS</option>
<option value="NodeJS">NodeJS</option>
<option value="ExpressJS">ExpressJS</option>
<option value="MongoDB">MongoDB</option>
<option value="Python">Python</option>
<option value="Django">Django</option>
<option value="Java">Java</option>
<option value="SpringBoot">Spring Boot</option>
<option value="C">C</option>
<option value="CPP">C++</option>
<option value="CSharp">C#</option>
<option value="SQL">SQL</option>

<option value="DevOps">DevOps</option>
<option value="Cloud">Cloud</option>
<option value="CyberSecurity">Cyber Security</option>
<option value="MachineLearning">Machine Learning</option>
<option value="DataScience">Data Science</option>
<option value="DSA">DSA</option>

          </select>
         </div>
          <div className='flex justify-center mt-10'>
            <button type='submit' className='h-[50px]  w-[250px] rounded-4xl text-2xl font-semibold bg-black text-white flex justify-center items-center'>
            Submit
          </button>
          </div>
        </form>
      </fieldset>
      
    </div>
  )
}

export default StudentManagement 
