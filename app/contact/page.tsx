import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "./contact-form";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Peoplespirit's Kolkata operations team to discuss a customer support pilot, dedicated delivery team, or partnership.",
};

const questions = [
  {
    question: "What services do you offer?",
    answer:
      "We provide omnichannel customer experience, intelligent back-office operations, technical support and helpdesk services, and RevOps and customer success support.",
  },
  {
    question: "How does our pilot validation work?",
    answer:
      "We set up a dedicated core team in about three weeks. You can join interviews, help shape the knowledge base, and review response quality and daily scorecards before expanding the team.",
  },
  {
    question: "Can I customize our team workflows & SLAs?",
    answer:
      "Yes. You can tailor your delivery pod, add dedicated Tier 1 or Tier 2 workflows, and update escalation paths and service level targets to suit your requirements.",
  },
  {
    question: "Is there a trial or pilot period available?",
    answer:
      "Yes. A focused 60-day evaluation pod lets you assess cultural fit, response speed, and quality before committing to a larger operation.",
  },
  {
    question: "How do I get dedicated support if issues arise?",
    answer:
      "Your team can work directly with our team leads through shared Slack or Teams channels, with daily quality reviews and clear escalation routes.",
  },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="contact-title">
        <div className={styles.container + " " + styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 id="contact-title"><span className={styles.blueText}>Let&apos;s talk</span> &amp; build your operations <span className={styles.greenText}>team together</span></h1>
            <p>Whether you are looking to launch a 30–50 seat pilot or scale 24/7 dedicated support, our Kolkata operations team is ready to help.</p>
          </div>
          <div className={styles.heroVisual} aria-hidden="true">
            <Image src="/images/contact/phone.png" alt="" fill priority sizes="(max-width: 760px) 95vw, 47vw" />
          </div>
        </div>
      </section>

      <section className={styles.contactSection} aria-label="Contact our operations team">
        <div className={styles.container + " " + styles.contactGrid}>
          <aside className={styles.directCard}>
            <span className={styles.cardEyebrow}>Direct operations</span>
            <h2>We&apos;re here to help you scale</h2>
            <p>Connect directly with our delivery leaders in Kolkata to discuss staffing models, workflows, and timelines.</p>
            <div className={styles.contactMethod}>
              <span className={styles.methodIcon} aria-hidden="true">@</span>
              <div><span className={styles.methodLabel}>Direct email</span><a href="mailto:connect@peoplespirit.in">connect@peoplespirit.in</a><small>Response within 4 business hours</small></div>
            </div>
            <div className={styles.contactMethod}>
              <span className={styles.methodIcon} aria-hidden="true">⌖</span>
              <div><span className={styles.methodLabel}>Delivery center</span><strong>Sector V, Salt Lake</strong><small>Kolkata, West Bengal 700091, India</small></div>
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>

      <section className={styles.locationSection} aria-label="Our Kolkata location">
        <div className={styles.container + " " + styles.locationPanel}>
          <div className={styles.mapRoads} aria-hidden="true" />
          <div className={styles.mapRiver} aria-hidden="true" />
          <div className={styles.mapPin} aria-hidden="true"><span /></div>
          <div className={styles.locationCard}>
            <span className={styles.cardEyebrow}>Find our delivery center</span>
            <strong>Sector V, Salt Lake</strong>
            <span>Kolkata, West Bengal 700091, India</span>
            <a href="https://www.google.com/maps/search/?api=1&query=Sector%20V%2C%20Salt%20Lake%2C%20Kolkata%2C%20West%20Bengal%20700091%2C%20India" target="_blank" rel="noopener noreferrer">Open in Maps <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className={styles.faqSection} aria-labelledby="faq-title">
        <div className={styles.container + " " + styles.faqGrid}>
          <aside className={styles.founderCard}>
            <div className={styles.founderIdentity}>
              <div className={styles.portrait}><Image src="/images/contact/founder.png" alt="Portrait of Mousam Chowdhury" fill sizes="72px" /></div>
              <div><strong>Mousam Chowdhury</strong><span>CEO &amp; Founder</span></div>
            </div>
            <p>Have more questions or curious about future possibilities? Our team would be glad to talk with you.</p>
            <a href="mailto:connect@peoplespirit.in?subject=Question%20for%20Peoplespirit">Email our team <span aria-hidden="true">↗</span></a>
          </aside>
          <div className={styles.faqContent}>
            <span className={styles.cardEyebrow}>Got questions?</span>
            <h2 id="faq-title">FAQ</h2>
            <div className={styles.faqList}>
              {questions.map(({ question, answer }, index) => (
                <details key={question} open={index === 2}>
                  <summary>{question}<span className={styles.faqIndicator} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
