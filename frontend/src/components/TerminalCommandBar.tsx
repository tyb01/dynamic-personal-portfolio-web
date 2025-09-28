import React, { useRef, useState } from "react";

const COMMANDS = [
  { cmd: "help", desc: "Show available commands" },
  { cmd: "projects", desc: "Go to Projects section" },
  { cmd: "skills", desc: "Go to Skills section" },
  { cmd: "experience", desc: "Go to Experience section" },
  { cmd: "about", desc: "Go to About section" },
  { cmd: "contact", desc: "Go to Contact section" },
  { cmd: "clear", desc: "Clear the terminal" },
];

export default function TerminalCommandBar() {
  const [history, setHistory] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCommand = (cmd: string) => {
    if (cmd === "help") {
      setShowHelp(true);
      setHistory((h) => [...h, "$ help"]);
    } else if (["projects", "skills", "experience", "about", "contact"].includes(cmd)) {
      setShowHelp(false);
      setHistory((h) => [...h, `$ ${cmd}`]);
      const section = document.getElementById(cmd);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else if (cmd === "clear") {
      setHistory([]);
      setShowHelp(false);
    } else {
      setShowHelp(false);
      setHistory((h) => [...h, `$ ${cmd}`, `Command not found: ${cmd}`]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input.trim());
    setInput("");
  };

  return (
    <div className="fixed bottom-0 left-0 w-full z-40 bg-black/95 border-t border-green-700 font-mono">
      <div className="max-w-4xl mx-auto px-4 py-2">
        <div className="overflow-y-auto max-h-32 text-green-300 text-sm mb-1 custom-scrollbar">
          {history.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
          {showHelp && (
            <div className="mt-2">
              <div className="text-green-400">Available commands:</div>
              {COMMANDS.map((c) => (
                <div key={c.cmd} className="ml-2">{c.cmd} <span className="text-green-200">- {c.desc}</span></div>
              ))}
            </div>
          )}
        </div>
        <form onSubmit={handleSubmit} className="flex items-center">
          <span className="mr-2 text-green-400">$</span>
          <input
            ref={inputRef}
            className="bg-black text-green-200 outline-none flex-1 border-b border-green-700 focus:border-green-400 transition-all px-2 py-1"
            value={input}
            onChange={e => setInput(e.target.value)}
            autoComplete="off"
            placeholder="Type a command (help, projects, skills, ...)"
          />
          <span className="terminal-cursor">&nbsp;</span>
        </form>
      </div>
    </div>
  );
}
