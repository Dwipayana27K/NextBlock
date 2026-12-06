const projects = [
  {
    title: "DevFlow",
    description:
      "A project management SaaS platform for developer teams. Features real-time collaboration, kanban boards, sprint planning, and GitHub integration.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Socket.io"],
    category: "Full Stack",
    featured: true,
    links: { github: "#", live: "#" },
  },
  {
    title: "ShopNest",
    description:
      "A modern e-commerce platform with Stripe payments, inventory management, real-time order tracking, and an admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    category: "Full Stack",
    featured: true,
    links: { github: "#", live: "#" },
  },
  {
    title: "WeatherNow",
    description:
      "A weather dashboard with beautiful visualizations, 7-day forecasts, location-based data, and weather alerts powered by OpenWeatherMap API.",
    tech: ["React", "TypeScript", "Chart.js", "OpenWeatherMap API"],
    category: "Frontend",
    featured: false,
    links: { github: "#", live: "#" },
  },
  {
    title: "AuthKit",
    description:
      "An open-source authentication library for Node.js with JWT, OAuth2, role-based access control, and multi-factor authentication.",
    tech: ["Node.js", "TypeScript", "JWT", "OAuth2"],
    category: "Open Source",
    featured: false,
    links: { github: "#", live: null },
  },
  {
    title: "Blogify",
    description:
      "A markdown-powered blog platform with MDX support, full-text search, SEO optimization, dark mode, and RSS feed.",
    tech: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
    category: "Frontend",
    featured: false,
    links: { github: "#", live: "#" },
  },
  {
    title: "DataSync API",
    description:
      "A high-performance REST API for syncing data across multiple platforms with rate limiting, caching, and comprehensive documentation.",
    tech: ["Node.js", "Express", "Redis", "PostgreSQL", "Swagger"],
    category: "Backend",
    featured: false,
    links: { github: "#", live: "#" },
  },
];

const categories = ["All", "Full Stack", "Frontend", "Backend", "Open Source"];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#ff385c] text-sm font-semibold tracking-wide uppercase mb-3">
            My Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-4">
            Featured Projects
          </h2>
          <p className="text-[#6a6a6a] max-w-xl mx-auto">
            A selection of projects I&apos;ve built — from SaaS platforms to
            open source tools.
          </p>
        </div>

        {/* Category filter pills (static display) */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm border transition-all duration-200 ${
                cat === "All"
                  ? "border-[#ff385c] bg-[#ff385c] text-white"
                  : "border-[#dddddd] text-[#6a6a6a] hover:border-[#222222] hover:text-[#222222]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative p-6 rounded-xl border border-[#dddddd] bg-white hover:border-[#ff385c] transition-all duration-300 hover:shadow-md flex flex-col"
            >
              {project.featured && (
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full bg-[#ff385c] text-white text-xs font-medium">
                    Featured
                  </span>
                </div>
              )}

              <div className="mb-3">
                <span className="text-xs text-[#6a6a6a] font-semibold tracking-wide uppercase">
                  {project.category}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#222222] mb-3">
                {project.title}
              </h3>

              <p className="text-sm text-[#3f3f3f] leading-relaxed mb-5 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-[#f7f7f7] border border-[#ebebeb] text-[#6a6a6a] text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={project.links.github}
                  className="flex items-center gap-1.5 text-sm text-[#6a6a6a] hover:text-[#222222] transition-colors font-medium"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  Code
                </a>
                {project.links.live && (
                  <a
                    href={project.links.live}
                    className="flex items-center gap-1.5 text-sm text-[#ff385c] hover:text-[#e00b41] transition-colors font-medium"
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
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#222222] text-[#222222] hover:bg-[#f7f7f7] text-sm font-medium transition-all duration-200"
          >
            View All Projects on GitHub
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
