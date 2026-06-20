import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md">
      <div className="flex justify-between items-center px-5 md:px-10 py-4">
        {/* Left: Logo + Name */}
        <div className="flex items-center space-x-2">
          {/* Circle logo */}
          <motion.div
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="h-10 w-10 rounded-md bg-gradient-to-tr from-green-600 to-blue-950 flex items-center justify-center -mr-1"
          >
            <p className="text-2xl font-sans font-extrabold text-white">A</p>
          </motion.div>

          {/* Name */}
          <motion.p
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-blue-950 font-sans font-bold text-lg flex items-center"
          >
            <span className="text-green-600 font-extrabold text-xl -mr-1">Alpha</span>
            <span className="ml-0 font-extrabold text-xl tracking-tight">Tour</span>
          </motion.p>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8 font-sans font-semibold text-xs text-blue-950">
          <a href="#" className="hover:text-green-600 transition-colors duration-300">HOME</a>
          <a href="#" className="hover:text-green-600 transition-colors duration-300">ABOUT</a>
          <a href="#" className="hover:text-green-600 transition-colors duration-300">GALLERY</a>
          <a href="#" className="hover:text-green-600 transition-colors duration-300">TESTIMONIALS</a>
          <a href="#" className="hover:text-green-600 transition-colors duration-300">BLOG</a>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="h-10 w-[100px] rounded-md bg-gradient-to-tr from-green-600 to-blue-950 flex items-center justify-center text-white"
          >
            Login
          </motion.button>
        </nav>

        {/* Hamburger (Mobile) */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-blue-950 focus:outline-none"
          >
            <motion.svg
              key={isOpen ? "close" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </motion.svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu with Animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden px-5 pb-4 flex flex-col space-y-3 font-sans font-semibold text-blue-950 bg-white/90 backdrop-blur-md"
          >
            <a href="#" className="hover:text-green-600 transition-colors duration-300">HOME</a>
            <a href="#" className="hover:text-green-600 transition-colors duration-300">ABOUT</a>
            <a href="#" className="hover:text-green-600 transition-colors duration-300">GALLERY</a>
            <a href="#" className="hover:text-green-600 transition-colors duration-300">TESTIMONIALS</a>
            <a href="#" className="hover:text-green-600 transition-colors duration-300">BLOG</a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="h-10 w-full rounded-md bg-gradient-to-tr from-green-600 to-blue-950 flex items-center justify-center text-white"
            >
              Login
            </motion.button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
