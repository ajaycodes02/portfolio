import React from "react";
import { motion } from "framer-motion";

export default function About() {
  // Variants for animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section
      id="about"
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6"
    >
      {/* Animated Container */}
      <motion.div
        className="max-w-3xl text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-6"
          variants={itemVariants}
        >
          About <span className="text-yellow-300">Me</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-lg md:text-xl leading-relaxed mb-6"
          variants={itemVariants}
        >
          I’m <span className="font-bold">Ajay</span>, a{" "}
          <span className="text-yellow-300 font-semibold">Frontend Developer</span>{" "}
          and <span className="text-yellow-300 font-semibold">AI Enthusiast</span>.
          I love blending creativity with logic to design smooth, responsive, and
          user-friendly web experiences. My passion lies in{" "}
          <span className="italic">modern UI/UX design</span> and{" "}
          <span className="italic">AI-powered applications</span>.
        </motion.p>

        {/* Skills highlights */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10"
          variants={containerVariants}
        >
          <motion.div
            className="bg-white text-indigo-700 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform"
            variants={itemVariants}
          >
            <h3 className="text-xl font-bold mb-2">Frontend</h3>
            <p>React, Tailwind, GSAP, Framer Motion</p>
          </motion.div>

          <motion.div
            className="bg-white text-indigo-700 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform"
            variants={itemVariants}
          >
            <h3 className="text-xl font-bold mb-2">AI & ML</h3>
            <p>Python, TensorFlow, NLP, Chatbots</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
