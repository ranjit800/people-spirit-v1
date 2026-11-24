import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Services", description: "Explore the services at People Spirit." };

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Services" title="What we can do together." description="An overview of your offerings belongs here. Keep each service focused on the outcome it creates for your clients." />
      <section className="container content-grid" aria-labelledby="services-list">
        <h2 id="services-list">Our services</h2>
        <div className="placeholder-list">
          {[1, 2, 3].map((number) => (
            <div className="placeholder-item" key={number}>
              <span>0{number} / Service</span>
              <h3>Service name</h3>
              <p>Add a brief description of this service and who it helps.</p>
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
