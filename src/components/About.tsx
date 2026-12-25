
function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          01 / About Me
        </p>

        <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Curious by nature. Driven by problem-solving. Focused on building useful software.
        </h2>
      </div>

      <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] p-8 shadow-sm sm:p-10">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
              Professional Profile
            </p>

            <p className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
              Sarah Suliman
            </p>
          </div>

          <span className="rounded-full bg-[var(--accent-primary)]/10 px-4 py-2 text-sm font-medium text-[var(--accent-primary)]">
            Computer Science
          </span>
        </div>

        <p className="max-w-4xl text-base leading-8 text-[var(--text-primary)]">
          I'm a Computer Science graduate from the University of
          Colorado Boulder with experience developing web applications,
          working with data, and solving problems through software.
          I enjoy understanding how systems work and finding practical
          ways to turn ideas into working solutions.
        </p>

        <p className="mt-5 max-w-4xl text-base leading-8 text-[var(--text-secondary)]">
          My experience includes building full-stack applications with
          React, JavaScript, Python, and Flask, designing reusable
          components, working with REST APIs, and applying data
          structures and algorithms to real-world problems.
        </p>

        <p className="mt-5 max-w-4xl text-base leading-8 text-[var(--text-secondary)]">
          Beyond software development, my background in education has
          strengthened my communication, organization, and ability to
          explain complex ideas. I bring that same approach to
          collaborating with teams, learning new technologies, and
          developing reliable solutions.
        </p>

        <div className="my-8 h-px bg-[var(--border-color)]" />

        <div className="grid gap-7 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
              Education
            </p>
            <p className="mt-2 font-semibold text-[var(--text-primary)]">
              Computer Science
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              University of Colorado Boulder
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
              Development
            </p>
            <p className="mt-2 font-semibold text-[var(--text-primary)]">
              Full-Stack Software
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Frontend, Backend & Data
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
              Approach
            </p>
            <p className="mt-2 font-semibold text-[var(--text-primary)]">
              Build & Improve
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Collaboration, Testing & Problem-Solving
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
