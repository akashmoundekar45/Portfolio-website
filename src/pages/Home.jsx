import { NavLink } from "react-router-dom";
import { FaArrowRight, FaEnvelope } from "react-icons/fa";

const Home = () => {
  return (
    <div className="bg-[#050816] text-white min-h-screen overflow-hidden">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div>
            <p className="text-green-400 uppercase tracking-widest">
              Hello, I'm
            </p>  

            <h1 className="text-6xl md:text-8xl font-bold mt-4">
              Akash
            </h1>

            <h2 className="text-3xl md:text-5xl text-green-400 font-bold mt-2">
              Frontend Developer
            </h2>

            <p className="text-gray-400 mt-6 text-lg max-w-xl">
              I build responsive websites using React, Tailwind CSS and
              JavaScript with modern UI and animations.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <NavLink
                to="/project"
                className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl flex items-center gap-2 font-semibold"
              >
                View Projects
                <FaArrowRight />
              </NavLink>

              <NavLink
                to="/contact"
                className="border border-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-white hover:text-black"
              >
                Contact Me
                <FaEnvelope />
              </NavLink>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center relative">
            <div className="absolute w-96 h-96 bg-green-500 rounded-full blur-[120px] opacity-20"></div>

            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43"
              alt="profile"
              className="w-[350px] h-[350px] rounded-full object-cover border-4 border-green-400 z-10"
            />
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="text-center mb-12">
          <p className="text-green-400 uppercase">
            Featured Work
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Some Of My Recent Projects
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-5 hover:-translate-y-3 duration-300">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
              className="rounded-xl h-48 w-full object-cover"
              alt=""
            />

            <h3 className="text-2xl font-bold mt-4">
              Portfolio Website
            </h3>

            <p className="text-gray-400 mt-2">
              Modern React portfolio with animations.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-5 hover:-translate-y-3 duration-300">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f"
              className="rounded-xl h-48 w-full object-cover"
              alt=""
            />

            <h3 className="text-2xl font-bold mt-4">
              Dashboard App
            </h3>

            <p className="text-gray-400 mt-2">
              Admin dashboard with charts and analytics.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-5 hover:-translate-y-3 duration-300">
            <img
              src="https://images.unsplash.com/photo-1522542550221-31fd19575a2d"
              className="rounded-xl h-48 w-full object-cover"
              alt=""
            />

            <h3 className="text-2xl font-bold mt-4">
              E-Commerce
            </h3>

            <p className="text-gray-400 mt-2">
              Shopping website built with React.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;