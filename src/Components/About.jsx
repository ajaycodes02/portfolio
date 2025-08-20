import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center bg-gray-100 px-6 py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl w-full text-center"
      >
        {/* Title */}
        <motion.h2
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-indigo-600 mb-6"
        >
          About Me
        </motion.h2>

        {/* About Text */}
        <motion.p
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="text-lg text-gray-700 leading-relaxed mb-4"
        >
          Hi, I’m <span className="font-semibold text-indigo-600">Ajay</span>, a
          final year{" "}
          <span className="font-semibold">
            B.Tech student in Artificial Intelligence & Data Science
          </span>
          . I’m passionate about combining AI with modern web technologies to
          create smart and user-friendly applications.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg text-gray-700 leading-relaxed mb-6"
        >
          I also specialize in{" "}
          <span className="font-semibold">React.js web design & development</span>
          , where I enjoy building interactive, responsive, and visually
          appealing websites.
        </motion.p>

        {/* Personal Details */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white shadow-lg rounded-2xl p-6 mb-6 text-left"
        >
          <h3 className="text-2xl font-semibold text-indigo-600 mb-4">
            Personal Details
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li>
              <span className="font-semibold">Name:</span> Ajay S
            </li>
            <li>
              <span className="font-semibold">Degree:</span> B.Tech - AI & Data
              Science
            </li>
            <li>
              <span className="font-semibold">Year:</span> Final Year
            </li>
            <li>
              <span className="font-semibold">Role:</span> Frontend Developer &
              AI Enthusiast
            </li>
            <li>
              <span className="font-semibold">Location:</span> India
            </li>
          </ul>
        </motion.div>

        {/* Hobbies */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white shadow-lg rounded-2xl p-6 text-left"
        >
          <h3 className="text-2xl font-semibold text-indigo-600 mb-4">
            Hobbies
          </h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <motion.li
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              Exploring new technologies and AI tools 🤖
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              Web design & creative UI/UX 🎨
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              Traveling and exploring new places ✈️
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              Playing chess and solving puzzles ♟️
            </motion.li>
            <motion.li
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              Listening to music 🎶
            </motion.li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
