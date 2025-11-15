import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const StudentList = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  const handleDelete = (index) => {
    if (confirm("Delete this student?")) {
      const newList = students.filter((_, i) => i !== index);
      setStudents(newList);
      localStorage.setItem("students", JSON.stringify(newList));

      toast.success("Student deleted successfully!");
    } else {
      toast.info("Delete cancelled");
    }
  };

  return (
    <div className="border-2 h-[80vh] w-full bg-[linear-gradient(to_bottom,#ffffff,#f3f3f3,#e7e7e7,#dbdbdb,#cfcfcf,#c4c4c4,#bababa,#afafaf,#a3a3a3,#979797,#8b8b8b,#7f7f7f)] flex justify-center items-center">
      <fieldset className="border-2 border-black w-[900px] h-[500px] p-7 bg-[#bbbbbb] overflow-auto">
        <legend className="text-2xl font-bold text-black">
          Student List
        </legend>

        <div className="flex justify-end mb-4">
          <Link
            to="/"
            className="px-4 py-2 bg-black text-white text-xl rounded-lg font-semibold"
          >
            + Add Student
          </Link>
        </div>

        {students.length === 0 ? (
          <p className="text-center text-2xl font-semibold">
            No student data found.
          </p>
        ) : (
          <table className="w-full border-[1.2px] text-xl font-semibold border-separate ">
            <thead>
              <tr className="bg-[#ffffff]">
                <th className="border-[0.01px] p-2">Name</th>
                <th className="border-[0.01px] p-2">Email</th>
                <th className="border-[0.01px] p-2">Course</th>
                <th className="border-[0.01px] p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((st, index) => (
                <tr key={index} className="text-center bg-[#c9c9c9]">
                  <td className="border-[0.01px] p-2">{st.name}</td>
                  <td className="border-[0.01px] p-2">{st.email}</td>
                  <td className="border-[0.01px] p-2">{st.course}</td>

                  <td className="border-[0.01px] p-2 flex gap-3 justify-center">
                 
                    <Link
                      to={`/edit/${index}`}
                      className="bg-green-600 text-white px-4 py-1 rounded-lg text-lg"
                    >
                      Edit
                    </Link>

           
                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-600 text-white px-4 py-1 rounded-lg text-lg"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </fieldset>
    </div>
  );
};

export default StudentList;
