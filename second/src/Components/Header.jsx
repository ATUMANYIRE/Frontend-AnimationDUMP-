import React from "react";
import { motion } from "framer-motion";

const Header = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  // Motion variant for fade-in
  const fadeIn = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="relative w-full px-4 py-4 bg-[#a0a8b0] text-white flex items-center justify-center"
    >
      <ul className="flex gap-8 pt-6">
        {["home", "about", "gallery"].map((section) => (
          <li
            key={section}
            className="hover:text-[#64748b] font-bold cursor-pointer capitalize"
            onClick={() => scrollToSection(section)}
          >
            {section.replace(/^\w/, (c) => c.toUpperCase())} {/* Capitalize */}
          </li>
        ))}
      </ul>

      <motion.div
        initial={{ scale: 0.8 }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="absolute right-20 top-8"
      >
        <button className="w-[120px] h-[50px] bg-gradient-to-br from-[#64748b] to-slate-400 text-white font-bold rounded-lg hover:bg-slate-400">
          Contact us
        </button>
      </motion.div>
    </motion.div>
  );
};

export default Header;
