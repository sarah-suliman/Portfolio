
function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-[85vh] max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr]"
    >
      {/* Introduction */}
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Software Engineer · Computer Science
        </p>

        <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-6xl">
          Hi, I'm Sarah
          <span className="block text-[var(--accent-primary)]">
            I build software that makes an impact.
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-lg font-medium leading-8 text-[var(--text-primary)]">
          I'm a Computer Science graduate from the University of Colorado
          Boulder who enjoys building software, solving problems, and
          creating practical experiences through technology.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-[var(--accent-primary)] px-7 py-3 font-medium text-white transition hover:opacity-85"
          >
            Explore Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-[var(--border-color)] px-7 py-3 font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-12 flex flex-wrap gap-8">
          <div>
            <p className="text-sm text-[var(--text-secondary)]">Education</p>
            <p className="mt-1 font-semibold text-[var(--text-primary)]">
              University of Colorado Boulder
            </p>
          </div>

          <div>
            <p className="text-sm text-[var(--text-secondary)]">Focus</p>
            <p className="mt-1 font-semibold text-[var(--text-primary)]">
              Software Development
            </p>
          </div>

          <div>
            <p className="text-sm text-[var(--text-secondary)]">Status</p>
            <p className="mt-1 font-semibold text-[var(--accent-primary)]">
              Open to Opportunities
            </p>
          </div>
        </div>
      </div>

      {/* Profile Photo */}
      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/20 blur-2xl" />

        <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface-color)] p-3 shadow-xl">
          <img
            src="/images/sarah-profile.jpg"
            alt="Sarah Suliman"
            className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-center"
          />

          <div className="px-4 py-5">
            <p className="text-lg font-semibold text-[var(--text-primary)]">
              Sarah Suliman
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Computer Science · CU Boulder
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
