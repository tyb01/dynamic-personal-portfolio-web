// No changes made as the Hero component is not present in the file.

"use client";
import TerminalCommandBar from "@/components/TerminalCommandBar";
import ChatPanel from "@/components/ChatPanel";

import React from "react";
import { useActiveSection } from "@/lib/useActiveSection";
import Navbar from "@/components/Navbar";
import TerminalIntro from "@/components/TerminalIntro";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import SkillsShowcase from "@/components/SkillsShowcase";
import ExperienceShowcase from "@/components/ExperienceShowcase";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Terminal3DBackground from "@/components/Terminal3DBackground";

export default function Home() {
  // const activeSection = useActiveSection();
  return (
    <div className="relative min-h-screen bg-black text-green-100 font-mono">
      <Terminal3DBackground />
      <Navbar />
      <main className="relative z-10">
        <TerminalIntro />
        <ProjectsShowcase />
        <SkillsShowcase />
        <ExperienceShowcase />
        <AboutSection />
        <ContactSection />
      </main>
      <ChatPanel />
      <TerminalCommandBar />
    </div>
  );
}
