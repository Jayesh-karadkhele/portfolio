"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

const experiences = [
  {
    period: "2020 - 2024",
    role: "Bachelor of Engineering",
    company: "Information Technology",
    type: "Education",
    description: [
      "Graduated with a strong foundation in Data Structures, Algorithms, Software Engineering, and Web Development.",
      "Participated in multiple coding competitions and hackathons.",
      "Developed several full-stack projects as part of the curriculum."
    ]
  },
  {
    period: "2023 - Present",
    role: "Full Stack Developer",
    company: "Freelance",
    type: "Professional",
    description: [
      "Building high-performance web applications using React, NextJS, and Spring Boot.",
      "Designing scalable database architectures and RESTful APIs.",
      "Collaborating with clients to deliver custom software solutions."
    ]
  }
];

export default function Experience() {
  const experiences = [
    {
      period: "Current",
      role: "PG-DAC",
      company: "C-DAC",
      type: "education",
      description: "Completing Post Graduate Diploma in Advanced Computing (PG-DAC) to enhance expertise in advanced software development and architecture.",
      icon: GraduationCap,
      color: "cyan"
    },
    {
      period: "2024",
      role: "Business Development Executive",
      company: "DevTown Pvt Ltd",
      type: "work",
      description: "Worked as a Business Development Executive for 8 months, gaining experience in client relations and strategic growth.",
      icon: Briefcase,
      color: "purple"
    },
    {
      period: "2020 - 2024",
      role: "BE In Information Technology",
      company: "Anantrao Pawar College Of Engineering & Research (APCOER)",
      type: "education",
      description: "Graduated with 79% in Information Technology, focusing on core engineering principles and software systems.",
      icon: GraduationCap,
      color: "cyan"
    },
    {
      period: "2018 - 2020",
      role: "HSC (Science)",
      company: "Shri Tripura Junior Science College Latur",
      type: "education",
      description: "Completed HSC in Science under the Reliance Latur Pattern, building a strong foundation in scientific disciplines.",
      icon: GraduationCap,
      color: "purple"
    },
    {
      period: "2018",
      role: "SSC",
      company: "Shri Keshavraj Madhyamik Vidyalaya",
      type: "education",
      description: "Passed out with an excellent score of 85%, demonstrating consistent academic dedication.",
      icon: GraduationCap,
      color: "cyan"
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
      {/* Circuit/Node Background */}
      <div 
        className="absolute inset-0 opacity-[0.07] mix-blend-screen bg-contain bg-center opacity-40 rotate-180"
        style={{ backgroundImage: 'url("/images/skills-pattern.png")' }}
      ></div>
      
      <div className="container px-4 md:px-8 lg:px-12 mx-auto relative z-10">
      
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-foreground uppercase mb-4 text-white">Education & Experience</h2>
          <div className="h-1.5 w-32 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-6xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
          
          <div className="space-y-24">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline Icon */}
                <div
                  className={`absolute left-1/2 top-0 -translate-x-1/2 w-14 h-14 rounded-full bg-background border-2 z-20 hidden md:flex items-center justify-center timeline-glow
                    ${exp.color === 'cyan' ? 'border-cyan-500' : 'border-purple-500'}`}
                >
                  <exp.icon className={`w-6 h-6 ${exp.color === 'cyan' ? 'text-cyan-500' : 'text-purple-500'}`} />
                </div>

                {/* Alternating Cards */}
                <div className={`flex flex-col md:flex-row items-center justify-between w-full
                  ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <motion.div 
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="md:w-[45%] w-full"
                  >
                    <div className="glass p-8 rounded-3xl border-white/5 hover:border-white/10 transition-all text-left group">
                      <span className={`text-sm font-black mb-4 block
                        ${exp.color === 'cyan' ? 'text-cyan-500' : 'text-purple-500'}`}>
                        {exp.period}
                      </span>
                      <h3 className="text-2xl font-black text-white mb-2 group-hover:text-primary transition-colors uppercase">
                        {exp.role}
                      </h3>
                      <p className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-6">
                        {exp.company}
                      </p>
                      <p className="text-gray-500 text-base leading-relaxed font-medium">
                        {exp.description}
                      </p>
                    </div>
                  </motion.div>
                  <div className="md:w-[45%] hidden md:block" />
                </div>
              </div>
            ))}

            {/* Pulsing end dot as shown in screenshot */}
            <div className="relative flex justify-center mt-12">
               <div className="w-4 h-4 rounded-full bg-white border-4 border-background timeline-glow z-20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
