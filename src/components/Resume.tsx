
import { useState } from "react"

type DocumentItem = {
  id: string
  title: string
  description: string
  fileName: string
  viewLabel: string
  downloadLabel: string
}

const documents: DocumentItem[] = [
  {
    id: "DOC-001",
    title: "Resume",
    description:
      "A complete overview of my education, technical skills, software development projects, and professional experience.",
    fileName: "Sarah-Suliman-Resume.pdf",
    viewLabel: "View Resume",
    downloadLabel: "Download Resume",
  },
  {
    id: "DOC-002",
    title: "Cover Letter",
    description:
      "An introduction to my background, technical interests, and approach to software engineering opportunities.",
    fileName: "Sarah-Suliman-Cover-Letter.pdf",
    viewLabel: "View Cover Letter",
    downloadLabel: "Download Cover Letter",
  },
]

function Resume() {
  const [activeDocument, setActiveDocument] =
    useState<DocumentItem | null>(null)

  const handleView = (document: DocumentItem) => {
    setActiveDocument((current) =>
      current?.id === document.id ? null : document,
    )
  }

  return (
    <section
      id="resume"
      className="mx-auto max-w-5xl px-6 py-24"
    >
      {/* Section Heading */}
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          07 / Documents
        </p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Resume & professional documents
        </h2>

        <p className="mt-5 leading-7 text-[var(--text-secondary)]">
          Explore my professional background and learn more about
          my experience, education, and interest in software development.
        </p>
      </div>

      {/* Document Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {documents.map((document) => (
          <article
            key={document.id}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-primary)]/50 hover:shadow-xl sm:p-8"
          >
            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--accent-primary)]/5 blur-3xl transition group-hover:bg-[var(--accent-primary)]/15" />

            <div className="relative z-10 flex flex-1 flex-col">
              {/* Document ID */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-[var(--accent-primary)]">
                  {document.id}
                </span>

                <span className="rounded-full border border-[var(--border-color)] px-3 py-1 text-xs text-[var(--text-secondary)]">
                  PDF
                </span>
              </div>

              {/* Document Information */}
              <div className="mt-8">
                <h3 className="text-2xl font-semibold text-[var(--text-primary)]">
                  {document.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                  {document.description}
                </p>
              </div>

              {/* Document Actions */}
              <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-6">
                <button
                  type="button"
                  onClick={() => handleView(document)}
                  aria-expanded={activeDocument?.id === document.id}
                  className="rounded-full bg-[var(--accent-primary)] px-5 py-3 text-center text-sm font-semibold text-white transition hover:opacity-85"
                >
                  {activeDocument?.id === document.id
                    ? "Close Preview"
                    : document.viewLabel}
                </button>

                <a
                  href={`/${document.fileName}`}
                  download={document.fileName}
                  className="rounded-full border border-[var(--border-color)] px-5 py-3 text-center text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  {document.downloadLabel}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Embedded PDF Preview */}
      {activeDocument && (
        <div className="mt-10 overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-color)] p-5 sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                Document Preview
              </p>

              <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
                {activeDocument.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setActiveDocument(null)}
              className="rounded-full border border-[var(--border-color)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              Close Preview
            </button>
          </div>

          <iframe
            key={activeDocument.id}
            src={`/${activeDocument.fileName}#toolbar=1&navpanes=0&scrollbar=1`}
            title={`${activeDocument.title} PDF Preview`}
            className="h-[750px] w-full bg-white sm:h-[900px]"
          />
        </div>
      )}
    </section>
  )
}

export default Resume
