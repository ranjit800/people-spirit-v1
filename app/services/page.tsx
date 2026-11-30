import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { industries } from "@/lib/industries";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Peoplespirit's customer experience, back-office, technical support, and customer success services, delivered by specialist teams in Kolkata.",
};

const services = [
  {
    number: "01",
    symbol: "✳",
    title: "Omnichannel Customer Experience",
    description:
      "24/7 unscripted, high-empathy customer operations across voice, real-time live chat, asynchronous email, WhatsApp, and social media channels. We eliminate robotic playbooks in favor of situational empowerment.",
    features: [
      "Tier-1 First Contact Resolution & Tier-2 escalation pods",
      "Bilingual English + Regional & EMEA timezone coverage",
      "Integrated Zendesk, Salesforce Service Cloud & Gorgias workflows",
    ],
  },
  {
    number: "02",
    symbol: "◇",
    title: "Intelligent Back-Office Ops",
    description:
      "Complex data validation, KYC/AML review, claims adjudication, and content integrity. We pair human critical judgment with automated validation scripts to keep error rates near zero.",
    features: [
      "KYC verification, document audits & compliance screening",
      "Human-in-the-loop (HITL) ML data curation & annotation",
      "Real-time content moderation & trust/safety triage",
    ],
  },
  {
    number: "03",
    symbol: "⌘",
    title: "Technical Support & Helpdesk",
    description:
      "Product-literate engineers who comprehend code repositories, API response payloads, and browser console errors. We bridge the gap between frustrated customers and core engineering teams.",
    features: [
      "API & Webhook error triage, log inspection, and reproduction",
      "Jira / GitHub bug tracking, pipeline curation & clean escalations",
      "Dedicated live screen-share diagnostic sessions for VIP clients",
    ],
  },
  {
    number: "04",
    symbol: "↗",
    title: "RevOps & Customer Success",
    description:
      "Proactive retention management, user onboarding facilitation, and contract renewal monitoring that protects net revenue retention without relying on expensive on-shore overhead.",
    features: [
      "Guided customer onboarding checkpoints & milestone tracking",
      "Churn risk detection based on product telemetry drops",
      "CRM hygiene, HubSpot / Salesforce pipeline data reconciliation",
    ],
  },
];

