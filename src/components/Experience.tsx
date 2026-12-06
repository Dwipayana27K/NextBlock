const experiences = [
  {
    role: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    location: "Jakarta, Indonesia",
    period: "2022 — Present",
    type: "Full-time",
    description:
      "Lead development of a B2B SaaS platform serving 500+ enterprise clients. Architect microservices infrastructure, mentor junior developers, and drive technical decisions.",
    highlights: [
      "Reduced API response time by 60% through caching and query optimization",
      "Led migration from monolith to microservices architecture",
      "Built CI/CD pipeline that cut deployment time from 2 hours to 15 minutes",
    ],
    tech: ["Next.js", "Node.js", "PostgreSQL", "Docker", "AWS"],
  },
  {
    role: "Full Stack Developer",
    company: "Startup Studio",
    location: "Remote",
    period: "2020 — 2022",
    type: "Full-time",
    description:
      "Built and shipped multiple MVPs for early-stage startups. Worked closely with founders and designers to translate ideas into production-ready products.",
    highlights: [
      "Delivered 8 MVPs from scratch within budget and timeline",
      "Improved app performance scores from 45 to 92 on Lighthouse",
      "Integrated payment systems (Stripe, Midtrans) for 3 e-commerce projects",
    ],
    tech: ["React", "Express", "MongoDB", "Stripe", "Vercel"],
  },
  {
    role: "Frontend Developer",
    company: "Creative Digital Agency",
    location: "Bandung, Indonesia",
    period: "2019 — 2020",
    type: "Full-time",
    description:
      "Developed responsive web interfaces for agency clients across various industries including retail, education, and hospitality.",
    highlights: [
      "Built 15+ client websites with consistent cross-browser compatibility",
      "Introduced component library that sped up development by 40%",
      "Collaborated with design team to implement pixel-perfect UIs",
    ],
    tech: ["React", "JavaScript", "Sass", "WordPress"],
  },
];

const education = [
  {
    degree: "Bachelor of Computer Science",
    institution: "Universitas Indonesia",
    period: "2015 — 2019",
    description: "Graduated cum laude. Thesis on distributed systems.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-[#f7f7f7]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#ff385c] text-sm font-semibold tracking-wide uppercase mb-3">
            My Journey
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222]">
            Work Experience
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Timeline */}
          <div className="lg:col-span-2 relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-2 bottom-2 w-px bg-[#dddddd]" />

            <div className="space-y-10">
              {experiences.map((exp, i) => (
                <div key={i} className="relative pl-12">
                  {/* Dot */}
                  <div className="absolute left-0 top-1 w-8 h-8 rounded-full border-2 border-[#ff385c] bg-white flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff385c]" />
                  </div>

                  <div className="p-6 rounded-xl bg-white border border-[#dddddd] hover:border-[#ff385c] transition-colors duration-300 shadow-sm hover:shadow-md">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-[#222222]">
                          {exp.role}
                        </h3>
                        <p className="text-[#ff385c] text-sm font-semibold">
                          {exp.company}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="block text-xs text-[#6a6a6a] font-medium">
                          {exp.period}
                        </span>
                        <span className="block text-xs text-[#929292] mt-0.5">
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[#3f3f3f] mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <ul className="space-y-2 mb-4">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-[#3f3f3f]">
                          <span className="text-[#ff385c] mt-0.5 shrink-0">▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full bg-[#f7f7f7] border border-[#ebebeb] text-[#6a6a6a] text-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education sidebar */}
          <div>
            <h3 className="text-lg font-bold text-[#222222] mb-6">Education</h3>
            {education.map((edu, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-white border border-[#dddddd] hover:border-[#ff385c] transition-colors duration-300 shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-[#ff385c]/10 border border-[#ff385c]/20 flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5 text-[#ff385c]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                    />
                  </svg>
                </div>
                <h4 className="font-semibold text-[#222222] mb-1">{edu.degree}</h4>
                <p className="text-[#ff385c] text-sm font-medium mb-1">{edu.institution}</p>
                <p className="text-[#6a6a6a] text-xs mb-3">{edu.period}</p>
                <p className="text-[#6a6a6a] text-sm">{edu.description}</p>
              </div>
            ))}

            {/* Certifications placeholder */}
            <div className="mt-6 p-6 rounded-xl bg-white border border-[#dddddd] shadow-sm">
              <h4 className="font-semibold text-[#222222] mb-4">Certifications</h4>
              <div className="space-y-3">
                {[
                  "AWS Certified Developer",
                  "Google Cloud Professional",
                  "Meta React Developer",
                ].map((cert) => (
                  <div key={cert} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#ff385c] shrink-0" />
                    <span className="text-sm text-[#3f3f3f]">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
