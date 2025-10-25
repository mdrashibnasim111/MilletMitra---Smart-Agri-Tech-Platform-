
"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme}>
      <span className="material-symbols-outlined rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0">light_mode</span>
      <span className="material-symbols-outlined absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100">dark_mode</span>
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
