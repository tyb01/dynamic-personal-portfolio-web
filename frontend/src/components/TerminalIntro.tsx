





import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchAbout } from "@/lib/aboutApi";
import { useRef } from "react";
import Image from "next/image";



export default function TerminalIntro() {
  const [intro, setIntro] = useState<string>("");
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [name, setName] = useState<string>("");
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<'typing' | 'pause' | 'out' | 'reset'>('typing');
  const [resetKey, setResetKey] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    fetchAbout().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setIntro(data[0].intro || "Welcome to My Portfolio");
        setProfilePic(data[0].profile_pic || null);
        setName(data[0].name || "");
      }
    });
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Custom typewriter effect
  useEffect(() => {
    if (!intro) return;
    if (phase === 'typing') {
      if (displayed.length < intro.length) {
        timerRef.current = setTimeout(() => {
          setDisplayed(intro.slice(0, displayed.length + 1));
        }, 90); // typing speed
      } else {
        timerRef.current = setTimeout(() => setPhase('pause'), 1800); // pause after typing
      }
    } else if (phase === 'pause') {
      timerRef.current = setTimeout(() => setPhase('out'), 800); // short pause before out
    } else if (phase === 'out') {
      timerRef.current = setTimeout(() => {
        setPhase('reset');
      }, 500); // duration of slide/fade out
    } else if (phase === 'reset') {
      setDisplayed("");
      setResetKey((k) => k + 1); // force re-mount for animation
      setPhase('typing');
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [intro, displayed, phase]);

  // (No longer needed: handleTypeDone and related state were removed)

  return (
    <section id="home" className="flex flex-col items-center justify-center min-h-[60vh] pt-32 pb-8 select-none">
      {profilePic && (
        <motion.div
          initial={{ scale: 0.7, rotate: -10, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, duration: 0.8 }}
          className="relative mb-6"
        >
          <span className="absolute -inset-2 rounded-full bg-gradient-to-tr from-green-400/30 to-green-700/10 blur-lg animate-pulse" />
          <Image
            src={profilePic}
            alt={name || "Profile"}
            width={128}
            height={128}
            className="w-32 h-32 object-cover rounded-full border-4 border-green-400 shadow-xl z-10 relative"
            priority
          />
        </motion.div>
      )}
      <motion.h1
        key={resetKey}
        className="text-3xl md:text-4xl font-bold text-green-400 mb-4 text-center px-4 md:px-12 lg:px-32"
        initial={{ opacity: 0, y: 30 }}
        animate={phase === 'out' ? { opacity: 0, y: -40 } : { opacity: 1, y: 0 }}
        transition={{ duration: phase === 'out' ? 0.5 : 0.7 }}
      >
        <span>{displayed}<span className="animate-pulse">_</span></span>
      </motion.h1>
      <motion.a
        href="#projects"
        className="mt-4 px-6 py-2 bg-green-500 text-black font-bold rounded shadow hover:bg-green-400 transition"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        View Projects ↓
      </motion.a>
    </section>
  );
}
