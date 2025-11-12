import React from 'react';

const Header = () => {
  return (
    <header className="flex justify-between items-center px-8 py-4 bg-[#0A0E16] fixed w-full top-0 z-50">
      <h1 className="text-2xl font-bold text-cyan-400">IRONSOFT</h1>
      <nav className="hidden md:flex gap-6 text-sm">
        <a href="#services" className="hover:text-cyan-400">
          Services
        </a>
        <a href="#projects" className="hover:text-cyan-400">
          Case Studies
        </a>
        <a href="#about" className="hover:text-cyan-400">
          About
        </a>
        <a href="#contact" className="hover:text-cyan-400">
          Contact
        </a>
      </nav>
      <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-md text-white text-sm">
        Check this now!
      </button>
    </header>
  );
};

export default Header;
