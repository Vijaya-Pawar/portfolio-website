function Navbar() {
  return (
    <nav
      className="
        fixed top-0 left-0 w-full
        bg-slate-900/80
        backdrop-blur-md
        border-b border-slate-800
        shadow-lg
        z-50
      "
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        
        {/* Logo */}
        <h1
          className="
            text-3xl font-extrabold
            bg-gradient-to-r from-cyan-400 to-purple-500
            bg-clip-text text-transparent
            cursor-pointer
          "
        >
          Vijaya Pawar
        </h1>

        {/* Navigation Links */}
        <ul className="flex items-center gap-8 text-sm font-medium">
          <li>
            <a
              href="#about"
              className="hover:text-cyan-400 transition duration-300"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-cyan-400 transition duration-300"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-cyan-400 transition duration-300"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-cyan-400 transition duration-300"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;