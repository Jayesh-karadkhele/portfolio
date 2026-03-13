"use client";

import { motion } from "framer-motion";
import { Github, Star, GitCommit, GitPullRequest } from "lucide-react";
import { useState, useEffect } from "react";

export default function GithubActivity() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = [
    { 
      label: "Total Stars Earned", 
      value: "24", 
      icon: Star, 
      color: "text-yellow-500", 
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/20"
    },
    { 
      label: "Total Commits (2024)", 
      value: "542", 
      icon: GitCommit, 
      color: "text-blue-500", 
      bg: "bg-blue-500/10",
      border: "border-blue-500/20"
    },
    { 
      label: "PRs Merged", 
      value: "31", 
      icon: GitPullRequest, 
      color: "text-purple-500", 
      bg: "bg-purple-500/10",
      border: "border-purple-500/20"
    }
  ];

  return (
    <section id="github" className="py-24 relative bg-[#0a0a0a] border-t border-white/5 overflow-hidden text-white">
      {/* Visual Background */}
      <div 
        className="absolute inset-0 opacity-[0.1] mix-blend-screen scale-110 rotate-12 bg-cover bg-center grayscale"
        style={{ backgroundImage: 'url("/images/tech-bg.png")' }}
      ></div>
      
      {/* Scanning Line Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.02)_50%,transparent_100%)] bg-[length:100%_4px] animate-scan pointer-events-none"></div>

      <div className="container px-4 md:px-8 lg:px-12 mx-auto relative z-10">
      
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-foreground uppercase mb-4 text-white">GitHub Activity</h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mb-10" />
          <p className="max-w-2xl mx-auto text-lg text-gray-400 font-medium tracking-wide">
            Consistent contributions and passion for open source and personal projects.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-8">
          {/* Activity Dot Map simulation */}
          <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5">
             <h3 className="text-xl font-bold text-white mb-10 flex items-center gap-3">
               <GitCommit className="w-6 h-6 text-gray-400" />
               500+ contributions in the last year
             </h3>
             <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
              {mounted && Array.from({ length: 48 }).map((_, colIndex) => (
                <div key={colIndex} className="flex flex-col gap-2 flex-shrink-0">
                  {Array.from({ length: 7 }).map((_, rowIndex) => {
                    const intensity = Math.random();
                    let colorClass = "bg-white/5";
                    if (intensity > 0.8) colorClass = "bg-white";
                    else if (intensity > 0.5) colorClass = "bg-white/60";
                    else if (intensity > 0.2) colorClass = "bg-white/20";
                    
                    return (
                      <div
                        key={rowIndex}
                        className={`w-3 h-3 rounded-full ${colorClass} transition-opacity duration-500`}
                        style={{ opacity: mounted ? 1 : 0 }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-[2rem] border-white/5 flex items-center justify-between group hover:border-white/10 transition-all"
              >
                <div>
                  <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-2">{stat.label}</p>
                  <p className="text-4xl font-black text-white">{stat.value}</p>
                </div>
                <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.border} border flex items-center justify-center ${stat.color} shadow-lg shadow-black/20`}>
                  <stat.icon className="w-7 h-7" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
