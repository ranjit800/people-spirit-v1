import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "About", description: "Learn about People Spirit." };

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About us" title="The story behind People Spirit." description="Use this page to introduce who you are, what you believe in, and why your work matters." />
      <section className="container content-grid" aria-labelledby="about-story">
        <h2 id="about-story">Our story</h2>
        <div className="content-copy">
          <p>Add your background and the purpose behind People Spirit here. A short, specific story will help visitors understand what makes your work distinct.</p>
          <p>Then introduce your team, values, or approach in the sections that matter most to your audience.</p>
          <Link className="text-link" href="/contact">Get in touch <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
