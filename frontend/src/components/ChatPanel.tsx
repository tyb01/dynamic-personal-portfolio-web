
import React, { useState } from "react";
import { FaRobot } from "react-icons/fa";
import { sendChatMessage } from "@/lib/chatApi";

export default function ChatPanel() {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm your terminal assistant. Type your question or say 'help'." },
  ]);
  const [input, setInput] = useState("");

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((msgs) => [...msgs, { from: "user", text: userMsg }]);
    setInput("");
    try {
      const reply = await sendChatMessage(userMsg);
      setMessages((msgs) => [...msgs, { from: "bot", text: reply }]);
    } catch (err: any) {
      setMessages((msgs) => [...msgs, { from: "bot", text: err.message || "[Error getting response]" }]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open ? (
        <div className="w-80 bg-black border border-green-700 rounded-xl shadow-2xl font-mono text-green-200 flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 border-b border-green-700 bg-black/90">
            <span className="flex items-center gap-2 text-green-400 font-bold"><FaRobot /> Terminal Chat</span>
            <button onClick={() => setOpen(false)} className="text-green-400 hover:text-green-200 text-xl font-bold">×</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar" style={{ maxHeight: 320 }}>
            {messages.map((msg, i) => (
              <div key={i} className={msg.from === "bot" ? "text-green-400 mb-2" : "text-green-200 mb-2 text-right"}>
                {msg.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex border-t border-green-700 bg-black/80">
            <input
              className="flex-1 bg-black text-green-200 px-3 py-2 outline-none font-mono"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type a message..."
              autoComplete="off"
            />
            <button type="submit" className="px-4 text-green-400 hover:text-green-200 font-bold">&gt;</button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="bg-black border border-green-700 rounded-full p-4 shadow-lg hover:bg-green-900/20 transition flex items-center justify-center"
          aria-label="Open chat"
        >
          <FaRobot className="text-green-400 text-2xl" />
        </button>
      )}
    </div>
  );
}
