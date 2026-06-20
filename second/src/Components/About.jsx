import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { motion } from "framer-motion";

function Model({ mouse }) {
  const { scene } = useGLTF("/sofa1.glb");
  const ref = useRef();

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += (mouse.current.x * 0.3 - ref.current.rotation.y) * 0.05;
      ref.current.rotation.x += (mouse.current.y * 0.2 - ref.current.rotation.x) * 0.05;
    }
  });

  return <primitive ref={ref} object={scene} scale={3.5} position={[-4, -1.5, 0]} />;
}

const About = () => {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Motion Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <div
      id="about"
      className="relative w-full h-screen bg-white overflow-hidden flex flex-col justify-center"
    >
      {/* 3D Sofa Background */}
      <div className="absolute right-0 top-0 w-full h-full z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[2, 5, 5]} intensity={1} />
          <Model mouse={mouse} />
        </Canvas>
      </div>

      {/* Text Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 px-10 md:px-20 py-10 bg-opacity-80"
      >
        <motion.h1
          variants={fadeUp}
          className="text-4xl font-extrabold font-montserrat text-[#64748b] text-center"
        >
          WHERE COMFORT MEETS
        </motion.h1>

        <motion.span
          variants={fadeUp}
          transition={{ delay: 0.2 }}
          className="mt-1 block bg-clip-text text-transparent bg-gradient-to-b from-[#a0a8b0] to-black text-2xl text-center font-dancing"
        >
          "Timeless elegance"
        </motion.span>

        <motion.p
          variants={fadeUp}
          transition={{ delay: 0.4 }}
          className="text-white text-md md:text-lg text-center mt-6 max-w-4xl mx-auto px-4 font-thin"
        >
          At Vision, we believe that a sofa is more than just furniture—it’s the centerpiece of your
          home and the heart of your living space. Our mission is to bring your dream home to life by
          crafting pieces that combine comfort, style, and elegance. Every sofa is designed with care
          to reflect your personality, create cozy moments, and transform any room into a welcoming
          sanctuary. With attention to quality, modern designs, and timeless aesthetics, we aim to
          make every home feel complete and every moment spent on our furniture unforgettable.
        </motion.p>
      </motion.div>

      <div className="flex justify-between w-full mt-48 px-16 md:px-28">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0, transition: { duration: 0.8 } }}
          viewport={{ once: true }}
          className="text-left"
        >
          <h2 className="text-3xl font-bold font-montserrat text-[#64748b]">Elegance</h2>
          <p className="text-gray-600 max-w-[250px] mt-2">
            A symbol of luxury and sophistication, blending timeless design with modern simplicity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0, transition: { duration: 0.8 } }}
          viewport={{ once: true }}
          className="text-right"
        >
          <h2 className="text-3xl font-bold font-montserrat text-[#64748b]">Comfortness</h2>
          <p className="text-gray-600 max-w-[250px] mt-2 ml-auto">
            Relaxation redefined — comfort that wraps around you, every single time.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
