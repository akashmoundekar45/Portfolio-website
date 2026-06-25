import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <>
     <section className="min-h-screen bg-slate-950 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold">Contact Me</h1>
          <p className="text-gray-400 mt-4">
            Let's discuss your project or just say hello 👋
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Get In Touch
            </h2>

            <p className="text-gray-400 mb-8">
              I'm always interested in new opportunities,
              collaborations, and exciting projects.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4 bg-slate-900 p-4 rounded-xl">
                <FaEnvelope className="text-blue-400 text-2xl" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-gray-400">yourmail@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-slate-900 p-4 rounded-xl">
                <FaPhoneAlt className="text-green-400 text-2xl" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-gray-400">+91 9876543210</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-slate-900 p-4 rounded-xl">
                <FaMapMarkerAlt className="text-red-400 text-2xl" />
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-gray-400">Maharashtra, India</p>
                </div>
              </div>

            </div>

            {/* Social Icons */}
            <div className="flex gap-5 mt-8 text-3xl">
              <a href="#" className="hover:text-blue-400 transition">
                <FaLinkedin />
              </a>

              <a href="#" className="hover:text-gray-400 transition">
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="bg-slate-900 p-8 rounded-3xl shadow-lg">

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-4 rounded-xl bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-600 py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
    </>
  );
};

export default Contact;