const stats = [
  { label: "Years Experience", value: "5+" },
  { label: "Projects Completed", value: "40+" },
  { label: "Happy Clients", value: "30+" },
  { label: "Open Source Contributions", value: "15+" },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Avatar / visual */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              {/* Avatar placeholder */}
              <div className="relative w-full h-full rounded-2xl bg-[#f7f7f7] border border-[#dddddd] flex items-center justify-center overflow-hidden shadow-sm">
                <svg
                  className="w-32 h-32 text-[#dddddd]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-[#ff385c] text-sm font-semibold tracking-wide uppercase mb-3">
              About Me
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-6 leading-tight">
              Building digital experiences that matter
            </h2>
            <div className="space-y-4 text-[#3f3f3f] leading-relaxed">
              <p>
                I&apos;m a Full Stack Developer based in Jakarta, Indonesia,
                with over 5 years of experience crafting web applications from
                concept to deployment.
              </p>
              <p>
                My focus is on writing clean, maintainable code and delivering
                products that are both performant and accessible. I love working
                at the intersection of design and engineering.
              </p>
              <p>
                When I&apos;m not coding, I contribute to open source, write
                tech articles, and explore new frameworks and tools.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#ff385c] hover:bg-[#e00b41] text-white text-sm font-medium transition-colors shadow-sm"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-white border border-[#dddddd] hover:border-[#ff385c] transition-colors duration-300 shadow-sm hover:shadow-md"
            >
              <div className="text-3xl font-bold text-[#222222] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-[#6a6a6a]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
