"use client";

import Image from "next/image";
import brandWordmarkImage from "@/public/images/home/brand-wordmark.webp";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navigation } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-[78px] border-b border-[var(--line)] bg-[var(--background)] max-[800px]:h-[70px]">
      <div className="mx-auto flex h-full w-full max-w-[1248px] items-center justify-between gap-6 px-6 max-[800px]:gap-3 max-[800px]:px-4">
        <Link className="flex shrink-0 items-center" href="/" aria-label="Peoplespirit home" onClick={() => setMenuOpen(false)}>
          <Image className="h-auto w-[194px] max-[1100px]:w-[165px]" src={brandWordmarkImage} alt="Peoplespirit" priority />
        </Link>
        <nav id="main-navigation" className={`${menuOpen ? "max-[1099px]:flex" : "max-[1099px]:hidden"} ml-auto flex items-center justify-center gap-[clamp(15px,2.5vw,34px)] max-[1099px]:absolute max-[1099px]:top-full max-[1099px]:left-0 max-[1099px]:right-0 max-[1099px]:z-20 max-[1099px]:flex-col max-[1099px]:items-stretch max-[1099px]:gap-0 max-[1099px]:border-b max-[1099px]:border-[var(--line)] max-[1099px]:bg-[var(--background)] max-[1099px]:px-6 max-[1099px]:py-4 max-[1099px]:shadow-xl`} aria-label="Main navigation">
          {navigation.map(({ label, href }) => {
            const active = href === "/" ? pathname === "/" : href.startsWith("/#") ? false : pathname === href;
            return <Link className={`relative whitespace-nowrap py-2 text-sm font-bold text-[var(--muted)] hover:text-[var(--foreground)] max-[1099px]:py-3 max-[1099px]:text-base ${active ? "text-[var(--foreground)] after:absolute after:right-0 after:bottom-1 after:left-0 after:h-[2px] after:bg-[#a9ce69] max-[1099px]:after:right-auto max-[1099px]:after:w-8" : ""}`} key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>;
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <ThemeToggle />
          <Link className="font-inter inline-flex items-center gap-4 whitespace-nowrap rounded-full bg-[#a9ce69] py-[9px] pr-3 pl-5 text-[0.82rem] font-extrabold text-[#252a26] hover:brightness-95 max-[600px]:hidden" href="/contact">Start a Pilot <span className="grid h-6 w-6 place-items-center rounded-full bg-[#252a26] text-white" aria-hidden="true">↗</span></Link>
        </div>
        <button className="hidden h-10 w-10 shrink-0 flex-col items-center justify-center gap-1 rounded-full border border-[var(--line)] bg-[var(--background)] max-[1099px]:flex" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}><span className="h-0.5 w-4 rounded bg-[var(--foreground)]" /><span className="h-0.5 w-4 rounded bg-[var(--foreground)]" /><span className="h-0.5 w-4 rounded bg-[var(--foreground)]" /></button>
      </div>
    </header>
  );
}
