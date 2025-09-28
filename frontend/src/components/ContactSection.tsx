
import React, { useState } from "react";
import { motion } from "framer-motion";
import { sendContactForm } from "@/lib/contactApi";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await sendContactForm(form);
      setSent(true);
    } catch (err: any) {
      setError(err.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      id="contact"
      className="py-16 md:py-20 bg-black/95 px-4 sm:px-6 md:px-0"
      initial={{ opacity: 0, x: 120 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 80, damping: 18, duration: 0.7 }}
    >
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-6 md:mb-8">
          <span className="text-green-400 text-lg sm:text-xl md:text-2xl font-bold">$ contact</span>
          <span className="terminal-cursor">&nbsp;</span>
        </div>
        <div className="bg-black border border-green-700 rounded-lg p-4 sm:p-8 font-mono text-green-200 shadow">
          {sent ? (
            <div className="text-green-400 text-base sm:text-lg">Thank you! Your message has been sent.</div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-green-400 text-sm sm:text-base">Name:</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="bg-black border-b border-green-700 text-green-200 outline-none focus:border-green-400 transition px-2 py-2 text-sm sm:text-base"
                  required
                  autoComplete="off"
                  disabled={loading}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-green-400 text-sm sm:text-base">Email:</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="bg-black border-b border-green-700 text-green-200 outline-none focus:border-green-400 transition px-2 py-2 text-sm sm:text-base"
                  required
                  autoComplete="off"
                  disabled={loading}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-green-400 text-sm sm:text-base">Message:</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="bg-black border-b border-green-700 text-green-200 outline-none focus:border-green-400 transition px-2 py-2 min-h-[80px] text-sm sm:text-base"
                  required
                  disabled={loading}
                />
              </label>
              {error && <div className="text-red-400 text-sm text-center mt-2">{error}</div>}
              <button
                type="submit"
                className="mt-2 px-4 py-2 sm:px-6 sm:py-2 bg-green-500 text-black font-bold rounded shadow hover:bg-green-400 transition self-end text-sm sm:text-base"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send'}
              </button>
            </form>
          )}
        </div>
        <div className="text-green-300 text-center mt-6 text-sm sm:text-base">
          Or email: <a href="mailto:tyb3122@gmail.com" className="underline hover:text-green-200">tyb3122@gmail.com</a>
        </div>
      </div>
    </motion.section>
  );
}
