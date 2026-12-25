
import { useState } from "react"

type ExperienceItem = {
  id: string
  role: string
  company: string
  location: string
  date: string
  summary: string
  responsibilities: string[]
}

const experiences: ExperienceItem[] = [
  {
    id: "rocky-mountain-prep",
    role: "5th Grade Math Teacher",
    company: "Rocky Mountain Prep Fletcher",
    location: "Aurora, CO",
    date: "August 2026 to present",
    summary:
      "Teach fifth-grade math and use exit tickets to decide what to reteach and which students need extra practice.",
    responsibilities: [
      "Plan daily math lessons with worked examples, guided practice, and independent work.",
      "Review assessment results to identify common mistakes and plan small-group instruction.",
      "Explain mathematical reasoning with visual models and guide students in explaining their own solutions.",
    ],
  },
  {
    id: "EXP-001",
    role: "Middle School Mathematics Teacher",
    company: "Omar D. Blair Charter School",
    location: "Denver, CO",
    date: "March 2023 — June 2026",
    summary:
      "Used data analysis, problem-solving, and communication to support student performance and manage academic progress.",
    responsibilities: [
      "Analyzed performance and assessment data for more than 70 students to identify trends, evaluate progress, and make data-informed decisions.",
      "Maintained and organized student progress records across multiple systems, emphasizing accuracy and consistent data tracking.",
      "Translated complex mathematical concepts into clear, accessible explanations for students with different learning needs.",
      "Collaborated with colleagues and interdisciplinary teams to support educational goals and resolve classroom challenges.",
    ],
  },
  {
    id: "EXP-002",
    role: "Leadership Intern",
    company: "Dangers of the Mind",
    location: "Washington, DC",
    date: "June 2022 — October 2022",
    summary:
      "Supported leadership development initiatives, educational programming, and community outreach activities.",
    responsibilities: [
      "Assisted with the coordination and delivery of leadership workshops and educational programs.",
      "Supported community outreach efforts and helped organize activities for program participants.",
      "Worked with team members to coordinate program tasks, communications, and day-to-day activities.",
    ],
  },
]

function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section
      id="experience"
      className="mx-auto max-w-5xl px-6 py-24"
    >
      {/* Section Heading */}
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          05 / Professional Experience
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Experience & professional growth
        </h2>

        <p className="mt-5 leading-7 text-[var(--text-secondary)]">
          Experience built through education, collaboration, analytical
          thinking, and working with people to solve real-world problems.
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative space-y-6">
        {experiences.map((experience) => {
          const isExpanded = expandedId === experience.id

          return (
            <article
              key={experience.id}
              className="group relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] p-7 shadow-sm transition duration-300 hover:border-[var(--accent-primary)]/50 hover:shadow-lg sm:p-9"
            >
              {/* Decorative Background */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--accent-primary)]/5 blur-3xl transition group-hover:bg-[var(--accent-primary)]/10" />

              <div className="relative z-10">
                {/* Card Header */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 font-medium text-[var(--accent-primary)]">
                      {experience.company}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-sm text-[var(--text-secondary)]">
                      {experience.location}
                    </p>

                    <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                      {experience.date}
                    </p>
                  </div>
                </div>

                {/* Summary */}
                <p className="mt-6 max-w-3xl text-sm leading-7 text-[var(--text-secondary)]">
                  {experience.summary}
                </p>

                {/* Expand / Collapse Button */}
                <div className="mt-7 border-t border-[var(--border-color)] pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : experience.id)
                    }
                    aria-expanded={isExpanded}
                    aria-controls={`details-${experience.id}`}
                    className="flex w-full items-center justify-between text-sm font-semibold text-[var(--accent-primary)] transition hover:opacity-75"
                  >
                    <span>
                      {isExpanded
                        ? "Hide Responsibilities"
                        : "View Responsibilities"}
                    </span>

                    <span
                      className={`text-lg transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >
                      ↓
                    </span>
                  </button>

                  {/* Expandable Details */}
                  {isExpanded && (
                    <div
                      id={`details-${experience.id}`}
                      className="mt-6 space-y-4"
                    >
                      {experience.responsibilities.map(
                        (responsibility, responsibilityIndex) => (
                          <div
                            key={responsibilityIndex}
                            className="flex gap-4 text-sm leading-7 text-[var(--text-secondary)]"
                          >
                            <span className="font-mono font-semibold text-[var(--accent-primary)]">
                              0{responsibilityIndex + 1}
                            </span>

                            <p>{responsibility}</p>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Experience
