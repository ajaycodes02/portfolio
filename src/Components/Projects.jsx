import React from "react";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      category: "React",
      img: "https://imgs.search.brave.com/1q775REqluFjbvqxnWGvuSmz1b3ibZZ9uihMyCaEzeA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRwbGFjZS5jYW52/YS5jb20vRUFGeUN6/aVFnRzgvMi8wLzE2/MDB3L2NhbnZhLWJs/dWUtZ3JlZW4td2F0/ZXJjb2xvci1mbG93/ZXItY3JlYXRpdmUt/cG9ydGZvbGlvLXBy/ZXNlbnRhdGlvbi0y/SUZHbnlkNjU5MC5q/cGc",
      description:
        "A personal portfolio built with React and Tailwind CSS, featuring smooth animations and responsive design."
    },
    {
      id: 2,
      title: "Resume Builder",
      category: "React",
      img: "https://imgs.search.brave.com/v_EvGHgz5HvGvboGeFW_9aEII0w5137ODfvyNIeY68w/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/Y2FyZWVyc2Vydmlj/ZXMuZmFzLmhhcnZh/cmQuZWR1L3dwLWNv/bnRlbnQvdXBsb2Fk/cy9zaXRlcy8xNjEv/MjAyNC8wNy9SZXN1/bWUtbmV3LTItc2Nh/bGVkLTQwMHgxNTAt/MS5qcGc",
      description:
        "An interactive resume builder web app using React and localStorage to save user data."
    },
    {
      id: 3,
      title: "E-Commerce Frontend",
      category: "React",
      img: "https://imgs.search.brave.com/zTLW2Mj98RAWNHZHRs8c9TVZ0q0ZqGl_clxJcRuzbu4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9j/cm9wcGVkLWltYWdl/LXdvbWFuLWlucHV0/dGluZy1jYXJkLWlu/Zm9ybWF0aW9uLWtl/eS1waG9uZS1sYXB0/b3Atd2hpbGUtc2hv/cHBpbmctb25saW5l/XzE0MjMtNzAuanBn/P3NlbXQ9YWlzX2h5/YnJpZCZ3PTc0MCZx/PTgw",
      description:
        "A frontend for an e-commerce platform with product listings, cart functionality, and user-friendly UI."
    },
    {
      id: 4,
      title: "Blog Website",
      category: "React",
      img: "https://imgs.search.brave.com/5xkzH7Jy7vW0Q-FIlCKhC0KR6OWuYj5SjOwynpGwKg0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9ibG9nZ2luZy1j/b25jZXB0LXdlYi1i/bG9nLXNvY2lhbC1t/ZWRpYS1pbmZvcm1h/dGlvbi1uZXR3b3Jr/LXNudWdseV8zMTk2/NS02MTEwOTEuanBn/P3NlbXQ9YWlzX2h5/YnJpZCZ3PTc0MCZx/PTgw",
      description:
        "A blog website built with React, supporting dynamic post rendering and responsive layouts."
    },
    {
      id: 5,
      title: "AI Sales Prediction",
      category: "AI",
      img: "https://imgs.search.brave.com/-z9zBqst0ux_5pGeZTxAp5sYA11xwdzfIuJMaBd_inA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pMi53/cC5jb20vY2RuLWlt/YWdlcy0xLm1lZGl1/bS5jb20vbWF4Lzg1/MC8xKjB1TTZYWncy/ZUM0RTh5clVNbXRN/QlEuanBlZz93PTg1/MCZyZXNpemU9ODUw/LDQyNSZzc2w9MQ",
      description:
        "An AI/ML project that predicts future sales trends based on past sales data using regression models."
    },
    {
      id: 6,
      title: "Chatbot Assistant",
      category: "AI",
      img: "https://imgs.search.brave.com/vaulNhJ3grDRgaEi7XzA8xP-ETAPdGuibYSBIr42LRs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA5LzczLzg4LzEw/LzM2MF9GXzk3Mzg4/MTA3MV9mUFZVZEti/cWttTnhyMkxPNjBP/d3dmTEYybXkyeFBZ/MC5qcGc",
      description:
        "An AI-powered chatbot that answers user queries using NLP techniques and a trained dataset."
    },
  ];

  return (
    <section id="projects" className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          className="text-4xl font-bold text-indigo-600 mb-10 text-center"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Image */}
              <motion.img
                src={project.img}
                alt={project.title}
                className="w-full h-48 object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-indigo-600 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  Category: {project.category}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
