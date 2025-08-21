  import React from "react";

  export default function Header() {
    return (
      <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
        <nav className="container mx-auto flex justify-between items-center py-4 px-6 text-white">
          {/* Logo / Name */}
          <h1 className="text-2xl font-bold tracking-wide">
            <span className="text-yellow-300">Ajay</span>.Portfolio
          </h1>

          {/* Nav Links */}
          <ul className="flex space-x-6 font-medium">
            <li>
              <a
                href="#home"
                className="hover:text-yellow-300 transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-yellow-300 transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className="hover:text-yellow-300 transition-colors"
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="hover:text-yellow-300 transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-yellow-300 transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>
    );
  }
