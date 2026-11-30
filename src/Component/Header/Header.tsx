import { useState, useEffect } from "react";
import { HiMenu } from "react-icons/hi";
import { MdOutlineClose, MdMail } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  // { name: "About", path: "/about" },
  { name: "Resume", path: "/resume" },
  { name: "Projects", path: "/project" },
  { name: "Certificates", path: "/certificate" },
  { name: "Contact Us", path: "/contactUs" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <nav
        className={`h-20 flex items-center justify-between px-6 md:px-12 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0f0715]/80 backdrop-blur-md border-b border-purple-500/20 shadow-lg shadow-purple-950/20"
            : "bg-[#0f0715]"
        }`}
      >
        {/* Email Badge / Logo */}
        <a
          href="mailto:daveparth2604@gmail.com"
          className="inline-flex items-center gap-2 text-white hover:text-purple-400 font-semibold text-sm sm:text-base transition-colors duration-300 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 px-4 py-2 rounded-full"
        >
          <MdMail className="text-purple-400 text-lg" />
          <span>daveparth2604@gmail.com</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 bg-[#140b2a]/40 border border-purple-500/10 px-4 py-1.5 rounded-full backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  isActive
                    ? "text-purple-300 bg-purple-500/20 border border-purple-500/30 shadow-[0_0_12px_rgba(168,85,247,0.2)]"
                    : "text-gray-300 hover:text-white hover:bg-purple-500/10"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={toggleMenu}
          aria-label="Toggle Navigation Menu"
          className="lg:hidden text-gray-200 hover:text-purple-400 text-3xl p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 transition duration-300"
        >
          {isMenuOpen ? <MdOutlineClose /> : <HiMenu />}
        </button>

        {/* Mobile Full-Screen Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 w-full h-screen bg-[#0f0715]/95 backdrop-blur-xl z-50 flex flex-col justify-between p-8 lg:hidden animate-fadeIn">
            {/* Mobile Header Bar */}
            <div className="flex justify-between items-center w-full border-b border-purple-500/20 pb-6">
              <a
                href="mailto:xxxx@gmail.com"
                className="text-white font-semibold text-base"
              >
                xxxx@gmail.com
              </a>
              <button
                onClick={toggleMenu}
                className="text-gray-200 hover:text-purple-400 text-3xl p-2"
              >
                <MdOutlineClose />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="flex flex-col items-center gap-6 my-auto">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={toggleMenu}
                    className={`text-2xl font-bold font-nunito transition-colors duration-300 ${
                      isActive ? "text-purple-400" : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Footer note */}
            <div className="text-center text-xs text-gray-400 pt-6 border-t border-purple-500/20">
              © Parth Dave • Portfolio
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;