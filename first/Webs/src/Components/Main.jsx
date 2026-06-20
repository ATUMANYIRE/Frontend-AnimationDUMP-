import React from "react";
import { motion } from "framer-motion";


const Main = () => {
  return (
    <div className="pt-28 font-sans mx-5 md:mx-20 grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
      {/* Left Content */}
      <div className="flex flex-col justify-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold heading-gradient mb-6"
        >
          Discover Rwanda Alpha Tour
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-stone-400 font-normal text-lg md:text-sm max-w-md mb-10"
        >
          Embark on an unforgettable journey through Rwanda’s breathtaking
          landscapes. From rolling hills to serene lakes, every moment with
          Rwanda Alpha Tour promises a story worth telling. Experience nature,
          culture, and adventure like never before.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap gap-6 ml-10"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="h-10 px-6 rounded-md button-gradient hover:scale-105 transition-transform duration-300"
          >
            Login
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="h-8 px-6 rounded-md border-1 border-green-600 text-green-600 hover:text-white hover:bg-green-600 transition-colors duration-300"
          >
            Explore
          </motion.button>
        </motion.div>

        {/* Info cards with stagger effect */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } },
          }}
          className="mt-10 flex flex-wrap gap-6"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6 }}
            className="bg-green-50 p-4 rounded-lg shadow-md w-40 text-center"
          >
            <h3 className="font-bold text-lg text-green-700">10+ Tours</h3>
            <p className="text-sm text-green-900">Explore curated tours.</p>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6 }}
            className="bg-blue-50 p-4 rounded-lg shadow-md w-40 text-center"
          >
            <h3 className="font-bold text-lg text-blue-700">
              100+ Destinations
            </h3>
            <p className="text-sm text-blue-900">See Rwanda's beauty.</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Content */}
      <div className="relative flex justify-center items-center">
        {/* Image placeholder with fade-in */}
        <motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.7 }}
  className="flex justify-center align-center"
>
  <img
    src="/assets/canopy.jpeg"
    alt="Rwanda Canopy Walk"
    className=" rounded-xl shadow-lg lg:w-full  md:w-2/3 sm:w-2/3"
  />
</motion.div>

        
      </div>
    </div>
  );
};

export default Main;
