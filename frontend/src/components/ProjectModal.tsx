import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export default function ProjectModal({ project, onClose }: { project: any; onClose: () => void }) {
  if (!project) return null;
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-black border border-green-700 rounded-xl p-8 max-w-2xl w-full shadow-2xl relative text-green-200 font-mono"
          initial={{ scale: 0.95, y: 40 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 40 }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-green-400 hover:text-green-200 text-2xl font-bold"
            aria-label="Close"
          >
            ×
          </button>
          <h2 className="text-2xl font-bold text-green-300 mb-2">{project.title}</h2>
          {project.image && (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover rounded border border-green-700 mb-4"
            />
          )}
          <div className="mb-2">{project.description}</div>
          {project.tech_stack && (
            <div className="mb-2 text-green-400 text-sm">Stack: {project.tech_stack}</div>
          )}
          {project.details && (
            <div className="mb-2 text-green-100 text-sm">{project.details}</div>
          )}
          <div className="flex gap-4 mt-4">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-400 hover:text-green-200 font-mono text-sm"
              >
                Live Demo <FaExternalLinkAlt />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-400 hover:text-green-200 font-mono text-sm"
              >
                GitHub <FaGithub />
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
