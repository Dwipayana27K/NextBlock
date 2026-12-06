const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 75 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express", level: 88 },
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 80 },
      { name: "REST / GraphQL", level: 85 },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: "🛠️",
    skills: [
      { name: "Docker", level: 78 },
      { name: "Git & GitHub", level: 92 },
      { name: "Vercel / Netlify", level: 88 },
      { name: "CI/CD (GitHub Actions)", level: 75 },
      { name: "Linux", level: 72 },
    ],
  },
];

const techBadges = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Git",
  "Figma",
  "GraphQL",
  "Prisma",
  "Redis",
  "AWS",
  "Supabase",
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-[#f7f7f7]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#ff385c] text-sm font-semibold tracking-wide uppercase mb-3">
            What I Work With
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222]">
            Skills & Technologies
          </h2>
        </div>

        {/* Skill categories with bars */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="p-6 rounded-xl bg-white border border-[#dddddd] hover:border-[#ff385c] transition-colors duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="text-lg font-semibold text-[#222222]">{cat.title}</h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-[#222222] font-medium">{skill.name}</span>
                      <span className="text-[#6a6a6a]">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#ebebeb]">
                      <div
                        className="h-full rounded-full bg-[#ff385c]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech badge cloud */}
        <div className="text-center">
          <p className="text-[#6a6a6a] text-sm mb-6">And more...</p>
          <div className="flex flex-wrap justify-center gap-3">
            {techBadges.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full border border-[#dddddd] bg-white text-[#222222] text-sm hover:border-[#ff385c] hover:text-[#ff385c] transition-all duration-200 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
