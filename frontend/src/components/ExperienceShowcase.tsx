import React, { useEffect, useState } from "react";
import { fetchExperience } from "@/lib/portfolioApi";
import { motion } from "framer-motion";

export default function ExperienceShowcase() {
  const [experience, setExperience] = useState<any[]>([]);

  useEffect(() => {
    fetchExperience().then(setExperience);
  }, []);

  return (
    <motion.section
      id="experience"
      className="py-16 md:py-20 bg-black/95 px-4 sm:px-6 md:px-0"
      initial={{ opacity: 0, x: 120 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 80, damping: 18, duration: 0.7 }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-6 md:mb-8">
          <span className="text-green-400 text-lg sm:text-xl md:text-2xl font-bold">$ ls experience</span>
          <span className="terminal-cursor">&nbsp;</span>
        </div>
        <div className="flex flex-col gap-4 sm:gap-6">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.id || idx}
              className="bg-black border-l-4 border-green-500 rounded p-4 sm:p-6 font-mono text-green-200 shadow hover:scale-[1.01] transition-all"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08, type: "spring" }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-4 mb-2">
                <span className="text-green-300 font-bold text-base sm:text-lg">{exp.role}</span>
                <span className="text-green-200 text-sm sm:text-base">@ {exp.company}</span>
              </div>
              <div className="text-green-100 text-sm sm:text-base mb-1">{exp.description}</div>
              <div className="text-green-400 text-xs">
                {exp.start_date} - {exp.end_date || "Present"}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