const journey = [
  {
    number: "01",
    title: "Low risk seat pilot",
    description:
      "We launch a dedicated core team in 3 weeks. You shadow interviews, co-develop the knowledge base, and validate response quality in production before scaling.",
    badge: "3 Weeks to Go-Live",
  },
  {
    number: "02",
    title: "Telemetry & Quality Sync",
    description:
      "Your ops leadership gains real-time Looker/Tableau dashboards, daily calibrated scorecards, and shared Slack/Teams channels with team leads.",
    badge: "Daily Quality Calibration",
  },
  {
    number: "03",
    title: "Scale & Domain Longevity",
    description:
      "Once targets are reliably surpassed, expand seats on demand. Specialists receive continuous career tracks, keeping team churn below single digits.",
    badge: "< 4% Annual Attrition",
  },
];

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="services-title">
        <div className={styles.container + " " + styles.heroGrid}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>People-first. Performance-led.</span>
            <h1 id="services-title">
              Human-crafted customer operations, <span className={styles.greenText}>accelerated by</span>{" "}
              <span className={styles.blueText}>intelligence.</span>
            </h1>
            <p>
              We transform frontline customer care, mission-critical technical helpdesks, and intricate back-office
              processes into predictable growth engines — operated by deeply trained specialists in Kolkata with
              real-time operational transparency.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#core-services">Explore Our Core Services <span aria-hidden="true">↗</span></a>
              <a className={styles.outlineButton} href="mailto:connect@peoplespirit.in?subject=Schedule%20a%20Discovery%20Call">Schedule Discovery Call</a>
            </div>
            <div className={styles.heroPromises} aria-label="Service highlights">
              <span><span className={styles.promiseCheck} aria-hidden="true">✓</span> Zero Lock-In Contract</span>
              <span><span className={styles.promiseCheck} aria-hidden="true">✓</span> 3-Week Pod Deployment</span>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroImage}>
              <Image src="/images/services/hero-team.jpg" alt="Customer support specialists collaborating in an office" fill priority sizes="(max-width: 850px) 100vw, 48vw" />
            </div>
            <div className={styles.responseBadge}><strong>&lt; 40s</strong><span>Median First Response</span></div>
            <div className={styles.csatBadge}><span className={styles.badgeSpark} aria-hidden="true">✳</span><div><strong>90% CSAT Achievement</strong><span>SLA Adherence Ratio</span></div></div>
          </div>
        </div>
      </section>

      <section className={styles.servicesSection} id="core-services" aria-labelledby="core-services-title">
        <div className={styles.container}>
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>Core Service Capabilities</span>
            <h2 id="core-services-title">Engineered for brands that refuse to compromise on frontline dignity</h2>
            <p>Every practice area is staffed with full-time, skilled team members working out of our Kolkata headquarters fully calibrated to your culture, voice, and operating cadence.</p>
          </div>
          <div className={styles.serviceGrid}>
            {services.map((service) => (
              <article className={styles.serviceCard} key={service.number}>
                <div className={styles.cardTop}><span className={styles.serviceIcon} aria-hidden="true">{service.symbol}</span><span className={styles.cardNumber}>{service.number} / SERVICE</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className={styles.capabilitiesCta}>
            <a className={styles.darkButton} href="mailto:connect@peoplespirit.in?subject=Request%20Full%20Capabilities%20Spec">Request Full Capabilities Spec <span aria-hidden="true">↗</span></a>
            <p>Custom team configuration in under 3 weeks · Zero long-term lock-in</p>
          </div>
        </div>
      </section>

      <section className={styles.journeySection} aria-labelledby="journey-title">
        <div className={styles.container}>
          <div className={styles.journeyIntro}>
            <div><span className={styles.eyebrow}>The Partnership Journey</span><h2 id="journey-title">A frictionless transition from discovery to calibrated autonomy</h2></div>
            <p>No unreasonable lock-in contracts. We earn retention through daily telemetry, measurable quality, and zero friction.</p>
          </div>
          <div className={styles.journeyGrid}>
            {journey.map((step) => (
              <article className={styles.journeyCard} key={step.number}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className={styles.stepBadge}>{step.badge}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.kolkataSection} aria-labelledby="kolkata-title">
        <div className={styles.container + " " + styles.kolkataGrid}>
          <div className={styles.kolkataVisual}>
            <div className={styles.kolkataImage}><Image src="/images/services/kolkata-team.jpg" alt="Team members working together at the Kolkata office" fill sizes="(max-width: 850px) 100vw, 48vw" /></div>
            <div className={styles.peopleBadge}><span aria-hidden="true">✦</span><div><strong>Human Empowerment</strong><p>Our people receive fair living wages, psychological safety, and growth paths.</p></div></div>
          </div>
          <div className={styles.kolkataCopy}>
            <span className={styles.eyebrow}>The Kolkata Advantage</span>
            <h2 id="kolkata-title">High skilled resources, cultural warmth, and extraordinary resource retention</h2>
            <p>While hyper-congested Tier-1 hubs suffer 35%+ annual staff churn, Kolkata offers rich academic universities, deep English fluency, and high workforce stability — ensuring your institutional knowledge stays intact month over month.</p>
            <div className={styles.kolkataStats}>
              <div><strong>3.2x</strong><span>Higher tenure than traditional Tier-1 metropolitan BPOs</span></div>
              <div><strong>100%</strong><span>University graduate talent pool with continuous skill upskilling</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.industriesSection} aria-labelledby="industries-title">
        <div className={styles.container}>
          <div className={styles.sectionIntro + " " + styles.centeredIntro}>
            <span className={styles.eyebrow}>Domain Fluency</span>
            <h2 id="industries-title">Purpose-built for demanding verticals.</h2>
            <p>Strict adherence to ISO 27001, SOC 2 Type II controls, and industry specific compliance protocols.</p>
          </div>
          <div className={styles.industryGrid}>
            {industries.map((industry) => (
              <article className={styles.industryCard} key={industry.title}>
                <span className={styles.industryIcon} aria-hidden="true">{industry.icon}</span>
                <h3><Link className={styles.industryLink} href={`/industries#${industry.id}`}>{industry.title}</Link></h3>
                <p>{industry.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.commitmentsSection} aria-labelledby="commitments-title">
        <div className={styles.container + " " + styles.commitmentsPanel}>
          <div className={styles.commitmentsCopy}>
            <span className={styles.eyebrow}>Commitments in Writing</span>
            <h2 id="commitments-title">Transparent, audit-ready operational telemetry.</h2>
            <p>We tie commercial invoices to clear, unambiguous service level agreements. If we ever miss agreed thresholds, SLA penalty credits apply automatically.</p>
          </div>
          <div className={styles.commitmentStats}>
            <div><strong>&lt; 40s</strong><span>Live Chat First Response</span></div>
            <div><strong>&gt; 95%</strong><span>First Contact Resolution</span></div>
            <div><strong>100%</strong><span>AI-Assisted QA Audits</span></div>
          </div>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="pilot-title">
        <div className={styles.container + " " + styles.finalCtaInner}>
          <span className={styles.ctaEyebrow}>Risk-free deployment</span>
          <h2 id="pilot-title">Ready to test our service excellence with a pilot?</h2>
          <p>Validate cultural alignment, response velocity, and QA accuracy over a straightforward 60-day evaluation pod before committing larger operations.</p>
          <a className={styles.primaryButton} href="mailto:connect@peoplespirit.in?subject=Start%20a%20Pilot">Start a Pilot <span aria-hidden="true">↗</span></a>
          <small>Typically responds within 4 business hours · Kolkata, West Bengal, India</small>
        </div>
      </section>
    </div>
  );
}
