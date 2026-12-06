"use client";

import { useState } from "react";

const contactInfo = [
  {
    label: "Email",
    value: "alex@example.com",
    href: "mailto:alex@example.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/alexrivera",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/alexrivera",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate send
    setTimeout(() => setStatus("sent"), 1500);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#ff385c] text-sm font-semibold tracking-wide uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-[#6a6a6a] max-w-xl mx-auto">
            Have a project in mind or want to discuss an opportunity? I&apos;d
            love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-[#222222] mb-2">
                Let&apos;s build something great
              </h3>
              <p className="text-[#3f3f3f] leading-relaxed">
                I&apos;m currently open to full-time roles, freelance projects,
                and consulting work. Response time is usually within 24 hours.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 p-4 rounded-lg bg-white border border-[#dddddd] hover:border-[#ff385c] transition-all duration-200 group shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#ff385c]/10 border border-[#ff385c]/20 flex items-center justify-center text-[#ff385c] group-hover:bg-[#ff385c]/20 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-[#6a6a6a] mb-0.5 font-medium">{item.label}</p>
                    <p className="text-sm text-[#222222] group-hover:text-[#ff385c] transition-colors font-medium">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="p-5 rounded-lg bg-[#ff385c]/5 border border-[#ff385c]/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff385c] animate-pulse" />
                <span className="text-sm font-semibold text-[#ff385c]">
                  Available for new projects
                </span>
              </div>
              <p className="text-xs text-[#6a6a6a]">
                Currently accepting freelance and full-time opportunities
                starting January 2025.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="p-8 rounded-xl bg-white border border-[#dddddd] shadow-sm">
            {status === "sent" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#ff385c]/10 border border-[#ff385c]/20 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#ff385c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#222222] mb-2">Message Sent!</h3>
                <p className="text-[#6a6a6a] text-sm">
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#6a6a6a] mb-2 uppercase tracking-wide font-semibold">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#dddddd] text-[#222222] placeholder-[#929292] text-sm focus:outline-none focus:border-[#ff385c] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#6a6a6a] mb-2 uppercase tracking-wide font-semibold">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#dddddd] text-[#222222] placeholder-[#929292] text-sm focus:outline-none focus:border-[#ff385c] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#6a6a6a] mb-2 uppercase tracking-wide font-semibold">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    placeholder="Project inquiry"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#dddddd] text-[#222222] placeholder-[#929292] text-sm focus:outline-none focus:border-[#ff385c] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6a6a6a] mb-2 uppercase tracking-wide font-semibold">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#dddddd] text-[#222222] placeholder-[#929292] text-sm focus:outline-none focus:border-[#ff385c] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-3 rounded-lg bg-[#ff385c] hover:bg-[#e00b41] disabled:opacity-60 text-white font-medium text-sm transition-all duration-200 shadow-sm"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
