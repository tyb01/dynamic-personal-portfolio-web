
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { fetchAbout } from "@/lib/aboutApi";
import { motion, AnimatePresence } from "framer-motion";

export default function AboutSection() {
  const [about, setAbout] = useState<any | null>(null);

  useEffect(() => {
    fetchAbout().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setAbout(data[0]);
      }
    });
  }, []);

  if (!about) return null;

  return (
    <motion.section
      id="about"
      className="py-16 md:py-24 bg-black/90 min-h-[60vh] px-4 sm:px-6 md:px-0"
      initial={{ opacity: 0, x: 120 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 80, damping: 18, duration: 0.7 }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-6 md:mb-8">
          <span className="text-green-400 text-lg sm:text-xl md:text-2xl font-bold">$ About me </span>
          <span className="terminal-cursor">&nbsp;</span>
        </div>
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start">
          {about.profile_pic ? (
            <Image
              src={about.profile_pic}
              alt={about.name || "Profile"}
              width={128}
              height={128}
              className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-full border-2 border-green-700 shadow-md mb-4 md:mb-0"
            />
          ) : null}
          <div className="flex-1 w-full">
            <div className="text-green-200 font-mono text-base sm:text-lg mb-4 whitespace-pre-line text-center">
              {about.about_me || about.about || "No about me info provided."}
            </div>
            {about.summary && (
              <div className="text-green-400 font-mono text-xs sm:text-sm mb-2 text-center">{about.summary}</div>
            )}
            {about.education && (
              <div className="text-green-400 font-mono text-xs sm:text-sm mb-2 text-center">{about.education}</div>
            )}
            {(about.contact_email || about.linkedin || about.github) && (
              <div className="flex flex-col items-center justify-center mt-4">
                <div className="bg-black/80 border border-green-700 rounded-lg px-6 py-4 flex flex-col items-center gap-3 shadow-lg w-full max-w-xs">
                  <span className="text-green-400 font-bold text-base mb-1">Contact & Socials</span>
                  {about.contact_email && (
                    <div className="flex items-center gap-2 text-green-300 text-sm">
                      <FaEnvelope className="text-lg" />
                      <a href={`mailto:${about.contact_email}`} className="underline hover:text-green-200">{about.contact_email}</a>
                    </div>
                  )}
                  {about.linkedin && (
                    <div className="flex items-center gap-2 text-green-300 text-sm">
                      <FaLinkedin className="text-lg" />
                      <a href={about.linkedin} target="_blank" rel="noopener noreferrer" className="underline hover:text-green-200">LinkedIn</a>
                    </div>
                  )}
                  {about.github && (
                    <div className="flex items-center gap-2 text-green-300 text-sm">
                      <FaGithub className="text-lg" />
                      <a href={about.github} target="_blank" rel="noopener noreferrer" className="underline hover:text-green-200">GitHub</a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
