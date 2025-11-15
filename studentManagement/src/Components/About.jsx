import React from "react";

const About = () => {
  return (
    <div className="border-2 h-[80vh] w-full bg-[linear-gradient(to_bottom,#ffffff,#f3f3f3,#e7e7e7,#dbdbdb,#cfcfcf,#c4c4c4,#bababa,#afafaf,#a3a3a3,#979797,#8b8b8b,#7f7f7f)] flex justify-center items-center">
      <fieldset className="border-2 border-black w-[900px] h-[500px] p-7 bg-[#bbbbbb] overflow-auto">
        <legend className="text-2xl font-bold text-black">About</legend>

        <div className="text-xl leading-relaxed font-semibold text-gray-800 p-3">
              <p className="mb-4">
                <h2 className="text-3xl font-bold mb-4 text-black"> Project Overview</h2>
           
        <ul className="list-disc pl-6 mb-4 text-gray-900">
            <li>
        This is a simple and user-friendly Student Management System built using React.js.

            </li>
            <li>
        It allows users to add, view, edit, and delete student information easily.

            </li>
            <li>
        All data is stored in localStorage, making the project lightweight and fully client-side.

            </li>
        </ul>

          </p>
          <p className="mb-4">
            <h2 className="text-3xl font-bold mb-4 text-black"> Technologies Used</h2>
            <ul className="list-disc pl-6 mb-4 text-gray-900">
                <li><h3 className="text-2xl font-semibold mb-4  inline">React.js — </h3>Component-based UI</li>
                <li> <h3 className="text-2xl font-semibold mb-4 text-cyan-0 inline">React Router DOM — </h3>Navigation</li>
                <li> <h3 className="text-2xl font-semibold mb-4 text-cyan-0 inline">React Toastify —</h3> Notifications</li>
                <li> <h3 className="text-2xl font-semibold mb-4 text-cyan-0 inline">Tailwind CSS —</h3> Styling</li>
                <li><h3 className="text-2xl font-semibold mb-4 text-cyan-0 inline">LocalStorage —</h3> Data persistence</li>
                <li>JavaScript (ES6)</li>
            </ul>
          </p>
          <h2 className="text-3xl font-bold mb-4 text-black">Hello, I'm Avinash Sharma </h2>

          <p className="mb-4">
            I am Avinash Sharma, a Computer Science graduate from the University of Engineering and Management, Kolkata (2025). I enjoy building websites that are easy to use and look good. I focus on writing clear code, improving the user experience, and learning new things to get better at what I do.

I aim to create work that is practical, useful, and reliable.
          </p>

          <p className="mb-4">
           My Skills:
          </p>

          <ul className="list-disc pl-6 mb-4">
            <li><h3 className="text-2xl font-semibold mb-4 text-cyan-0 inline">Languages:</h3> JavaScript, Java, Python, HTML5, CSS</li>
            <li> <h3 className="text-2xl font-semibold mb-4 text-cyan-0 inline">Frameworks & Libraries:</h3> React.js, Node.js, Express.js, Tailwind CSS</li>
            <li><h3 className="text-2xl font-semibold mb-4 text-cyan-0 inline">Databases:</h3> MongoDB</li>
            
          </ul>

          
        </div>
      </fieldset>
    </div>
  );
};

export default About;
