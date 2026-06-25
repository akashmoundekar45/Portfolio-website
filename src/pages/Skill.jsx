import React from "react";

const skills = [
  {
    name: "HTML",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Tailwind CSS",
    logo: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
  },
  {
    name: "Git",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
];

function Skill() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <h1 className="text-5xl font-bold text-center mb-4">
          My Skills
        </h1>

        <p className="text-center text-gray-400 mb-12">
          Technologies and tools I use to build modern web applications.
        </p>

        {/* Skills Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900 p-8 rounded-2xl shadow-lg 
              transform transition duration-500 hover:-translate-y-3 
              hover:rotate-2 hover:scale-105 hover:shadow-cyan-500/50"
            >
              <div className="flex flex-col items-center">
                <img
                  src={skill.logo}
                  alt={skill.name}
                  className="w-20 h-20 mb-4 transition-transform duration-500 hover:rotate-[360deg]"
                />
                <h2 className="text-2xl font-semibold">{skill.name}</h2>
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-6 mt-14">
          <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition">
            View Projects
          </button>

          <button className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition">
            Download Resume
          </button>
        </div>

      </div>
    </div>
  );
}

export default Skill;