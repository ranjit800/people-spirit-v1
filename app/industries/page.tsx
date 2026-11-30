import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { industries } from "@/lib/industries";
import styles from "./industries.module.css";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore Peoplespirit's dedicated customer operations for SaaS, FinTech, e-commerce, and HealthTech, delivered by specialist teams in Kolkata.",
};

const onboarding = [
  {
    number: "01",
    title: "Deep Domain & Workflow Mapping",
    description:
      "Comprehensive SLA calibration, escalation matrix engineering, and tooling integration (Zendesk, Salesforce, Jira, custom internal CRMs).",
    badge: "SLA & Escalation Architecture",
  },
  {
    number: "02",
    title: "Rigorous Compliance & Security Pod Isolation",
    description:
      "SOC 2 Type II, ISO 27001, and HIPAA compliance onboarding with biometric floor security, zero-data-leakage protocols, and role-based access.",
    badge: "Biometric Clean-Room Protocols",
  },
  {
    number: "03",
    title: "Shadowing & Pilot Velocity Ramp",
    description:
      "30–50 seat pilot deployment with live QA scorecards, dual-screen monitoring, and daily calibration syncs with client operational leads.",
    badge: "Live Daily QA Calibration",
  },
];

const governance = [
  { title: "ISO 27001", detail: "Global InfoSec Standard Certified", icon: "▣" },
  { title: "SOC 2 Type II", detail: "Audited Security & Availability", icon: "◈" },
  { title: "HIPAA Aligned", detail: "PHI Sanitized Workspaces", icon: "✚" },
  { title: "GDPR & DPA", detail: "Strict Data Transfer Contracts", icon: "◎" },
];

