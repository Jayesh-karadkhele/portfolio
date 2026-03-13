"use client";

import { motion } from "framer-motion";
import { FaJava, FaJs, FaReact, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiMysql, SiSpring } from "react-icons/si";

const skills = [
  { name: "Java", icon: FaJava, color: "text-[#ed8b00]" },
  { name: "JavaScript", icon: FaJs, color: "text-[#F7DF1E]" },
  { name: "React", icon: FaReact, color: "text-[#61DAFB]" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "SQL", icon: SiMysql, color: "text-[#4479A1]" },
  { name: "HTML", icon: FaHtml5, color: "text-[#E34F26]" },
  { name: "CSS", icon: FaCss3Alt, color: "text-[#1572B6]" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-[#06B6D4]" },
  { name: "Spring Boot", icon: SiSpring, color: "text-[#6DB33F]" },
  { name: "Git", icon: FaGitAlt, color: "text-[#F05032]" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
      {/* Background Image Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.1] mix-blend-screen bg-cover bg-fixed bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/images/skills-pattern.png")' }}
      ></div>
      
      {/* Dark Gradient Overlay for the pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]"></div>
      
      <div className="container px-4 md:px-8 lg:px-12 mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-foreground mb-4 uppercase">Technical Skills</h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-8" />
          <p className="max-w-2xl mx-auto text-lg text-gray-500 font-medium tracking-wide">
            A comprehensive list of the tools and technologies I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="bg-zinc-900/50 border border-white/5 aspect-square flex flex-col items-center justify-center gap-6 group hover:border-white/20 hover:bg-zinc-900 transition-all duration-300 rounded-3xl"
            >
              <skill.icon className={`w-14 h-14 ${skill.color} transition-transform duration-300 group-hover:scale-110`} />
              <span className="font-bold text-sm text-gray-400 group-hover:text-white transition-colors tracking-widest uppercase">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
