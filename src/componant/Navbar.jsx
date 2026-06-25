import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <>
  <nav className="bg-slate-900 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          MyPortfolio
        </h1>

        {/* Navigation Links */}
        <ul className="flex gap-6">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-400 font-semibold"
                  : "hover:text-cyan-400"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-400 font-semibold"
                  : "hover:text-cyan-400"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/project"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-400 font-semibold"
                  : "hover:text-cyan-400"
              }
            >
              Project
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-400 font-semibold"
                  : "hover:text-cyan-400"
              }
            >
              Contact
            </NavLink>
          </li>


          
          <li>
            <NavLink
              to="/Skill"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-400 font-semibold"
                  : "hover:text-cyan-400"
              }
            >
              Skill
            </NavLink>
          </li>
        </ul>

      </div>
    </nav>
    </>
  )
}


export default Navbar