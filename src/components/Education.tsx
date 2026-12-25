
function Education() {
  return (
    <section
      id="education"
      className="mx-auto max-w-5xl px-6 py-24"
    >
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          02 / Education
        </p>

        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Education & academic background
        </h2>
      </div>

      <article className="relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] p-8 shadow-sm sm:p-10">
        {/* Large faded university watermark */}
        <img
          src="/images/colorado-boulder.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute right-[-45px] top-1/2 h-72 w-auto -translate-y-1/2 select-none opacity-[0.045] grayscale contrast-150 sm:h-96"
        />

        <div className="relative z-10">
          {/* University heading and logo */}
          <div className="mb-9 flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
                Institution
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">
                University of Colorado Boulder
              </h3>

              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Boulder, Colorado
              </p>
            </div>

            <div className="group [perspective:1000px]">
              <img
                src="/images/colorado-boulder.png"
                alt="University of Colorado Boulder logo"
                draggable={false}
                className="h-24 w-auto select-none opacity-90 transition-opacity duration-300 group-hover:opacity-100 sm:h-28 [transform-style:preserve-3d] group-hover:[transform:rotateY(720deg)] [transition:transform_1.4s_ease-in-out,opacity_300ms_ease-in-out]"
              />
            </div>
          </div>

          {/* Computer Science degree */}
          <div className="grid gap-7 sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
                Degree
              </p>

              <p className="mt-3 text-lg font-medium text-[var(--text-primary)]">
                Bachelor of Science
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
                Discipline
              </p>

              <p className="mt-3 text-lg font-medium text-[var(--text-primary)]">
                Computer Science
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
                Graduation
              </p>

              <p className="mt-3 text-sm font-medium text-[var(--accent-primary)]">
                August 2026
              </p>
            </div>
          </div>

          <div className="my-8 h-px bg-[var(--border-color)]" />

          {/* Additional academic details */}
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
                GPA
              </p>

              <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                3.27
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
                Certification
              </p>

              <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                Data Science
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
                Additional Degree
              </p>

              <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                B.A. Ethnic Studies · 2022
              </p>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}

export default Education
