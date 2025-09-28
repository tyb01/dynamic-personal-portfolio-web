import React, { useState } from "react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur border-b border-green-500 text-green-400 font-mono px-4 md:px-8 py-4 shadow-lg">
      <div className="flex items-center justify-between w-full">
        {/* Center: Title */}
        <div className="flex-1 flex justify-center">
          <div className="text-2xl font-bold tracking-widest text-center">&gt;_Access Granted: Welcome</div>
        </div>
        {/* Right: Hamburger icon for mobile */}
        <div className="flex items-center md:hidden">
          <button
            className="flex flex-col justify-center items-center w-10 h-10 focus:outline-none"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            {/* Three horizontal bars icon */}
            <span className="block w-7 h-0.5 bg-green-400 mb-1"></span>
            <span className="block w-7 h-0.5 bg-green-400 mb-1"></span>
            <span className="block w-7 h-0.5 bg-green-400"></span>
          </button>
        </div>
        {/* Desktop nav */}
        <ul className="hidden md:flex gap-8 text-lg ml-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-green-300 transition">{link.label}</a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile menu as centered pop-up modal */}
      {menuOpen && (
        <>
          {/* Faded overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu overlay"
          />
          {/* Modal */}
          <div className="fixed left-1/2 top-[56px] -translate-x-1/2 bg-[#101c1c] border-2 border-green-500 shadow-2xl z-50 flex flex-col items-center px-6 py-8 rounded-xl w-11/12 max-w-xs md:hidden" style={{maxHeight: 'calc(100dvh - 72px)', overflowY: 'auto'}}>
            <button
              className="absolute top-3 right-3 text-3xl text-green-400 focus:outline-none"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              &times;
            </button>
            <ul className="flex flex-col gap-6 text-xl w-full items-center mt-2">
              {navLinks.map((link) => (
                <li key={link.href} className="w-full text-center">
                  <a
                    href={link.href}
                    className="hover:text-green-300 transition block py-2"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </nav>
  );
}
