"use client";

import { motion } from "framer-motion";
import { User, Code2, Rocket, Brain, Database, Smartphone, Globe } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: User,
      title: "IT Graduate",
      desc: "Bachelor of Engineering",
    },
    {
      icon: Code2,
      title: "Full Stack",
      desc: "React & Java",
    },
    {
      icon: Brain,
      title: "Problem Solver",
      desc: "DSA Enthusiast",
    },
    {
      icon: Rocket,
      title: "Fast Learner",
      desc: "Adaptable to new tech",
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-background bg-about-blobs overflow-hidden border-t border-white/5">
      <div className="container px-4 md:px-8 lg:px-12 mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black tracking-tight text-foreground mb-4"
          >
            About Me
          </motion.h2>
          <motion.div 
             initial={{ scaleX: 0 }}
             whileInView={{ scaleX: 1 }}
             viewport={{ once: true }}
             className="h-1 w-24 bg-primary mx-auto rounded-full"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <div className="glass p-10 rounded-3xl border-white/10 text-gray-300">
              <p className="text-xl leading-relaxed mb-8">
                I am an Information Technology graduate with strong knowledge in Java, SQL, HTML, CSS, and JavaScript. I am passionate about building scalable software, solving complex problems, and continuously learning new technologies.
              </p>
              <p className="text-lg text-gray-500 leading-relaxed italic">
                Whether it's optimizing algorithms, designing user-friendly interfaces, or architecting robust backend systems, I thrive on turning complex requirements into elegant solutions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass p-8 rounded-3xl border-white/5 flex flex-col items-center text-center group hover:border-white/20 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/10 transition-all">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400 font-medium uppercase tracking-widest">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
