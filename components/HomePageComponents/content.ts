export const services = [
  { icon: "chat", title: "Email & Chat Support", description: "Fast, thoughtful responses across email, live chat and ticketing." },
  { icon: "voice", title: "Voice Customer Support", description: "Professional inbound and outbound support aligned to your brand tone." },
  { icon: "document", title: "Back-office Processing", description: "Reliable support for structured, accuracy-sensitive transactional tasks." },
  { icon: "chart", title: "QA, Reporting & Insights", description: "Scorecards, SLA dashboards and continuous process improvement." },
] as const;

export const industries = [
  { title: "E-commerce & D2C", description: "Orders, returns, tracking and delivery questions solved in minutes.", icon: "bag" },
  { title: "Telecom & ISP", description: "High-volume ticket queues, provisioning and outbound customer operations.", icon: "wifi" },
  { title: "Travel & Logistics", description: "Urgent booking modifications, delays, cancellations and dispatch follow-ups.", icon: "globe" },
  { title: "Professional Services", description: "Structured admin workflows, data enrichment and mission-critical process support.", icon: "briefcase" },
] as const;

export const reasons = [
  { title: "Human-first", description: "Trained people handle the sensitive moments that matter most to your brand reputation.", icon: "human" },
  { title: "Measured", description: "Rigorous KPIs, SLA tracking, transparent QA audits and daily dashboard visibility.", icon: "measured" },
  { title: "Flexible", description: "Start with a focused 30–50 seat pilot and comfortably expand as your volume ramps.", icon: "flexible" },
  { title: "AI-assisted", description: "Automation for repetitive queries, with empathetic human specialists steering outcomes.", icon: "ai" },
] as const;

export const processSteps = [
  { title: "Discover", description: "Map existing volume, customer journeys, toolkits and quantifiable success metrics." },
  { title: "Design", description: "Define exact team scope, SOPs, training matrices, escalation paths and SLAs." },
  { title: "Pilot", description: "Launch a focused 30–50 seat engagement with real customer interactions." },
  { title: "Scale", description: "Expand seats, coverage hours and back-office pipelines once SLA proof is delivered." },
] as const;

export const testimonials = [
  { quote: "PEOPLESPIRIT took over our tier-1 chat operations in 3 weeks flat. Their agents learned our Shopify and Zendesk stack seamlessly.", name: "Ananya Roy", role: "Head of Customer Experience, D2C Brand", initials: "AR" },
  { quote: "The transparency in Q4 scorecards is what sets them apart. We review real daily metrics, not arbitrary monthly vanity slides.", name: "Vikram Malhotra", role: "Operations Director, Regional ISP", initials: "VM" },
  { quote: "PEOPLESPIRIT took over our tier-1 chat operations in 3 weeks flat. Their agents learned our Shopify and Zendesk stack seamlessly.", name: "Ananya Roy", role: "Head of Customer Experience, D2C Brand", initials: "AR" },
] as const;
