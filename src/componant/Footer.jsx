import { NavLink } from "react-router-dom";
const Footer = () => {
  return (
    <>
      <footer className="bg-slate-900 text-white py-6 mt-1">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-xl font-semibold">Akash Portfolio</h2>

          <p className="text-gray-400 mt-2">
            Frontend Developer | React & Tailwind CSS
          </p>

          <p className="text-gray-500 text-sm mt-4">
            © {new Date().getFullYear()} Akash Portfolio. All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  )
}

export default Footer