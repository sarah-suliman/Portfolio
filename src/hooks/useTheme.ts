
import { useEffect, useState } from "react"

export type Theme = "light" | "dark" | "system"

type ResolvedTheme = "light" | "dark"

const STORAGE_KEY = "sarah-portfolio-theme"

function getInitialTheme(): Theme {
  if (typeof window === "undefined") {
    return "system"
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY)

  if (
    savedTheme === "light" ||
    savedTheme === "dark" ||
    savedTheme === "system"
  ) {
    return savedTheme
  }

  return "system"
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") {
    return "light"
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [systemTheme, setSystemTheme] =
    useState<ResolvedTheme>(getSystemTheme)

  // Detect changes to the device's appearance preference.
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    )

    const handleSystemThemeChange = (
      event: MediaQueryListEvent
    ) => {
      setSystemTheme(event.matches ? "dark" : "light")
    }

    setSystemTheme(mediaQuery.matches ? "dark" : "light")

    mediaQuery.addEventListener("change", handleSystemThemeChange)

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleSystemThemeChange
      )
    }
  }, [])

  // Resolve the active theme.
  const resolvedTheme: ResolvedTheme =
    theme === "system" ? systemTheme : theme

  // Keep the page and browser tab in sync with the active theme.
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      resolvedTheme
    )

    const href = `${import.meta.env.BASE_URL}favicon-${resolvedTheme}.png?v=2`
    const currentIcon = document.getElementById("site-favicon")
    if (currentIcon?.getAttribute("href") !== href) {
      const favicon = document.createElement("link")
      favicon.id = "site-favicon"
      favicon.rel = "icon"
      favicon.type = "image/png"
      favicon.href = href
      if (currentIcon) {
        currentIcon.replaceWith(favicon)
      } else {
        document.head.append(favicon)
      }
    }

    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme, resolvedTheme])

  return {
    theme,
    setTheme,
    resolvedTheme,
  }
}

export default useTheme
