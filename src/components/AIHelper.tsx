
import { useState } from "react"
import type { FormEvent } from "react"

type AIHelperProps = {
  theme: "light" | "dark"
}

type ChatMessage = { role: "user" | "assistant"; content: string }

function AIHelper({ theme }: AIHelperProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [question, setQuestion] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const isDark = theme === "dark"

  async function sendQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const content = question.trim()
    if (!content || pending) return

    const conversation: ChatMessage[] = [...messages, { role: "user", content }]
    setPending(true)
    setError("")

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation.slice(-11), theme }),
        signal: AbortSignal.timeout(30_000),
      })
      const data = await response.json()
      if (!response.ok || typeof data.reply !== "string" || !data.reply.trim()) {
        throw new Error(typeof data.error === "string" ? data.error : "Cloudy couldn't answer. Try again.")
      }
      setMessages([...conversation, { role: "assistant", content: data.reply }])
      setQuestion("")
    } catch (error) {
      setError(error instanceof Error && error.name === "Error"
        ? error.message
        : "Cloudy couldn't connect. Try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <style>{`
        @keyframes cloudy-float {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          25% { transform: translate(-3px, -6px) rotate(1deg); }
          50% { transform: translate(2px, -9px) rotate(-1deg); }
          75% { transform: translate(3px, -4px) rotate(2deg); }
        }

        @keyframes cloudy-blink {
          0%, 46%, 50%, 100% { transform: scaleY(1); }
          48% { transform: scaleY(.12); }
        }

        @keyframes napkin-wave {
          0%, 35%, 100% { transform: rotate(0deg); }
          42% { transform: rotate(-18deg); }
          49% { transform: rotate(15deg); }
          56% { transform: rotate(-15deg); }
          63% { transform: rotate(10deg); }
          70% { transform: rotate(0deg); }
        }

        @keyframes napkin-toss {
          0%, 68%, 100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
          78% {
            transform: translate(5px, -15px) rotate(35deg);
            opacity: 1;
          }
          88% {
            transform: translate(15px, -30px) rotate(90deg);
            opacity: .8;
          }
          94% {
            transform: translate(18px, -34px) rotate(120deg);
            opacity: 0;
          }
        }

        @keyframes guitar-strum {
          0%, 35%, 100% { transform: rotate(0deg); }
          42% { transform: rotate(-12deg); }
          48% { transform: rotate(12deg); }
          54% { transform: rotate(-12deg); }
          60% { transform: rotate(8deg); }
          66% { transform: rotate(0deg); }
        }

        @keyframes guitar-fret {
          0%, 100% { transform: translate(0, 0); }
          45% { transform: translate(2px, -2px); }
          55% { transform: translate(-1px, 1px); }
        }

        @keyframes electric-spark {
          0%, 35%, 100% { opacity: 0; transform: scale(.4); }
          45%, 70% { opacity: 1; transform: scale(1); }
          80% { opacity: 0; transform: scale(.4); }
        }

        .cloudy-float {
          animation: cloudy-float 4s ease-in-out infinite;
          transform-origin: center;
        }

        .cloudy-blink {
          transform-box: fill-box;
          transform-origin: center;
          animation: cloudy-blink 5s ease-in-out infinite;
        }

        .napkin-arm {
          transform-origin: 83px 78px;
          animation: napkin-wave 8s ease-in-out infinite;
        }

        .napkin-paper {
          transform-origin: 98px 48px;
          animation: napkin-toss 8s ease-in-out infinite;
        }

        .guitar-strumming-arm {
          transform-origin: 79px 94px;
          animation: guitar-strum 8s ease-in-out infinite;
        }

        .guitar-fretting-hand {
          transform-origin: 56px 94px;
          animation: guitar-fret 8s ease-in-out infinite;
        }

        .cloudy-spark {
          transform-origin: center;
          animation: electric-spark 8s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .cloudy-float,
          .cloudy-blink,
          .napkin-arm,
          .napkin-paper,
          .guitar-strumming-arm,
          .guitar-fretting-hand,
          .cloudy-spark {
            animation: none !important;
          }
        }
      `}</style>

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {isOpen && (
          <div
            className="w-72 overflow-hidden rounded-3xl border shadow-2xl sm:w-80"
            style={{
              backgroundColor: "var(--surface-color)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          >
            <div
              className="p-5"
              style={{
                background: isDark
                  ? "linear-gradient(135deg, #172554, #312e81)"
                  : "linear-gradient(135deg, #fce7f3, #ede9fe)",
                color: isDark ? "#ffffff" : "#831843",
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">
                    {isDark ? "Hey, I'm Cloudy!" : "H-hi, I'm Cloudy!"}
                  </p>
                  <p className="mt-1 text-xs opacity-80">
                    {isDark
                      ? "Your confident portfolio assistant"
                      : "Your shy little portfolio assistant"}
                  </p>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close assistant"
                  className="rounded-full px-2 py-1 text-lg transition hover:bg-black/10"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-5">
              <div
                className="rounded-2xl p-4 text-sm leading-6"
                style={{
                  backgroundColor: "var(--background-color)",
                  color: "var(--text-primary)",
                }}
              >
                {isDark
                  ? "Hey! I'm Cloudy. Want to know more about Sarah's projects, skills, or experience? I've got you."
                  : "H-hi there! I'm Cloudy. I can tell you a little about Sarah's projects, skills, and experience. Just ask me!"}
              </div>

              <div role="log" aria-label="Conversation" className="mt-3 max-h-48 space-y-2 overflow-y-auto text-sm">
                {messages.map((message, index) => (
                  <p key={index} className="whitespace-pre-wrap break-words rounded-xl bg-[var(--background-color)] p-2">
                    <strong>{message.role === "user" ? "You" : "Cloudy"}:</strong> {message.content}
                  </p>
                ))}
              </div>

              <form onSubmit={sendQuestion} className="mt-3 flex gap-2">
                <input
                  aria-label="Ask Cloudy"
                  placeholder="Ask about Sarah’s work"
                  className="min-w-0 flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--background-color)] px-2 py-2 text-sm"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  maxLength={1200}
                  readOnly={pending}
                />
                <button
                  type="submit"
                  disabled={pending || !question.trim()}
                  className="rounded-xl border border-[var(--border-color)] px-2 text-sm font-semibold disabled:opacity-50"
                >
                  Send
                </button>
              </form>
              {pending && <p role="status" className="mt-2 text-xs">Cloudy is thinking…</p>}
              {error && <p role="alert" className="mt-2 text-xs">{error}</p>}
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          {!isOpen && (
            <div
              className="rounded-2xl border px-3 py-2 text-xs font-medium shadow-lg"
              style={{
                backgroundColor: "var(--surface-color)",
                borderColor: isDark ? "#5BA6FF" : "#E9A3C2",
                color: "var(--text-primary)",
              }}
            >
              {isDark ? "Need help? Let's go!" : "H-hi! Need some help?"}
            </div>
          )}

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close Cloudy assistant" : "Open Cloudy assistant"}
            aria-expanded={isOpen}
            className="group relative flex h-24 w-24 items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95"
          >
            <div
              className="absolute inset-1 rounded-full blur-xl"
              style={{
                backgroundColor: isDark
                  ? "rgba(91,166,255,0.25)"
                  : "rgba(225,29,72,0.15)",
              }}
            />

            <svg
              viewBox="0 0 120 120"
              className="relative h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <g className="cloudy-float">
                {/* Cloud body */}
                <path
                  d="M26 83 C12 83 7 70 15 59 C10 43 25 31 39 37 C47 16 76 16 84 38 C103 34 113 51 103 66 C111 82 93 94 78 87 C64 100 42 94 37 87 C32 89 28 87 26 83Z"
                  fill={isDark ? "#93C5FD" : "#FFF7FB"}
                  stroke={isDark ? "#6366F1" : "#E9A3C2"}
                  strokeWidth="2.5"
                />

                {/* Light mode */}
                {!isDark && (
                  <>
                    <g className="cloudy-blink">
                      <ellipse cx="43" cy="59" rx="3" ry="5" fill="#831843" />
                      <ellipse cx="73" cy="59" rx="3" ry="5" fill="#831843" />
                    </g>

                    <ellipse cx="31" cy="68" rx="8" ry="4.5" fill="#F9A8D4" />
                    <ellipse cx="85" cy="68" rx="8" ry="4.5" fill="#F9A8D4" />

                    <path
                      d="M54 72 Q59 76 64 72"
                      fill="none"
                      stroke="#9D174D"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* First hand */}
                    <path
                      d="M31 79 Q24 82 22 88"
                      fill="none"
                      stroke="#FFF7FB"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="22"
                      cy="88"
                      r="4.5"
                      fill="#F9A8D4"
                      stroke="#E9A3C2"
                      strokeWidth="1"
                    />

                    {/* Second hand holding napkin */}
                    <g className="napkin-arm">
                      <path
                        d="M83 78 Q93 75 98 57"
                        fill="none"
                        stroke="#FFF7FB"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />

                      <circle
                        cx="98"
                        cy="56"
                        r="5"
                        fill="#F9A8D4"
                        stroke="#E9A3C2"
                        strokeWidth="1.5"
                      />

                      <g className="napkin-paper">
                        <path
                          d="M94 55 L86 39 L101 34 L108 49 L98 58 Z"
                          fill="#FFFFFF"
                          stroke="#E9A3C2"
                          strokeWidth="1.8"
                        />
                        <path
                          d="M91 42 L101 38 M95 49 L105 45"
                          stroke="#F9A8D4"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </g>
                    </g>
                  </>
                )}

                {/* Dark mode */}
                {isDark && (
                  <>
                    {/* Face remains unobstructed */}
                    <path
                      d="M36 58 Q43 49 50 58"
                      fill="none"
                      stroke="#312E81"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M66 58 Q73 49 80 58"
                      fill="none"
                      stroke="#312E81"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M53 71 Q60 79 67 71"
                      fill="none"
                      stroke="#312E81"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    <ellipse cx="29" cy="69" rx="7" ry="3.5" fill="#818CF8" />
                    <ellipse cx="88" cy="69" rx="7" ry="3.5" fill="#818CF8" />

                    {/* Guitar is positioned entirely below the face */}
                    <g>
                      {/* Guitar neck */}
                      <path
                        d="M55 94 L46 78"
                        stroke="#312E81"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M55 94 L46 78"
                        stroke="#FDE68A"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />

                      {/* Guitar head */}
                      <path
                        d="M44 80 L34 73 L38 65 L49 74 Z"
                        fill="#FDE68A"
                        stroke="#312E81"
                        strokeWidth="2"
                      />

                      {/* Guitar body */}
                      <path
                        d="M47 91 C37 83 40 75 51 77 C60 68 71 76 68 87 C77 97 65 106 56 101 C46 108 38 100 47 91Z"
                        fill="#8B5CF6"
                        stroke="#312E81"
                        strokeWidth="2"
                      />

                      <circle cx="56" cy="89" r="4" fill="#FDE68A" />

                      {/* Guitar strings */}
                      <path
                        d="M54 77 L59 101 M57 76 L62 100 M60 76 L65 99"
                        stroke="#FFFFFF"
                        strokeWidth="1"
                      />
                    </g>

                    {/* First hand gripping the guitar neck */}
                    <g className="guitar-fretting-hand">
                      <path
                        d="M39 80 Q44 84 49 87"
                        fill="none"
                        stroke="#93C5FD"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="49"
                        cy="87"
                        r="4.5"
                        fill="#60A5FA"
                        stroke="#6366F1"
                        strokeWidth="1.5"
                      />
                    </g>

                    {/* Second hand strumming the guitar body */}
                    <g className="guitar-strumming-arm">
                      <path
                        d="M83 79 Q77 85 65 88"
                        fill="none"
                        stroke="#93C5FD"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="65"
                        cy="88"
                        r="4.5"
                        fill="#60A5FA"
                        stroke="#6366F1"
                        strokeWidth="1.5"
                      />
                    </g>

                    {/* One yellow lightning bolt */}
                    <g className="cloudy-spark">
                      <path
                        d="M18 34 L24 24 L22 32 L30 30 L20 43 L22 35 Z"
                        fill="#FDE047"
                      />
                    </g>
                  </>
                )}
              </g>
            </svg>

            <span
              className="absolute right-1 top-2 h-3.5 w-3.5 rounded-full border-2"
              style={{
                backgroundColor: isDark ? "#4ADE80" : "#F9A8D4",
                borderColor: "var(--background-color)",
              }}
            />
          </button>
        </div>
      </div>
    </>
  )
}

export default AIHelper
