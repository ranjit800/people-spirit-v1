import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Peoplespirit, a customer experience and BPO partner in Kolkata offering trained teams, measurable SLAs, and AI-assisted workflows.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About us" title="People make processes work." description="Peoplespirit is a customer-first BPO and customer experience partner based in Kolkata, India." />
      <section className="container content-grid" aria-labelledby="about-approach">
        <h2 id="about-approach">Our approach</h2>
        <div className="content-copy">
          <p>We help growing businesses run dependable customer support and back-office operations without building every capability in-house. Our teams work with your tools, workflows, and standards.</p>
          <p>Each engagement starts with a clear scope, training plan, and measurable service levels. We combine human support with AI-assisted workflows, transparent quality checks, and reporting you can use to improve.</p>
          <Link className="text-link" href="/contact">Get in touch <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
