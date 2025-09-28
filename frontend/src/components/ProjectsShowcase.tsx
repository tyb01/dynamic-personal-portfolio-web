

import React, { useEffect, useState } from "react";
import { fetchProjects } from "@/lib/portfolioApi";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import ProjectModal from "@/components/ProjectModal";


export default function ProjectsShowcase() {
  const [projects, setProjects] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    fetchProjects().then((data) => {
      setProjects(data);
    });
  }, []);

  return (
    <motion.section
      id="projects"
      className="py-16 md:py-24 bg-black/95 min-h-[80vh] px-4 sm:px-6 md:px-0"
      initial={{ opacity: 0, x: 120 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 80, damping: 18, duration: 0.7 }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-8">
          <span className="text-green-400 text-xl md:text-2xl font-bold">$ ls projects</span>
          <span className="terminal-cursor">&nbsp;</span>
        </div>
        <div className="flex flex-col gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id || idx}
              className="group bg-black border border-green-700 rounded-lg p-6 font-mono text-green-200 shadow hover:scale-[1.01] transition-all cursor-pointer relative overflow-hidden"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, type: "spring" }}
              onClick={() => setSelected(project)}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-green-300 text-lg font-bold">{project.title}</span>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:text-green-200 text-base ml-2"
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                  <div className="text-green-100 mb-2">{project.description}</div>
                  {project.tech_stack && (
                    <div className="text-green-400 text-xs mb-2">Stack: {project.tech_stack}</div>
                  )}
                </div>
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-32 h-24 object-cover rounded border border-green-700 shadow-md"
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </motion.section>
  );
}
