
const workflowSteps = [
  {
    number: "01",
    title: "Problem & Requirements",
    description:
      "Understand the problem, identify user needs, and define the requirements and goals of a software project.",
    details:
      "Requirements / User Needs / Project Scope",
  },
  {
    number: "02",
    title: "Planning & Architecture",
    description:
      "Break projects into manageable tasks and plan how components, data, and application features will work together.",
    details:
      "System Design / Data Structures / Application Architecture",
  },
  {
    number: "03",
    title: "Interface Development",
    description:
      "Build responsive, accessible interfaces using reusable components and modern front-end technologies.",
    details:
      "React / JavaScript / HTML / CSS / UI Design",
  },
  {
    number: "04",
    title: "Application Development",
    description:
      "Develop application functionality, connect front-end components to back-end services, and work with structured data.",
    details:
      "Python / Flask / SQL / REST APIs",
  },
  {
    number: "05",
    title: "Testing & Debugging",
    description:
      "Identify issues, validate functionality, troubleshoot errors, and improve application reliability and performance.",
    details:
      "Debugging / Testing / Validation / Code Reviews",
  },
  {
    number: "06",
    title: "Integration & Delivery",
    description:
      "Bring software components together, collaborate through version control, document progress, and prepare working solutions for delivery.",
    details:
      "Git / GitHub / Agile / Documentation / Deployment",
  },
]

function EngineeringWorkflow() {
  return (
    <section
      id="workflow"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          03 / Development Process
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          From problem to working software
        </h2>

        <p className="mt-5 leading-7 text-[var(--text-secondary)]">
          A structured approach to software development, from
          understanding requirements and designing applications
          to building features, testing functionality, and
          delivering complete solutions.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] p-6 sm:p-8">
        <div className="relative z-10 grid gap-5 lg:grid-cols-3">
          {workflowSteps.map((step, index) => (
            <div
              key={step.number}
              className="group relative rounded-2xl border border-[var(--border-color)] bg-[var(--background-color)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-primary)]/60 hover:shadow-lg"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)]">
                  STEP {step.number}
                </span>

                <span className="h-2 w-2 rounded-full bg-[var(--accent-secondary)] opacity-60 transition group-hover:opacity-100" />
              </div>

              <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                {step.title}
              </h3>

              <p className="mt-3 min-h-14 text-sm leading-6 text-[var(--text-secondary)]">
                {step.description}
              </p>

              <div className="mt-6 border-t border-[var(--border-color)] pt-4">
                <p className="font-mono text-[10px] uppercase leading-5 tracking-[0.12em] text-[var(--accent-primary)]">
                  {step.details}
                </p>
              </div>

              {index < workflowSteps.length - 1 && (
                <div className="absolute -right-[15px] top-1/2 z-20 hidden -translate-y-1/2 bg-[var(--surface-color)] px-1 font-mono text-lg text-[var(--accent-primary)] lg:block">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-6 rounded-2xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/5 p-5 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            Working Software
          </p>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Thoughtfully developed, tested, documented, and ready for continued improvement
          </p>
        </div>
      </div>
    </section>
  )
}

export default EngineeringWorkflow
