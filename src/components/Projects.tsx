
import { useEffect, useState } from "react"

type Project = {
  id: string
  name: string
  subtitle: string
  category: string
  period?: string
  repositoryUrl?: string
  description: string
  contributions: string[]
  technologies: string[]
}

const projects: Project[] = [
  {
    id: "DEV-002",
    name: "Personal Portfolio",
    subtitle: "Responsive Web Application",
    category: "Front-End Development",
    period: "May 2026 to present",
    description:
      "I built this site with React and TypeScript to share my projects and experience. I’m currently adding AI-powered search so visitors can ask questions about my work.",
    contributions: [
      "Built reusable React components for the project cards and other sections.",
      "Sketched the layouts in Figma before building the site.",
      "Added light and dark themes and designed layouts for different screen sizes.",
      "Used Git to track changes as I tested and refined the site.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "CSS",
      "Figma",
      "Git",
      "Responsive Design",
    ],
  },
  {
    id: "DEV-001",
    name: "Talent Trail",
    subtitle: "Career Exploration Platform",
    category: "Full-Stack Development",
    period: "January – May 2026",
    description:
      "Talent Trail helps users explore career paths based on how they answer a questionnaire.",
    contributions: [
      "Built the app with a five-person team using Agile sprints.",
      "Built 15+ reusable React components for career selection, questionnaires, and results.",
      "Worked on SQL queries and back-end features.",
      "Reviewed code, tested features, and documented changes with the team.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Python",
      "Flask",
      "REST APIs",
      "SQL",
      "Git",
      "Agile",
    ],
  },
  {
    id: "DEV-003",
    name: "Beauty Search",
    subtitle: "Trie-Based Product Search Engine",
    category: "Algorithms & Data Structures",
    period: "January – May 2025",
    description:
      "Beauty Search uses a trie to find products from the first few letters of their names. Users can also filter by category and get search suggestions.",
    contributions: [
      "Used a trie to group product names that share a prefix.",
      "Added category filters and search suggestions.",
      "Tested and debugged the search results.",
    ],
    technologies: [
      "Python",
      "Trie",
      "Data Structures",
      "Algorithms",
      "Search",
      "Problem Solving",
    ],
  },
  {
    id: "image-filter-processor",
    name: "Image Filter Processor",
    subtitle: "Command-Line Image Processing Tool",
    category: "Image Processing",
    period: "First committed May 2026",
    repositoryUrl: "https://github.com/sarah-suliman/Image_Filter_Processor",
    description:
      "I built a C++ command-line tool that reads BMP images, applies filters or rotates the image, and saves the result.",
    contributions: [
      "Read bitmap data from input files and wrote the processed images to disk.",
      "Implemented rotation and filters by working directly with the image pixels.",
    ],
    technologies: ["C++", "BMP", "File I/O", "Image Processing"],
  },
]

function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    if (!selectedProject) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null)
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedProject])

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      {/* Section Heading */}
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          04 / Selected Work
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Projects & applications
        </h2>

        <p className="mt-5 leading-7 text-[var(--text-secondary)]">
          Explore the apps I’ve built and what I contributed to each one.
        </p>
      </div>

      {/* Project Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-primary)]/50 hover:shadow-xl"
          >
            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--accent-primary)]/5 blur-3xl transition group-hover:bg-[var(--accent-primary)]/15" />

            <div className="relative z-10 flex flex-1 flex-col">
              {/* Project Information */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  {project.category}
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-[var(--text-primary)]">
                  {project.name}
                </h3>

                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {project.subtitle}
                </p>
              </div>

              <p className="mt-5 flex-1 text-sm leading-7 text-[var(--text-secondary)]">
                {project.description}
              </p>

              {/* Technology Preview */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-[var(--border-color)] bg-[var(--background-color)] px-3 py-1.5 text-xs text-[var(--text-secondary)]"
                  >
                    {technology}
                  </span>
                ))}

                {project.technologies.length > 4 && (
                  <span className="rounded-full border border-[var(--border-color)] px-3 py-1.5 text-xs text-[var(--text-secondary)]">
                    +{project.technologies.length - 4} more
                  </span>
                )}
              </div>

              {/* Footer */}
              <div className="mt-7 flex items-center justify-between border-t border-[var(--border-color)] pt-5">
                {project.period && (
                  <span className="text-xs text-[var(--text-secondary)]">
                    {project.period}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="ml-auto inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] transition hover:gap-3 hover:opacity-75"
                >
                  Explore Project
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null)
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border-color)] bg-[var(--background-color)] p-7 shadow-2xl sm:p-10 animate-in zoom-in-95 duration-200"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] text-xl text-[var(--text-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              ×
            </button>

            {/* Modal Heading */}
            <div className="pr-12">
              <p className="font-mono text-xs tracking-widest text-[var(--accent-primary)]">
                PROJECT DETAILS
              </p>

              <h3
                id="project-modal-title"
                className="mt-4 text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl"
              >
                {selectedProject.name}
              </h3>

              <p className="mt-2 text-base text-[var(--text-secondary)]">
                {selectedProject.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="rounded-full bg-[var(--accent-primary)]/10 px-3 py-1.5 text-xs font-medium text-[var(--accent-primary)]">
                  {selectedProject.category}
                </span>

                {selectedProject.period && (
                  <span className="rounded-full border border-[var(--border-color)] px-3 py-1.5 text-xs text-[var(--text-secondary)]">
                    {selectedProject.period}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="mt-9">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Project Overview
              </h4>

              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                {selectedProject.description}
              </p>
            </div>

            {/* Contributions */}
            <div className="mt-9">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Contributions & Development
              </h4>

              <ul className="mt-5 space-y-4">
                {selectedProject.contributions.map((contribution, index) => (
                  <li
                    key={index}
                    className="flex gap-4 text-sm leading-7 text-[var(--text-secondary)]"
                  >
                    <span className="mt-0.5 font-semibold text-[var(--accent-primary)]">
                      0{index + 1}
                    </span>

                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div className="mt-9 border-t border-[var(--border-color)] pt-7">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Technologies & Tools
              </h4>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-[var(--border-color)] bg-[var(--surface-color)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-10 flex flex-wrap items-center justify-end gap-4 border-t border-[var(--border-color)] pt-6">
              {selectedProject.repositoryUrl && (
                <a
                  href={selectedProject.repositoryUrl}
                  className="text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  View on GitHub
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-85"
              >
                Close Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
