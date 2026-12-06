export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-white pt-20"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#dddddd] bg-[#f7f7f7] text-[#222222] text-sm mb-8 font-medium">
          <span className="w-2 h-2 rounded-full bg-[#ff385c] animate-pulse" />
          Available for work
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-[#222222] mb-6 leading-tight">
          Hi, I&apos;m{" "}
          <span className="text-[#ff385c]">
            Alex Rivera
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-[#3f3f3f] mb-4 font-medium">
          Full Stack Developer
        </p>

        <p className="text-base md:text-lg text-[#6a6a6a] mb-12 max-w-2xl mx-auto leading-relaxed">
          I build fast, scalable web applications with clean code and great user
          experiences. Passionate about React, Node.js, and everything in
          between.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-[#ff385c] hover:bg-[#e00b41] text-white font-medium transition-all duration-200 shadow-sm hover:shadow-md"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-[#222222] text-[#222222] hover:bg-[#f7f7f7] font-medium transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
