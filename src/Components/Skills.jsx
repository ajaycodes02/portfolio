import React from "react";
import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    { id: 1, name: "MongoDB", desc: "NoSQL database for scalable applications" },
    { id: 2, name: "Express.js", desc: "Backend framework for building APIs" },
    { id: 3, name: "React.js", desc: "Frontend library for building UI" },
    { id: 4, name: "Node.js", desc: "JavaScript runtime for backend development" },
    { id: 5, name: "JavaScript", desc: "Core programming language for web apps" },
    { id: 6, name: "Tailwind CSS", desc: "Utility-first CSS framework for styling" },
    { id: 7, name: "Artificial Intelligence", desc: "Building intelligent solutions using ML & AI" },
    { id: 8, name: "Data Science", desc: "Analyzing and extracting insights from data" },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-gray-100 px-6 py-12"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-4xl font-bold text-indigo-600 mb-6">My Skills</h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          As a B.Tech Artificial Intelligence & Data Science student and React web designer, 
          I specialize in full-stack development with the MERN stack and AI/ML-based projects.
        </p>

        {/* Skills Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white shadow-md rounded-2xl p-6 cursor-pointer 
                         hover:shadow-indigo-300 transition duration-300"
            >
              <h3 className="text-xl font-semibold text-indigo-600 mb-2">
                {skill.name}
              </h3>
              <p className="text-gray-600 text-sm">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