export default function IndustriesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="industries-page-title">
        <div className={styles.container + " " + styles.heroGrid}>
          <div className={styles.heroCopy}>
            <h1 id="industries-page-title">Purpose-built operations for <span>demanding industries</span></h1>
            <p>From high-velocity SaaS to regulated FinTech and seasonal e-commerce spikes, we deploy dedicated Kolkata teams trained specifically for your vertical&apos;s workflows and compliance standards.</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/contact">Partner with us <span aria-hidden="true">↗</span></Link>
              <Link className={styles.blueButton} href="/services">Explore Services <span aria-hidden="true">↗</span></Link>
            </div>
            <div className={styles.heroStats} aria-label="Operational highlights">
              <div><strong>99.4%</strong><span>Domain SLA adherence</span></div>
              <div><strong>Zero</strong><span>Scripted robots</span></div>
              <div><strong>&lt;4%</strong><span>Annual operational attrition</span></div>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroPortrait}><Image src="/images/industries/hero-specialist.png" alt="Customer operations specialist wearing a headset" fill priority sizes="(max-width: 850px) 100vw, 50vw" /></div>
            <div className={styles.commandBadge}><span>Kolkata Command Hub</span><strong>Dedicated Industry Pods</strong></div>
            <div className={styles.operationsBadge}><span>Kolkata Command Hub <em>● Live Operations</em></span><strong>Dedicated Industry Pods Active</strong><small>Live Kolkata Operations Hub · 99.4% SLA Target Maintained</small></div>
          </div>
        </div>
      </section>

      <section className={styles.verticalSection} aria-labelledby="verticals-title">
        <div className={styles.container}>
          <div className={styles.sectionIntro}>
            <div><span className={styles.eyebrow}>Tailored Vertical Delivery</span><h2 id="verticals-title">Engineered around the distinct risks and nuances of your sector.</h2></div>
            <p>We don&apos;t rotate generalists across unrelated clients. Each pod lives and breathes a single business model.</p>
          </div>
          <div className={styles.verticalGrid}>
            {industries.map((industry, index) => (
              <article className={styles.verticalCard} id={industry.id} key={industry.id}>
                <div className={styles.verticalTop}><span className={styles.verticalIcon} aria-hidden="true">{industry.icon}</span><span className={styles.verticalNumber}>Vertical 0{index + 1}</span></div>
                <h3>{industry.title}</h3>
                <p>{industry.detail}</p>
                <ul>{industry.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true">✓</span>{highlight}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.frameworkSection} aria-labelledby="framework-title">
        <div className={styles.container}>
          <div className={styles.frameworkIntro}>
            <div><span className={styles.eyebrow}>Operational Framework</span><h2 id="framework-title">Industry Onboarding &amp; Compliance Playbook</h2><p>How we configure dedicated pods for regulated and high-velocity workflows in under 21 days.</p></div>
            <span className={styles.frameworkPill}>◷ &nbsp;21-Day Rapid Pod Onboarding SLA</span>
          </div>
          <div className={styles.frameworkGrid}>
            {onboarding.map((step) => (
              <article className={styles.frameworkCard} key={step.number}>
                <div className={styles.stepTop}><span>Step {step.number}</span><strong>{step.number}</strong></div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className={styles.stepBadge}>{step.badge}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.talentSection} aria-labelledby="talent-title">
        <div className={styles.container + " " + styles.talentGrid}>
          <div className={styles.talentVisual}>
            <div className={styles.talentPhoto}><Image src="/images/industries/kolkata-team.jpg" alt="Kolkata team discussing operational dashboards in an office" fill sizes="(max-width: 850px) 100vw, 46vw" /></div>
            <div className={styles.talentBadge}><span>Kolkata Tech Corridor</span><p>Sector V, Salt Lake — home to over 250,000 engineering and management specialists.</p></div>
          </div>
          <div className={styles.talentCopy}>
            <span className={styles.eyebrow}>Strategic Talent Arbitrage</span>
            <h2 id="talent-title">Deep domain fluency. Not temporary call center hands.</h2>
            <p>Tier-1 BPO hubs suffer from 35%+ annual turnover, meaning your specialized training evaporates every quarter. Kolkata offers world-renowned academic institutions, exceptional English proficiency, and an extraordinary workforce stability rate where tenures are measured in years, not months.</p>
            <p>Our specialists build institutional knowledge for your brand, improving first-contact resolution rates and transforming offshore cost-savings into an authentic competitive edge.</p>
            <div className={styles.talentStats}>
              <div><strong>3.2x</strong><span>Higher tenure than Tier-1 mega-hubs</span></div>
              <div><strong>100%</strong><span>University degree holders with tech training</span></div>
              <div><strong>21 Days</strong><span>Average ramp-to-autonomy pod speed</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.governanceSection} aria-labelledby="governance-title">
        <div className={styles.container + " " + styles.governancePanel}>
          <div className={styles.governanceIntro}><span className={styles.eyebrow}>Uncompromising Governance</span><h2 id="governance-title">Enterprise-grade security natively baked in.</h2></div>
          <div className={styles.governanceGrid}>
            {governance.map((item) => <div className={styles.governanceItem} key={item.title}><span aria-hidden="true">{item.icon}</span><div><strong>{item.title}</strong><small>{item.detail}</small></div></div>)}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection} aria-labelledby="industry-pilot-title">
        <div className={styles.container + " " + styles.ctaPanel}>
          <div className={styles.ctaOrbit} aria-hidden="true" />
          <div className={styles.ctaContent}>
            <span className={styles.ctaEyebrow}>Risk-free pilot framework</span>
            <h2 id="industry-pilot-title">Ready to launch an industry-specific pilot team?</h2>
            <p>Test operational velocity, QA accuracy, and cultural alignment with a 30–50 seat pod before expanding. Zero lock-in contracts during the 60-day evaluation phase.</p>
            <div className={styles.ctaActions}>
              <Link className={styles.primaryButton} href="/contact">Start a 30–50 Seat Pilot <span aria-hidden="true">↗</span></Link>
              <a className={styles.secondaryButton} href="mailto:connect@peoplespirit.in?subject=Speak%20with%20an%20Operations%20Lead">Speak with an Operations Lead <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
