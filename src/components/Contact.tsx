
import { useState } from "react"

type FormStatus = "idle" | "sending" | "success" | "error"

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mrpqpyov"

function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle")

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    setStatus("sending")

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })

      if (!response.ok) {
        throw new Error("Message could not be sent.")
      }

      form.reset()
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl px-6 py-24"
    >
      <div className="mb-7">
        <p className="tech-label">08 / Establish Connection</p>

        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-300 sm:text-4xl">
          Let's connect
        </h2>

        <p className="mt-5 max-w-2xl leading-7 text-[var(--text-secondary)]">
          Have a project in mind, an opportunity to discuss, or just
          want to connect? Feel free to reach out. I'd be happy to
          hear from you.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <form
          onSubmit={handleSubmit}
          className="engineering-panel p-8 sm:p-10"
        >
          <div className="engineering-panel-header">
            <div>
              <p className="tech-label">Communication Channel</p>

              <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
                Send a Message
              </h3>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-[var(--text-primary)]">
                Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className="mt-3 w-full rounded-xl border border-[var(--border-color)] bg-[var(--background-color)] px-4 py-3 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/15"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium text-[var(--text-primary)]">
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="mt-3 w-full rounded-xl border border-[var(--border-color)] bg-[var(--background-color)] px-4 py-3 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/15"
              />
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="subject" className="text-sm font-medium text-[var(--text-primary)]">
              Subject
            </label>

            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="What would you like to discuss?"
              className="mt-3 w-full rounded-xl border border-[var(--border-color)] bg-[var(--background-color)] px-4 py-3 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/15"
            />
          </div>

          <div className="mt-6">
            <label htmlFor="message" className="text-sm font-medium text-[var(--text-primary)]">
              Message
            </label>

            <textarea
              id="message"
              name="message"
              required
              rows={7}
              placeholder="Write your message here..."
              className="mt-3 w-full resize-y rounded-xl border border-[var(--border-color)] bg-[var(--background-color)] px-4 py-3 text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/15"
            />
          </div>

          <input
            type="hidden"
            name="_subject"
            value="New portfolio contact message - Sarah Suliman"
          />

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-full border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-transparent hover:text-[var(--accent-primary)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p role="status" className="text-sm font-medium text-[var(--signal-color)]">
                Message sent successfully!
              </p>
            )}

            {status === "error" && (
              <p role="alert" className="text-sm font-medium text-[var(--warning-color)]">
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </div>
        </form>

        <aside className="engineering-panel p-8">
          <div className="engineering-panel-header">
            <div>
              <p className="tech-label">Direct Channels</p>

              <h3
                className="mt-2 text-xl font-semibold transition-colors duration-300"
                style={{ color: "var(--text-primary)" }}
              >
                Contact Information
              </h3>
            </div>
          </div>

          <div className="space-y-7">
            <div>
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                Email
              </p>

              <a
                href="mailto:sarah.suliman.dev@gmail.com"
                className="mt-2 block break-all text-sm font-semibold transition-colors duration-300 hover:opacity-75"
                style={{ color: "var(--accent-primary)" }}
              >
                sarah.suliman.dev@gmail.com
              </a>
            </div>

            <div className="border-t border-[var(--border-color)]" />

            <div>
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                Phone
              </p>

              <a
                href="tel:+17207513599"
                className="mt-2 block text-sm font-medium transition-colors duration-300 hover:opacity-75"
                style={{ color: "var(--accent-primary)" }}
              >
                (720) 751-3599
              </a>
            </div>

            <div className="border-t border-[var(--border-color)]" />

            <div>
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                Location
              </p>

              <p
                className="mt-2 text-sm font-medium transition-colors duration-300"
                style={{ color: "var(--accent-primary)" }}
              >
                Denver, Colorado
              </p>
            </div>

            <div className="border-t border-[var(--border-color)]" />

            <a
              href="https://www.linkedin.com/in/sarahmsuliman/"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-full border px-5 py-3 text-center text-sm font-semibold transition-colors duration-300 hover:text-white"
              style={{
                borderColor: "var(--accent-primary)",
                color: "var(--accent-primary)",
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.backgroundColor =
                  "var(--accent-primary)"
                event.currentTarget.style.color = "#ffffff"
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.backgroundColor = "transparent"
                event.currentTarget.style.color = "var(--accent-primary)"
              }}
            >
              Connect on LinkedIn
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Contact
