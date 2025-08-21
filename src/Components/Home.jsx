import React from "react";

export default function About() {
  return (
    <section
      id="home"
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 text-center"
    >
      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-yellow-300">Ajay</span>
      </h1>
      <p className="text-lg md:text-xl leading-relaxed max-w-2xl">
        I’m <span className="font-bold">Ajay</span>, a{" "}
        <span className="text-yellow-300 font-semibold">Frontend Developer</span>{" "}
        and <span className="text-yellow-300 font-semibold">AI Enthusiast</span>.  
        I love blending creativity with logic to design smooth, responsive, and
        user-friendly web experiences.
      </p>
    </section>
  );
}
