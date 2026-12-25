
import { useState } from "react"

type SkillGroup = {
  id: string
  title: string
  description: string
  skills: string[]
}

const skillGroups: SkillGroup[] = [
  {
    id: "SKL-01",
    title: "Programming & Web Languages",
    description:
      "Programming, query, and web technologies used to develop applications and work with data.",
    skills: [
      "JavaScript",
      "Python",
      "C++",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "SKL-02",
    title: "Front-End Development",
    description:
      "Building responsive, accessible, and user-centered interfaces for web applications.",
    skills: [
      "React",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "UI/UX",
      "Reusable Components",
      "Figma",
    ],
  },
  {
    id: "SKL-03",
    title: "Back-End & Data",
    description:
      "Developing application functionality, managing application data, and connecting services through APIs.",
    skills: [
      "Python Flask",
      "SQL",
      "REST APIs",
      "Data Handling",
      "Database Design",
      "Full-Stack Integration",
    ],
  },
  {
    id: "SKL-04",
    title: "Development Tools",
    description:
      "Tools and environments used to build, manage, troubleshoot, and collaborate on software projects.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Linux",
      "Figma",
    ],
  },
  {
    id: "SKL-05",
    title: "Software Engineering",
    description:
      "Core computer science and software engineering concepts used to design and develop reliable applications.",
    skills: [
      "Object-Oriented Programming",
      "Data Structures",
      "Algorithms",
      "Software Design",
      "Software Development Lifecycle",
      "Problem Decomposition",
    ],
  },
  {
    id: "SKL-06",
    title: "Development Practices",
    description:
      "Practical development workflows and collaborative practices used throughout the software development process.",
    skills: [
      "Agile Development",
      "Sprint Planning",
      "Git Collaboration",
      "Code Reviews",
      "Debugging",
      "Software Testing",
      "Technical Documentation",
    ],
  },
]

function Skills() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null)

  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl px-6 py-24"
    >
      {/* Section Heading */}
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          06 / Technical Toolkit
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Skills & technologies
        </h2>

        <p className="mt-5 leading-7 text-[var(--text-secondary)]">
          A broad foundation in programming, software development,
          application design, and engineering principles.
          Select a category to explore the skills within it.
        </p>
      </div>

      {/* Skill Categories */}
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group) => {
          const isActive = activeGroup === group.id

          return (
            <button
              key={group.id}
              type="button"
              onClick={() =>
                setActiveGroup(isActive ? null : group.id)
              }
              aria-expanded={isActive}
              aria-controls={`skills-${group.id}`}
              className={`group relative overflow-hidden rounded-3xl border p-7 text-left transition duration-300 sm:p-8 ${
                isActive
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/5 shadow-lg"
                  : "border-[var(--border-color)] bg-[var(--surface-color)] hover:-translate-y-1 hover:border-[var(--accent-primary)]/50 hover:shadow-lg"
              }`}
            >
              {/* Decorative Background */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[var(--accent-primary)]/5 blur-3xl transition group-hover:bg-[var(--accent-primary)]/10" />

              <div className="relative z-10">
                {/* Category Header */}
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs tracking-widest text-[var(--accent-primary)]">
                      {group.id}
                    </p>

                    <h3 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-color)] text-lg text-[var(--accent-primary)] transition duration-300 ${
                      isActive
                        ? "rotate-45 border-[var(--accent-primary)]"
                        : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </div>

                {/* Description */}
                <p className="mt-5 text-sm leading-7 text-[var(--text-secondary)]">
                  {group.description}
                </p>

                {/* Skill Count */}
                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-color)] pt-5">
                  <span className="text-xs text-[var(--text-secondary)]">
                    {group.skills.length} skills
                  </span>

                  <span className="text-xs font-semibold text-[var(--accent-primary)]">
                    {isActive ? "Close category" : "Explore skills"}
                  </span>
                </div>

                {/* Expanded Skills */}
                {isActive && (
                  <div
                    id={`skills-${group.id}`}
                    className="mt-6 flex flex-wrap gap-2"
                  >
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[var(--border-color)] bg-[var(--background-color)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Closing Note */}
      <div className="mt-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] px-6 py-5">
        <p className="text-sm leading-7 text-[var(--text-secondary)]">
          Interested in learning new technologies, exploring different
          areas of software engineering, and applying technical skills
          to real-world problems.
        </p>
      </div>
    </section>
  )
}

export default Skills
