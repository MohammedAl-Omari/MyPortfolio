import { useState } from "react";
import type { FormEvent } from "react";
import Reveal from "../Components/Reveal";
import { Send, MapPin } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Send in the background, so the visitor stays on the site
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-10">
      <Reveal>
        <h1 className="text-4xl font-bold mb-4 text-center">Get in Touch</h1>
        <p className="mb-10 text-center font-medium">
          I am currently looking for new opportunities and my inbox is always open.
        </p>
      </Reveal>

      {/* Info Grid - Styled like Project Cards */}
      <div className="max-w-xs mx-auto mb-12">

        <Reveal>
          <div className="group flex flex-col items-center p-6 rounded-2xl bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 backdrop-blur-md hover:border-blue-500/50 transition-all duration-300 h-full shadow-sm hover:shadow-xl hover:shadow-blue-500/10">
            <MapPin className="text-blue-500 mb-3 group-hover:scale-110 transition-transform" size={24} />
            <span className="text-sm font-bold">Location</span>
            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 mt-1">Sandnes, Norway</span>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <form action="https://formspree.io/f/meeelkva" method="POST" onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              name="name"
              placeholder="Your Name"
              required
              className="p-4 rounded-xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
            />
            <input 
              type="email" 
              name="email"
              placeholder="Your Email"
              required
              className="p-4 rounded-xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
            />
          </div>
          <textarea 
            name="message"
            placeholder="How can I help you?"
            required
            rows={5}
            className="w-full p-4 rounded-xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
          />
          <button 
            type="submit"
            disabled={status === "sending"}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-xl hover:shadow-blue-500/20 active:scale-95 shadow-lg"
          >
            {status === "sending" ? "Sending..." : "Send Message"} <Send size={18} />
          </button>
          <p role="status" className="text-center font-semibold">
            {status === "sent" && "Thank you! Your message has been sent."}
            {status === "error" && "Sorry, the message could not be sent. Please try again or contact me on LinkedIn."}
          </p>
        </form>
      </Reveal>
    </div>
  );
}