
function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold tracking-tight text-[var(--text-primary)]">
            Sarah Suliman
            <span className="text-[var(--accent-primary)]">.</span>
          </p>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Computer Science · Software Development
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <p className="text-xs text-[var(--text-secondary)]">
            Built with React, TypeScript, and Vite
          </p>

          <p className="text-xs text-[var(--text-secondary)]">
            © {new Date().getFullYear()} Sarah Suliman. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
