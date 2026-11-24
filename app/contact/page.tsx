import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with People Spirit." };

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Let’s start a conversation." description="Share your contact details here so visitors have a clear way to reach you." />
      <section className="container content-grid" aria-labelledby="contact-details">
        <h2 id="contact-details">Get in touch</h2>
        <div className="content-copy">
          <p>Add your business email, phone number, location, and social links here when they are ready.</p>
          <p>You can add a contact form later once you choose where submissions should be sent.</p>
        </div>
      </section>
    </>
  );
}
