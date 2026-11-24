"use client";

import { useSyncExternalStore } from "react";

function subscribe(listener: () => void) {
  window.addEventListener("peoplespirit-theme-change", listener);
  return () => window.removeEventListener("peoplespirit-theme-change", listener);
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme === "dark", () => false);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    window.localStorage.setItem("peoplespirit-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("peoplespirit-theme-change"));
  }

  return <button className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--background)] text-2xl leading-none text-[var(--foreground)] hover:border-[#a9ce69]" type="button" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={dark} onClick={toggleTheme}>{dark ? "☾" : "☼"}</button>;
}
