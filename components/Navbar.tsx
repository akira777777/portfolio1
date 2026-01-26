import React from 'react';

interface NavbarProps {
  logoText?: string;
  onLogoClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ logoText = 'FLUX', onLogoClick }) => {
  return (
    <nav className="w-full h-[40px] bg-black border-b border-[#383737] flex items-center justify-between px-8 fixed top-0 z-50">
      {/* Logo */}
      <button
        onClick={onLogoClick}
        className="text-white font-bold text-lg tracking-widest hover:opacity-80 transition-opacity"
      >
        {logoText}
      </button>

      {/* Nav Items */}
      <ul className="hidden md:flex gap-8 items-center text-sm">
        <li>
          <a href="/" className="text-gray-300 hover:text-white transition-colors">
            Home
          </a>
        </li>
        <li>
          <a href="/about" className="text-gray-300 hover:text-white transition-colors">
            About
          </a>
        </li>
        <li>
          <a href="/work" className="text-gray-300 hover:text-white transition-colors">
            Work
          </a>
        </li>
        <li>
          <a href="/contact" className="text-gray-300 hover:text-white transition-colors">
            Contact
          </a>
        </li>
      </ul>

      {/* CTA Button */}
      <button className="hidden md:block px-6 py-2 bg-[#0A84FF] text-white text-sm font-semibold rounded-full hover:bg-blue-600 transition-colors">
        Get Started
      </button>

      {/* Mobile Menu Button */}
      <button title="Menu" className="md:hidden text-gray-300 hover:text-white">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </nav>
  );
};
