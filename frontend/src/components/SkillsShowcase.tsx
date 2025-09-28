
import React, { useEffect, useState } from "react";
import { fetchSkills } from "@/lib/portfolioApi";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";


export default function SkillsShowcase() {
  const [skills, setSkills] = useState<any[]>([]);

  useEffect(() => {
    fetchSkills().then((data) => {
      setSkills(data);
    });
  }, []);

  return (
    <motion.section
      id="skills"
      className="py-16 md:py-24 bg-black/90 min-h-[60vh] px-4 sm:px-6 md:px-0"
      initial={{ opacity: 0, x: 120 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 80, damping: 18, duration: 0.7 }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-6 md:mb-8">
          <span className="text-green-400 text-lg sm:text-xl md:text-2xl font-bold">$ ls skills</span>
          <span className="terminal-cursor">&nbsp;</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.id || idx}
              className="bg-black border border-green-700 rounded-lg p-3 sm:p-4 font-mono text-green-200 shadow cursor-pointer flex flex-col items-center justify-center text-center group transition-all"
              whileHover={{ scale: 1.12 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.07, type: "spring" }}
              style={{ position: 'relative', zIndex: 1 }}
            >
              <div className="relative flex flex-col items-center">
                <div className="text-2xl sm:text-3xl mb-2 group-hover:text-green-300 transition-colors duration-200">{skill.icon}</div>
                <FaStar className="absolute -top-2 -right-2 text-green-400 opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-300" />
              </div>
              <div className="text-green-300 text-sm sm:text-base font-bold group-hover:text-green-200 transition-colors duration-200">{skill.name}</div>
              <div className="absolute inset-0 rounded-lg pointer-events-none opacity-0 group-hover:opacity-80 group-hover:shadow-[0_0_24px_4px_rgba(34,197,94,0.4)] group-hover:border-green-400 border-2 border-transparent transition-all duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
