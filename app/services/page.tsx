import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/components/HomePageComponents/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Peoplespirit's email, chat, voice, back-office, quality assurance, reporting, and AI-assisted operations services.",
};

const serviceItems = [
  ...services,
  {
    title: "AI-assisted Operations",
    description: "Use AI for speed and consistency while trained people stay accountable for complex cases.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Services" title="Support built around your operations." description="Modular customer support and back-office services configured around your workflows, tools, and service levels." />
      <section className="container content-grid" aria-labelledby="services-list">
        <h2 id="services-list">Our services</h2>
        <div className="service-list">
          {serviceItems.map((service, index) => (
            <div className="service-item" key={service.title}>
              <span>{String(index + 1).padStart(2, "0")} / Service</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container section">
        <div className="contact-panel">
          <div><h2>Have a project in mind?</h2><p>Tell us what you&apos;re looking for.</p></div>
          <Link className="button button-primary" href="/contact">Contact us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
