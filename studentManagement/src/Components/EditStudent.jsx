import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
  });

  useEffect(() => {
    const students = JSON.parse(localStorage.getItem("students")) || [];
    const selectedStudent = students[id];

    if (!selectedStudent) {
      toast.error("Student not found!");
      navigate("/students");
      return;
    }

    setForm(selectedStudent);
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.course) {
      toast.error("All fields are required!");
      return;
    }

    const students = JSON.parse(localStorage.getItem("students")) || [];
    students[id] = form;

    localStorage.setItem("students", JSON.stringify(students));

    toast.success("Student updated successfully!");
    navigate("/students");
  };

  return (
    <div className="border-2 h-[80vh] w-full bg-[linear-gradient(to_bottom,#ffffff,#f3f3f3,#e7e7e7,#dbdbdb,#cfcfcf,#c4c4c4,#bababa,#afafaf,#a3a3a3,#979797,#8b8b8b,#7f7f7f)] flex justify-center items-center">
      <fieldset className="border-2 border-black w-[900px] h-[500px] p-7 bg-[#bbbb]">
        <legend className="text-2xl font-bold text-black">Edit Student</legend>

        <form onSubmit={handleUpdate} className="flex flex-col gap-3">

          <div>
            <label className="text-[22px] font-semibold">Name:</label>
            <input
              type="text"
              id="name"
              value={form.name}
              onChange={handleChange}
              className="border-2 w-full pl-3 h-[45px] font-semibold text-xl"
            />
          </div>

          <div>
            <label className="text-[22px] font-semibold">Email:</label>
            <input
              type="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              className="border-2 w-full pl-3 h-[45px] font-semibold text-xl"
            />
          </div>

          <div>
            <label className="text-[22px] font-semibold">Course:</label>
            <select
              id="course"
              value={form.course}
              onChange={handleChange}
              className="border-2 w-full pl-3 h-[45px] font-semibold text-xl"
            >
              <option value="">Select a course</option>
              <option value="HTML">HTML</option>
              <option value="CSS">CSS</option>
              <option value="JavaScript">JavaScript</option>
              <option value="ReactJS">ReactJS</option>
              <option value="NodeJS">NodeJS</option>
            </select>
          </div>

          <button
            type="submit"
            className="h-[50px] mt-3  w-[250px] rounded-4xl text-2xl font-semibold bg-black text-white self-center"
          >
            Update
          </button>

        </form>
      </fieldset>
    </div>
  );
};

export default EditStudent;
