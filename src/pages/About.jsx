import React from 'react'

const About = () => {
  return (
  <section className="min-h-screen bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold">About Me</h1>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Passionate Frontend Developer focused on creating beautiful,
            responsive, and user-friendly web applications.
          </p>
        </div>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center gap-16">

          {/* Image */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Profile"
              className="w-72 md:w-96 rounded-3xl shadow-2xl"
            />
          </div>

          {/* Text */}
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-6">
              Hi, I'm Akash 👋
            </h2>

            <p className="text-gray-400 leading-relaxed mb-4">
              I am a Frontend React Developer who loves building modern,
              responsive, and interactive websites. My goal is to create
              digital experiences that are both visually appealing and easy
              to use.
            </p>

            <p className="text-gray-400 leading-relaxed mb-8">
              I work with React, JavaScript, Tailwind CSS, HTML, and CSS.
              I enjoy learning new technologies and continuously improving
              my development skills.
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
                <h3 className="text-2xl font-bold text-blue-400">20+</h3>
                <p className="text-gray-400">Projects Completed</p>
              </div>

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
                <h3 className="text-2xl font-bold text-blue-400">10+</h3>
                <p className="text-gray-400">Technologies</p>
              </div>

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
                <h3 className="text-2xl font-bold text-blue-400">100%</h3>
                <p className="text-gray-400">Responsive Design</p>
              </div>

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
                <h3 className="text-2xl font-bold text-blue-400">24/7</h3>
                <p className="text-gray-400">Learning</p>
              </div>

            </div>

            {/* Button */}
            <button className="mt-8 px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition">
              Download Resume
            </button>

          </div>
        </div>

      </div>
    </section>
  )
}

export default About