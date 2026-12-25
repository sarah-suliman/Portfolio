
import type { Theme } from "../hooks/useTheme"
import ThemeToggle from "./ThemeToggle"

type NavbarProps = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

function Navbar({ theme, setTheme }: NavbarProps) {
  const links = [
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
  ]

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--border-color)] bg-[var(--background-color)]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        {/* Logo */}
        <a
          href="#home"
          className="shrink-0 text-lg font-bold tracking-tight text-[var(--text-primary)]"
        >
          Sarah Suliman<span className="text-[var(--accent-primary)]">.</span>
        </a>

        {/* Navigation Links */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent-primary)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Theme Selector and Contact */}
        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle theme={theme} setTheme={setTheme} />

          <a
            href="#contact"
            className="rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-85"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
