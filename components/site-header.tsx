"use client";

import Image from "next/image";
import brandWordmarkImage from "@/public/images/home/brand-wordmark.webp";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { navigation } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const openButton = openButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() => closeButtonRef.current?.focus());

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]):not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!drawerRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    }

    function handleRouteChange() {
      setMenuOpen(false);
    }

    const desktopQuery = window.matchMedia("(min-width: 1100px)");
    function handleViewportChange() {
      if (desktopQuery.matches) setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handleRouteChange);
    desktopQuery.addEventListener("change", handleViewportChange);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handleRouteChange);
      desktopQuery.removeEventListener("change", handleViewportChange);
      if (openButton && getComputedStyle(openButton).display !== "none") {
        openButton.focus();
      }
    };
  }, [menuOpen]);

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : href.startsWith("/#") ? false : pathname === href;
  }

  return (
    <header className="sticky top-0 z-40 h-[78px] border-b border-[var(--line)] bg-[var(--background)] max-[800px]:h-[70px]">
      <div className="mx-auto flex h-full w-full max-w-[1248px] items-center justify-between gap-6 px-6 max-[800px]:gap-3 max-[800px]:px-4">
        <Link className="flex shrink-0 items-center" href="/" aria-label="Peoplespirit home" onClick={() => setMenuOpen(false)}>
          <Image className="h-auto w-[194px] max-[1100px]:w-[165px]" src={brandWordmarkImage} alt="Peoplespirit" priority />
        </Link>
        <nav className="ml-auto flex items-center justify-center gap-[clamp(15px,2.5vw,34px)] max-[1099px]:hidden" aria-label="Main navigation">
          {navigation.map(({ label, href }) => {
            const active = isActive(href);
            return <Link className={`relative whitespace-nowrap py-2 text-sm font-bold text-[var(--muted)] hover:text-[var(--foreground)] ${active ? "text-[var(--foreground)] after:absolute after:right-0 after:bottom-1 after:left-0 after:h-[2px] after:bg-[#a9ce69]" : ""}`} key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <ThemeToggle />
          <Link className="font-inter inline-flex items-center gap-4 whitespace-nowrap rounded-full bg-[#a9ce69] py-[9px] pr-3 pl-5 text-[0.82rem] font-extrabold text-[#252a26] hover:brightness-95 max-[600px]:hidden" href="/contact">Start a Pilot <span className="grid h-6 w-6 place-items-center rounded-full bg-[#252a26] text-white" aria-hidden="true">↗</span></Link>
        </div>
        <button ref={openButtonRef} className={styles.menuButton} type="button" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(true)}>
          <span /><span /><span />
        </button>
      </div>

      <div className={styles.mobileLayer} data-open={menuOpen} aria-hidden={!menuOpen} inert={!menuOpen}>
        <button className={styles.backdrop} type="button" aria-label="Close menu" tabIndex={-1} onClick={() => setMenuOpen(false)} />
        <div className={styles.drawer} id="mobile-menu" ref={drawerRef} role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title">
          <div className={styles.drawerTop}>
            <Link href="/" aria-label="Peoplespirit home" onClick={() => setMenuOpen(false)}><Image src={brandWordmarkImage} alt="" className={styles.drawerLogo} /></Link>
            <button ref={closeButtonRef} className={styles.closeButton} type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}><span /><span /></button>
          </div>

          <div className={styles.drawerBody}>
            <span className={styles.drawerEyebrow} id="mobile-menu-title">Explore Peoplespirit</span>
            <nav className={styles.mobileNav} aria-label="Mobile navigation">
              {navigation.map(({ label, href }, index) => {
                const active = isActive(href);
                return (
                  <Link className={styles.menuLink} data-active={active} href={href} key={href} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)} style={{ "--item-delay": `${index * 65}ms` } as CSSProperties}>
                    <span className={styles.linkNumber}>0{index + 1}</span>
                    <span className={styles.linkText}>{label}</span>
                    <span className={styles.linkArrow} aria-hidden="true">↗</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className={styles.drawerFooter}>
            <span>Have something in mind?</span>
            <Link className={styles.drawerCta} href="/contact" onClick={() => setMenuOpen(false)}>Start a Pilot <span aria-hidden="true">↗</span></Link>
            <div className={styles.drawerBottom}><a href="mailto:connect@peoplespirit.in">connect@peoplespirit.in</a><ThemeToggle /></div>
          </div>
        </div>
      </div>
    </header>
  );
}
