import type { Faq } from "./types";

export const homeFaqs: Faq[] = [
  { q: "What does Namtap Consultancy Inc. do?", a: "Namtap is a Canadian IT consulting and software development company. It advises organizations on technology decisions and builds, integrates, modernizes and supports the software they run on: custom business applications, web applications, APIs and integrations, AI and automation, cloud and databases, and websites." },
  { q: "Who does Namtap work with?", a: "Founders and startups, owner-operated small businesses, mid-sized companies and enterprise teams. There is no minimum project size: engagements range from a few hours of consulting to long-term dedicated developers." },
  { q: "How much does custom software development cost?", a: "It depends on scope: the number of workflows and user roles, integrations, data migration and reporting. Websites start at $1,500 and hourly consulting at $85 per hour. For custom software we provide a written fixed-price quote or estimate after a free discovery conversation." },
  { q: "Can Namtap work with our existing software systems?", a: "Usually, yes. If your systems offer an API, database access or structured exports we can integrate with them. Where a vendor restricts access we confirm what is possible before quoting." },
  { q: "What is the difference between fixed-price and hourly consulting?", a: "Fixed-price suits work with a clear, agreed scope: you know the cost in advance and changes are quoted separately. Hourly, or time-and-materials, suits advice and evolving requirements: you pay for the time used and can redirect it as you learn." },
  { q: "Will we own the source code?", a: "Yes. Source code and documentation for work built specifically for you are transferred to you on completion and payment, as set out in the project agreement." },
  { q: "How do we start?", a: "Use the contact form to book a free consultation or request a proposal. We will ask about your goals and current systems, then reply with a recommended next step." },
];

export const engagementModels = [
  { name: "Fixed-price project", fit: "Well-defined work such as a website, an integration or an MVP with an agreed feature list.", how: "Scope, price and milestones are written into a proposal. Changes are quoted before they are started." },
  { name: "Hourly consulting", fit: "Advice, reviews, troubleshooting and small tasks.", how: "Billed for time used, from $85 per hour, with a summary of work each billing period." },
  { name: "Time and materials", fit: "Projects where requirements will evolve as you learn.", how: "An estimate and a budget ceiling are agreed; you set priorities at regular reviews and pay for actual effort." },
  { name: "Monthly retainer", fit: "Ongoing maintenance, support and steady improvement.", how: "A fixed number of hours each month covering updates, fixes and agreed enhancements." },
  { name: "Dedicated developer or team", fit: "Organizations with their own technical leadership that need capacity or a specific skill.", how: "Developers work within your team, tools and priorities on a monthly basis." },
  { name: "Long-term technology partnership", fit: "Businesses without an internal IT department that want one accountable technology adviser.", how: "A combination of the models above, reviewed periodically against your goals." },
];

export const deliveryProcess = [
  { step: "Discover", text: "We learn how your business works, what is causing difficulty and what success looks like. The first conversation is free." },
  { step: "Define", text: "Requirements, priorities and scope are written down and agreed, with a proposal covering cost, timeline and assumptions." },
  { step: "Design", text: "Architecture, data model and key screens are designed and reviewed with you before major development." },
  { step: "Build", text: "Software is delivered in regular increments that you can see and test, with source code under version control from day one." },
  { step: "Launch", text: "Deployment is automated and rehearsed. Data is migrated, users are onboarded and documentation is handed over." },
  { step: "Support", text: "After launch we maintain, monitor and improve the system under an agreed support arrangement." },
];
