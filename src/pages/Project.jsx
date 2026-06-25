
const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    description:
      "A modern portfolio website built with React and Tailwind CSS.",
  },
  {
    id: 2,
    title: "E-Commerce App",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
    description:
      "Responsive online shopping platform with modern UI.",
  },
  {
    id: 3,
    title: "Weather App",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b",
    description:
      "Real-time weather application using APIs.",
  },
];
const Project = () => {
  return (
    <>
    <section className="min-h-screen bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold">My Projects</h1>
          <p className="text-gray-400 mt-4">
            Some of my recent work and creative projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project) => (
            <div
              key={project.id}
              className="group h-96 [perspective:1000px]"
            >
              <div
                className="
                  relative h-full w-full
                  rounded-3xl
                  transition-all duration-700
                  [transform-style:preserve-3d]
                  group-hover:[transform:rotateY(180deg)]
                "
              >
                {/* Front Side */}
                <div
                  className="
                    absolute inset-0
                    [backface-visibility:hidden]
                    overflow-hidden
                    rounded-3xl
                    bg-slate-900
                    border border-slate-800
                    shadow-xl
                  "
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-64 w-full object-cover"
                  />

                  <div className="p-6">
                    <h2 className="text-2xl font-bold">
                      {project.title}
                    </h2>

                    <p className="text-gray-400 mt-2">
                      Hover to view details
                    </p>
                  </div>
                </div>

                {/* Back Side */}
                <div
                  className="
                    absolute inset-0
                    [transform:rotateY(180deg)]
                    [backface-visibility:hidden]
                    rounded-3xl
                    bg-gradient-to-br
                    from-blue-600
                    to-purple-700
                    p-8
                    flex flex-col
                    justify-center
                    items-center
                    text-center
                  "
                >
                  <h2 className="text-3xl font-bold mb-4">
                    {project.title}
                  </h2>

                  <p className="mb-6">
                    {project.description}
                  </p>

                  <div className="flex gap-4">
                    <button className="px-5 py-2 bg-white text-black rounded-lg font-semibold">
                      Live Demo
                    </button>

                    <button className="px-5 py-2 border border-white rounded-lg">
                      GitHub
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
    </>
  )
}

export default Project