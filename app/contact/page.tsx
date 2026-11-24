import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Peoplespirit in Kolkata about customer support, back-office operations, or a focused pilot engagement.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Let’s start a conversation." description="Tell us about the customer support or back-office work you want to improve." />
      <section className="container content-grid" aria-labelledby="contact-details">
        <h2 id="contact-details">Contact Peoplespirit</h2>
        <div className="content-copy">
          <p>Email us to discuss your goals, current workflows, and the scope of a possible pilot.</p>
          <p><strong>Email:</strong> <a className="text-link" href="mailto:connect@peoplespirit.in">connect@peoplespirit.in</a></p>
          <p><strong>Headquarters:</strong> Kolkata, India</p>
          <a className="button button-primary" href="mailto:connect@peoplespirit.in?subject=Let%27s%20talk%20about%20a%20pilot">Start a conversation <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  );
}
