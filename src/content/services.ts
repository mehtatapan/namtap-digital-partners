import type { Service, ServiceCategoryId } from "./types";

const U = "2026-12-19";

export const serviceCategories: { id: ServiceCategoryId; name: string; blurb: string }[] = [
  { id: "consulting", name: "IT Consulting & Strategy", blurb: "Independent advice on what to build, buy, integrate or retire." },
  { id: "software", name: "Custom Software Development", blurb: "Business applications, web applications and modernization of existing systems." },
  { id: "ai", name: "AI & Automation", blurb: "Practical AI features and automation of repetitive work, with human review where it matters." },
  { id: "cloud", name: "Cloud, Data & DevOps", blurb: "Hosting architecture, deployment pipelines and well-designed databases." },
  { id: "integration", name: "APIs & System Integration", blurb: "Connecting the systems you already run so data is entered once." },
  { id: "web", name: "Websites & Search Visibility", blurb: "Corporate websites, ecommerce and technical SEO as part of a wider technology plan." },
  { id: "support", name: "Support & Dedicated Developers", blurb: "Ongoing maintenance and developers who extend your own team." },
];

export const services: Service[] = [
  {
    slug: "it-consulting",
    category: "consulting",
    name: "IT Consulting",
    seoTitle: "IT Consulting Services for Small Business & Enterprise | Namtap",
    description:
      "IT consulting from Namtap: technology strategy, assessments, software selection and roadmaps for founders, business owners and technology leaders in Canada.",
    h1: "IT Consulting & Technology Strategy",
    summary: "Technology strategy, assessments, software selection and roadmaps that connect technology decisions to business goals.",
    definition:
      "IT consulting is independent, experience-based advice on how an organization should choose, build, connect and run its technology. Namtap reviews how your business works today, identifies where technology is slowing it down, and produces a prioritized plan you can act on with us, with your own team or with another vendor.",
    value:
      "A good consulting engagement prevents expensive wrong turns: buying software that does not fit, rebuilding something that only needed an integration, or starting a large project without agreed requirements. You get a clear recommendation, the reasoning behind it and an honest view of cost, effort and risk.",
    covers: ["Technology strategy", "Technology assessment", "Business requirements analysis", "Software selection", "Technology roadmap", "IT project consulting"],
    problems: [
      "Several systems that do not talk to each other, with staff re-entering the same data",
      "Uncertainty about whether to buy off-the-shelf software or build something custom",
      "A planned project with no agreed scope, budget range or success criteria",
      "Ageing software that the business depends on but nobody wants to change",
      "Vendor proposals that are difficult to compare on equal terms",
    ],
    audience: [
      "Business owners and founders who need a technical second opinion",
      "Operations and finance leaders planning a system change",
      "Technology leaders who need extra capacity for assessment or planning",
      "Procurement teams preparing or evaluating a request for proposal",
    ],
    deliverables: [
      "Current-state review of systems, data flows and manual workarounds",
      "Documented business requirements, ranked by priority",
      "Build, buy or integrate recommendation with the trade-offs explained",
      "Technology roadmap with phases, dependencies and rough effort",
      "Vendor or product short-list and evaluation criteria where software selection is involved",
    ],
    technologies: [".NET", "Angular", "React", "SQL databases", "REST APIs", "Cloud hosting"],
    considerations: [
      "We need access to the people who do the work, not only to management, to understand real processes",
      "Recommendations are vendor-neutral: Namtap does not resell third-party software licences",
      "A roadmap is only useful if it fits your budget and staff capacity, so we plan in phases that deliver value on their own",
    ],
    security:
      "Assessments include a review of how access, backups and sensitive data are handled today. We flag risks we observe, but a consulting review is not a formal security audit or compliance certification.",
    pricing:
      "Consulting is billed hourly, starting at $85 per hour, or as a fixed-price assessment once the scope is agreed. A first conversation to understand your situation is free.",
    faqs: [
      { q: "What does an IT consulting company do?", a: "An IT consulting company helps a business decide how to use technology: which systems to keep, replace, connect or build, in what order, and at what cost. The output is usually an assessment and a roadmap, and often continues into implementation support." },
      { q: "When should a small business hire an IT consultant?", a: "Typical triggers are outgrowing spreadsheets, opening additional locations, preparing to buy or replace a major system, or noticing that staff spend hours each week copying data between tools. An outside review before spending on software usually costs far less than fixing a poor choice afterwards." },
      { q: "Will you recommend only custom software?", a: "No. If an existing product fits your requirements, we will say so. Custom development is recommended when your process is a genuine differentiator or when no product fits without heavy workarounds." },
    ],
    relatedServices: ["digital-transformation", "software-architecture-consulting", "custom-software-development"],
    relatedIndustries: ["retail", "professional-services", "logistics-and-transportation"],
    relatedTech: ["dotnet", "sql-databases", "rest-apis"],
    updated: U,
  },
  {
    slug: "digital-transformation",
    category: "consulting",
    name: "Digital Transformation",
    seoTitle: "Digital Transformation Consulting for Growing Businesses | Namtap",
    description:
      "Plan and deliver digital transformation in practical phases: replace paper and spreadsheets, connect systems and give managers reliable, timely information.",
    h1: "Digital Transformation Consulting",
    summary: "Move from paper, spreadsheets and disconnected tools to connected systems, in phases that each pay for themselves.",
    definition:
      "Digital transformation is the process of redesigning how a business operates around connected software and reliable data, instead of paper, spreadsheets and manual hand-offs. Namtap plans the change in small, ordered phases and builds or integrates the systems required for each one.",
    value:
      "Transformation projects fail when they try to change everything at once. We start with the process that costs the most time or creates the most errors, deliver a working improvement, and use what we learn to shape the next phase.",
    covers: ["Process mapping", "Modernization planning", "Operational efficiency", "Change sequencing", "Implementation support"],
    problems: [
      "Daily reports assembled by hand from several sources",
      "Approvals and requests tracked through email and paper forms",
      "No single, trusted version of sales, inventory or customer data",
      "Managers of multiple locations who cannot compare performance without waiting for month-end",
    ],
    audience: ["Owner-operated businesses that have grown beyond their original tools", "Multi-location operators", "Mid-sized companies preparing for growth or a change of ownership"],
    deliverables: [
      "Map of current processes and where time is lost",
      "Target operating picture: which system owns which data",
      "Phased delivery plan with a business case for each phase",
      "Implementation of agreed phases: integrations, custom applications, dashboards",
      "Staff hand-over material written for the people who use the system",
    ],
    technologies: [".NET", "Angular", "React", "SQL databases", "REST APIs", "Workflow automation"],
    considerations: [
      "Staff adoption matters as much as software, so the people affected are involved early",
      "Existing systems are kept where they work well and connected rather than replaced",
      "Data clean-up is usually required before systems can be joined, and is planned as its own task",
    ],
    security:
      "Moving from paper to software changes who can see what. Each phase defines roles and permissions explicitly, and sensitive records such as payroll or customer details are restricted to the people who need them.",
    pricing:
      "An initial assessment is fixed-price. Delivery phases are quoted individually so you can stop, pause or re-prioritize between them.",
    faqs: [
      { q: "How long does a digital transformation project take?", a: "A first phase that removes one significant manual process typically takes weeks rather than months. The overall programme depends on how many processes and systems are involved, which is why we plan it as independent phases instead of one long project." },
      { q: "Do we have to replace our existing software?", a: "Usually not. Most businesses keep their accounting, point-of-sale or CRM systems and gain the benefit by connecting them and automating the steps in between." },
    ],
    relatedServices: ["it-consulting", "business-process-automation", "system-integration"],
    relatedIndustries: ["gas-stations-and-convenience-stores", "retail", "restaurants-and-hospitality"],
    relatedTech: ["dotnet", "sql-databases"],
    updated: U,
  },
  {
    slug: "software-architecture-consulting",
    category: "consulting",
    name: "Software Architecture Consulting",
    seoTitle: "Software Architecture Consulting & Design Reviews | Namtap",
    description:
      "Software architecture consulting: system design, architecture reviews and technical decisions for new builds and existing .NET, Angular and React applications.",
    h1: "Software Architecture Consulting",
    summary: "System design and architecture reviews so that software stays maintainable, secure and able to grow.",
    definition:
      "Software architecture consulting is the design and review of how an application is structured: its components, data model, integrations, hosting and security boundaries. Namtap provides architecture design for new systems and independent reviews of existing ones.",
    value:
      "Architecture decisions are the hardest to change later. A short design phase or review reduces the risk of performance problems, security gaps and code that only its original author can maintain.",
    covers: ["System architecture design", "Architecture and code reviews", "Technology selection", "Data modelling", "Technical due diligence"],
    problems: [
      "An application that has become slow or fragile as it has grown",
      "A new product that must support many customers or locations from day one",
      "A team unsure whether to choose a monolith, modular monolith or separate services",
      "An inherited codebase with little documentation",
    ],
    audience: ["Founders planning a SaaS product", "Technology leaders wanting an independent review", "Companies taking over software built by a previous vendor"],
    deliverables: [
      "Architecture document with diagrams of components, data flows and integrations",
      "Recorded decisions with the alternatives that were considered",
      "Review report listing risks by severity with recommended fixes",
      "Data model and API design guidelines for the development team",
    ],
    technologies: ["C#", ".NET", "ASP.NET Core", "Angular", "React", "TypeScript", "SQL databases", "REST APIs", "CI/CD pipelines"],
    considerations: [
      "The simplest architecture that meets the requirements is usually the right one",
      "Multi-tenant and multi-location requirements need to be decided before the data model is built",
      "Reviews need read access to source code, deployment configuration and, ideally, production metrics",
    ],
    security:
      "Reviews cover authentication, authorization, secret handling, input validation and data access rules. Findings are practical engineering recommendations rather than a formal penetration test.",
    pricing: "Architecture work is billed hourly from $85 per hour, or as a fixed-price review for a defined codebase.",
    faqs: [
      { q: "How do I choose a suitable software architecture?", a: "Start from the requirements that are expensive to change: number of users and tenants, data sensitivity, integration points and the size of the team that will maintain it. For most business applications a well-structured single application with a relational database is easier to build, host and maintain than a distributed design." },
      { q: "Can you review software another company built?", a: "Yes. An independent review is a common first step before taking over maintenance, and it gives you a documented list of risks and priorities regardless of who does the follow-up work." },
    ],
    relatedServices: ["custom-software-development", "application-modernization", "cloud-consulting"],
    relatedIndustries: ["professional-services", "logistics-and-transportation"],
    relatedTech: ["dotnet", "angular", "react", "sql-databases"],
    updated: U,
  },
  {
    slug: "custom-software-development",
    category: "software",
    name: "Custom Software Development",
    seoTitle: "Custom Software Development Company in Canada | Namtap",
    description:
      "Custom software development for business management systems, internal platforms, portals and dashboards, built with .NET, Angular, React and SQL databases.",
    h1: "Custom Software Development",
    summary: "Business management applications, internal platforms, portals and reporting dashboards built around how you operate.",
    definition:
      "Custom software development is the design and construction of an application for one organization's specific processes, rather than adapting the business to a generic product. Namtap builds business applications from requirements through to deployment and ongoing maintenance.",
    value:
      "Custom software is worth the investment when a process is central to how you compete or operate, and no product supports it without workarounds. You own the result, it fits your workflow, and it can change when your business does.",
    covers: ["Enterprise software development", "Custom business applications", "Internal operational platforms", "Customer and employee portals", "Reporting dashboards", "Multi-location business software"],
    problems: [
      "Critical processes running on spreadsheets that only one person understands",
      "Off-the-shelf software that needs manual steps before and after every task",
      "Several locations or departments each working in a different way",
      "Licence costs that grow with every user for features you do not use",
    ],
    audience: ["Small and mid-sized businesses replacing spreadsheets or legacy tools", "Multi-location operators", "Enterprises needing an internal application that standard products do not cover"],
    deliverables: [
      "Requirements and scope document agreed before development starts",
      "Working software delivered in regular increments you can review",
      "Role-based access for staff, managers and administrators",
      "Automated build and deployment pipeline",
      "Source code, documentation and deployment instructions handed over to you",
    ],
    technologies: ["C#", ".NET", "ASP.NET Core", "Angular", "React", "TypeScript", "SQL Server", "PostgreSQL", "REST APIs"],
    considerations: [
      "Requirements are clarified with the people who will use the system, and confirmed with clickable screens before heavy development",
      "Existing data usually has to be migrated; the quality of that data affects timeline",
      "Integrations with accounting, point-of-sale or other systems depend on those vendors providing access",
    ],
    security:
      "Applications are built with server-side validation, role-based authorization, encrypted connections and secrets kept out of source code. Scalability is designed in through a sound data model and stateless application services rather than added later.",
    pricing:
      "Cost depends on scope: the number of user roles, screens, integrations and reports. After a discovery conversation we provide a fixed-price quote for well-defined work or a time-and-materials estimate where requirements are still evolving.",
    faqs: [
      { q: "How much does custom software development cost?", a: "Cost is driven by scope rather than by a price list: how many distinct user roles and workflows there are, how many systems must be integrated, how much data must be migrated and how strict the security and reporting needs are. A focused internal tool is a much smaller investment than a multi-tenant platform. We give a written estimate after discovery, and can phase delivery to fit a budget." },
      { q: "How long does software development take?", a: "A first usable release of a focused application is commonly delivered in a few months, with further releases afterwards. Timelines lengthen with integrations, data migration and the time your team needs to review and decide." },
      { q: "Who owns the source code?", a: "You do. On completion and payment, the source code and documentation for work built specifically for you are transferred to you, as set out in the project agreement." },
    ],
    relatedServices: ["web-application-development", "software-architecture-consulting", "system-integration", "software-maintenance"],
    relatedIndustries: ["gas-stations-and-convenience-stores", "retail", "logistics-and-transportation"],
    relatedTech: ["dotnet", "angular", "react", "sql-databases"],
    updated: U,
  },
  {
    slug: "web-application-development",
    category: "software",
    name: "Web Application, SaaS & MVP Development",
    seoTitle: "Web Application, SaaS & MVP Development Services | Namtap",
    description:
      "Full-stack web application development for SaaS products, MVPs and customer portals using Angular, React, TypeScript and ASP.NET Core.",
    h1: "Web Application, SaaS & MVP Development",
    summary: "Full-stack web applications, SaaS platforms and first-release MVPs for startups and established businesses.",
    definition:
      "A web application is software used through a browser, such as a customer portal, a booking system or a subscription (SaaS) product. Namtap provides full-stack development: the user interface, the server-side application, the database and the deployment pipeline.",
    value:
      "For a startup, the goal is to put a reliable first version in front of real users without building features nobody has asked for. For an established business, it is to give customers or staff a fast, secure tool that works on any device.",
    covers: ["Full-stack development", "SaaS development", "MVP development", "Software product development", "Customer portals", "Administrative platforms"],
    problems: [
      "A product idea that needs a first version to test with customers or investors",
      "Customers asking for self-service instead of phone calls and email",
      "A desktop or spreadsheet-based tool that must become accessible from anywhere",
      "A prototype that worked for ten users and struggles with a thousand",
    ],
    audience: ["Startup founders", "Product owners in established companies", "Service businesses adding a customer-facing portal"],
    deliverables: [
      "Scoped feature list separating the first release from later ideas",
      "Responsive user interface that works on phone, tablet and desktop",
      "Secure sign-in, user roles and account management",
      "REST API and database",
      "Staging and production environments with automated deployment",
    ],
    technologies: ["Angular", "React", "TypeScript", "JavaScript", "ASP.NET Core", "C#", "PostgreSQL", "SQL Server", "REST APIs", "Git", "CI/CD pipelines"],
    considerations: [
      "An MVP should be small but not disposable: the data model and security are built properly from the start",
      "Subscription products need decisions on tenancy, billing and onboarding early",
      "Third-party services (payments, email, maps) carry their own costs and terms",
    ],
    security:
      "Authentication, authorization and data isolation between customers are designed before features are built. The application is structured so capacity can be increased without a rewrite.",
    pricing: "MVPs are usually quoted at a fixed price against an agreed feature list. Continued product development is typically time-and-materials or a monthly retainer.",
    faqs: [
      { q: "How should a startup approach MVP development?", a: "Define the one problem the product must solve, list the smallest set of features that proves it, and release that to real users. Keep the technical foundation sound, particularly the data model and sign-in, because those are costly to redo, and postpone everything that is not needed to learn from the first users." },
      { q: "Angular or React for a business application?", a: "Both are mature. Angular provides more structure out of the box and suits large, form-heavy internal applications maintained by a team. React is lighter and flexible, and suits products with highly custom interfaces. We work with both and recommend based on the application and the team that will maintain it." },
    ],
    relatedServices: ["custom-software-development", "api-development", "cloud-consulting", "dedicated-development-teams"],
    relatedIndustries: ["professional-services", "real-estate", "healthcare"],
    relatedTech: ["angular", "react", "typescript", "dotnet"],
    updated: U,
  },
  {
    slug: "application-modernization",
    category: "software",
    name: "Application & Legacy System Modernization",
    seoTitle: "Legacy Application Modernization Services (.NET) | Namtap",
    description:
      "Modernize legacy applications step by step: upgrade older .NET systems, replace outdated front ends and move to supportable hosting without stopping the business.",
    h1: "Application & Legacy System Modernization",
    summary: "Upgrade ageing applications to supported, maintainable technology without a risky big-bang rewrite.",
    definition:
      "Application modernization is the process of bringing existing software onto current, supported technology while keeping the business rules it encodes. It can range from upgrading a framework version to progressively replacing a legacy system one module at a time.",
    value:
      "Legacy systems often work, which is why they are still in use, but they become expensive to change, hard to secure and difficult to hire for. Modernizing in stages protects the investment while removing the risk.",
    covers: ["Legacy system modernization", ".NET Framework to modern .NET upgrades", "Front-end replacement", "Database upgrades", "Infrastructure modernization"],
    problems: [
      "Software running on unsupported frameworks or operating systems",
      "A system only one developer understands",
      "Changes that take weeks because nobody is confident what else will break",
      "A desktop-only application that staff now need on the web or on mobile devices",
    ],
    audience: ["Mid-sized and enterprise organizations with long-lived internal systems", "Companies that have lost the original developers of a key application"],
    deliverables: [
      "Assessment of the existing code, data and dependencies",
      "Modernization plan comparing upgrade, re-platform and rebuild options",
      "Incremental migration with the old and new systems running side by side where needed",
      "Automated tests around critical business rules before they are changed",
      "Updated documentation and deployment pipeline",
    ],
    technologies: ["C#", ".NET", "ASP.NET Core", "Angular", "React", "SQL Server", "REST APIs", "CI/CD pipelines"],
    considerations: [
      "Undocumented business rules live in old code; they must be identified before anything is replaced",
      "Data migration needs rehearsal and a rollback plan",
      "Users should see continuity: modernization is scheduled around busy periods",
    ],
    security:
      "Modernization removes unsupported components that no longer receive security fixes and replaces outdated authentication with current standards.",
    pricing: "The assessment is fixed-price. Modernization work is estimated per stage, so each stage has its own budget and decision point.",
    faqs: [
      { q: "What is enterprise application modernization?", a: "It is the planned upgrade of business-critical software to current technology and architecture, so that it remains secure, supportable and adaptable, while preserving the processes and data the organization relies on." },
      { q: "Should we rewrite or upgrade?", a: "Upgrade when the structure of the application is sound and the problem is mainly outdated technology. Rebuild a module when its design blocks the changes the business needs. A full rewrite is rarely the lowest-risk option; replacing one area at a time usually is." },
    ],
    relatedServices: ["software-architecture-consulting", "custom-software-development", "cloud-consulting", "database-development"],
    relatedIndustries: ["logistics-and-transportation", "professional-services", "retail"],
    relatedTech: ["dotnet", "angular", "sql-databases", "ci-cd"],
    updated: U,
  },
  {
    slug: "ai-integration",
    category: "ai",
    name: "AI Consulting & Integration",
    seoTitle: "AI Consulting & AI Integration for Business Software | Namtap",
    description:
      "AI consulting and integration: add assistants, document processing and intelligent search to existing software, with attention to privacy, accuracy and human review.",
    h1: "AI Consulting & Integration",
    summary: "Identify where AI is genuinely useful and integrate it into your existing software and workflows responsibly.",
    definition:
      "AI integration means adding capabilities such as language understanding, document extraction, summarization or question answering to software a business already uses. Namtap helps decide where AI is worth applying and builds the integration, including the checks that keep people in control of the results.",
    value:
      "The practical benefit of AI for most businesses is time: drafting replies, extracting data from documents, answering routine questions from an internal knowledge base. The risk is acting on wrong output. We design for both.",
    covers: ["AI consulting", "AI chatbot and assistant development", "AI-powered knowledge retrieval", "Document processing and data extraction", "AI features inside existing applications", "Decision-support tools"],
    problems: [
      "Staff answering the same customer or employee questions repeatedly",
      "Invoices, forms or reports that are read and re-typed by hand",
      "Knowledge spread across documents that nobody can search effectively",
      "Interest in AI without a clear idea of where it would pay off",
    ],
    audience: ["Businesses with repetitive document or enquiry handling", "Software teams adding AI features to an existing product", "Leaders who want an informed, vendor-neutral view before investing"],
    deliverables: [
      "Short-list of AI use cases ranked by value, feasibility and risk",
      "Proof of concept on your own sample data",
      "Production integration with your application through APIs",
      "Human review steps, logging and fallbacks for uncertain results",
      "Guidance for staff on appropriate use",
    ],
    technologies: ["OpenAI API integrations", "REST APIs", ".NET", "TypeScript", "SQL databases"],
    considerations: [
      "Language models can produce confident but incorrect answers, so outputs that affect money, customers or compliance need human review",
      "Results depend on the quality and accessibility of your own data",
      "Model providers charge per use and change their models over time, so integrations need monitoring and maintenance",
    ],
    security:
      "Before any data is sent to an AI provider we confirm what is being shared, where it is processed and how the provider uses it. Sensitive fields can be removed or masked, and access to AI features follows the same permissions as the rest of the application.",
    pricing: "AI work is custom-priced. A small discovery and proof-of-concept phase comes first so the investment in a full build is based on evidence.",
    faqs: [
      { q: "How can AI be integrated into existing software?", a: "Most integrations call an AI model through an API from the existing application: the application sends relevant text or documents, receives a structured result, and presents it to the user for review or uses it to pre-fill a step. The existing system keeps its data, permissions and audit trail." },
      { q: "What should a business know before implementing AI?", a: "Know which task you are improving and how you will measure it, what data will be shared with a provider, who checks the output, and what happens when the model is wrong or unavailable. Start with a narrow, low-risk task." },
      { q: "Can AI fully automate a process?", a: "Some narrow steps can run unattended, but we do not recommend removing human oversight from decisions with financial, legal or customer impact. The most reliable designs use AI to prepare work for a person to approve." },
    ],
    relatedServices: ["business-process-automation", "api-development", "it-consulting"],
    relatedIndustries: ["professional-services", "healthcare", "real-estate"],
    relatedTech: ["rest-apis", "dotnet", "typescript"],
    updated: U,
  },
  {
    slug: "business-process-automation",
    category: "ai",
    name: "Business Process & Workflow Automation",
    seoTitle: "Business Process Automation & Workflow Automation | Namtap",
    description:
      "Automate repetitive administrative work: approvals, data entry, reporting and CRM workflows, connected to the systems your business already uses.",
    h1: "Business Process & Workflow Automation",
    summary: "Remove repetitive data entry, manual reports and email-based approvals with automation built around your systems.",
    definition:
      "Business process automation uses software to carry out repeatable steps, such as moving data between systems, routing approvals or producing reports, that people currently do by hand. Namtap analyses the process, then builds the automation with integrations, scheduled jobs and purpose-built screens.",
    value:
      "Automation reduces the hours spent on routine administration and, just as importantly, the errors that come from re-typing. Staff keep the judgement calls; software handles the copying, checking and reminding.",
    covers: ["Workflow automation", "Reporting automation", "Intelligent reporting dashboards", "CRM workflows", "Document processing automation", "Scheduled data synchronization"],
    problems: [
      "Daily or weekly reports compiled manually from exports",
      "Timesheets, expenses or purchase requests approved through email chains",
      "The same customer or product data typed into two or three systems",
      "Tasks that are forgotten because they depend on someone remembering",
    ],
    audience: ["Owner-managed businesses with a small administrative team", "Multi-location operators consolidating data", "Departments in larger companies with a backlog of manual processes"],
    deliverables: [
      "Process map showing current steps, time spent and failure points",
      "Automated workflow with clear rules, notifications and exception handling",
      "Dashboards or scheduled reports that replace manual compilation",
      "Audit trail of what the automation did and when",
    ],
    technologies: [".NET", "REST APIs", "SQL databases", "Scheduled jobs", "Angular", "React"],
    considerations: [
      "A process should be simplified before it is automated; automating a confusing process preserves the confusion",
      "Exceptions need an owner: the automation must hand unusual cases to a person",
      "Automation depends on the systems involved offering an API, export or database access",
    ],
    security: "Automations run with their own limited-permission accounts, log their actions and never store credentials in code.",
    pricing: "Automation projects are custom-priced after a review of the process. Small, well-defined automations can be delivered at a fixed price.",
    faqs: [
      { q: "What are the benefits of business automation?", a: "Fewer hours spent on repetitive work, fewer data-entry errors, faster turnaround for customers and staff, and information that is available daily instead of at month-end. The size of the benefit depends on how often the process runs and how much manual effort it takes today." },
      { q: "Which processes should be automated first?", a: "Choose a process that is frequent, rule-based, time-consuming and stable. Reporting, data transfer between systems and standard approvals are common first candidates." },
    ],
    relatedServices: ["ai-integration", "system-integration", "digital-transformation"],
    relatedIndustries: ["gas-stations-and-convenience-stores", "retail", "restaurants-and-hospitality"],
    relatedTech: ["dotnet", "rest-apis", "sql-databases"],
    updated: U,
  },
  {
    slug: "cloud-consulting",
    category: "cloud",
    name: "Cloud Consulting & DevOps",
    seoTitle: "Cloud Consulting, Migration & DevOps Services | Namtap",
    description:
      "Cloud consulting and DevOps: hosting architecture, migration planning, CI/CD pipelines, environments and monitoring for reliable business applications.",
    h1: "Cloud Consulting, Migration & DevOps",
    summary: "Hosting architecture, migration planning and automated deployment pipelines for reliable, cost-aware applications.",
    definition:
      "Cloud consulting covers where and how applications are hosted; DevOps covers how changes are built, tested and released. Namtap designs hosting architecture, plans migrations from on-premise or older hosting, and sets up automated pipelines so releases are routine rather than risky.",
    value:
      "Well-run hosting and deployment are invisible: releases happen without downtime, problems are detected before customers report them, and monthly costs are understood.",
    covers: ["Cloud architecture", "Cloud migration planning", "CI/CD pipelines", "Environment management", "Application hosting", "Monitoring", "Infrastructure modernization"],
    problems: [
      "Deployments done by hand, late at night, by one person",
      "A server in the office that the business depends on",
      "No separate test environment, so changes are tried on live data",
      "Cloud bills that are higher than expected and hard to explain",
    ],
    audience: ["Businesses moving an application off an on-premise server", "Software teams without a dedicated DevOps engineer", "Companies preparing an application for growth"],
    deliverables: [
      "Hosting architecture recommendation with estimated running costs",
      "Migration plan including data transfer, cut-over and rollback",
      "Automated build, test and deployment pipeline from your Git repository",
      "Separate development, staging and production environments",
      "Monitoring, alerting and backup configuration",
    ],
    technologies: ["Git", "CI/CD pipelines", "GitHub Actions", "Managed cloud hosting", "SQL databases"],
    considerations: [
      "The right hosting depends on the application: many business systems run best on simple managed services",
      "Migration requires an inventory of everything the old environment did, including scheduled tasks and file shares",
      "Hosting accounts are created in your name so you keep ownership and billing control",
    ],
    security:
      "Environments are separated, access is granted per person with the minimum permissions required, secrets are stored in the platform's secret manager and backups are tested by restoring them.",
    pricing: "Assessments and pipeline set-up are usually fixed-price. Ongoing environment management can be included in a monthly support plan. Cloud provider fees are billed to you directly by the provider.",
    faqs: [
      { q: "How should a business prepare for cloud migration?", a: "List every application, database, scheduled job and integration in the current environment, decide what moves as-is and what should be retired, agree an acceptable cut-over window, and rehearse the data transfer before the real move." },
      { q: "Is Namtap a certified partner of a cloud provider?", a: "Namtap provides engineering services on cloud platforms and does not claim a formal partner or certification status with any provider. We recommend hosting based on your application's needs." },
    ],
    relatedServices: ["database-development", "application-modernization", "software-maintenance"],
    relatedIndustries: ["professional-services", "logistics-and-transportation"],
    relatedTech: ["ci-cd", "sql-databases", "dotnet"],
    updated: U,
  },
  {
    slug: "database-development",
    category: "cloud",
    name: "Database Design & Development",
    seoTitle: "Database Design & SQL Development Services | Namtap",
    description:
      "Database design, SQL development, performance tuning and reporting databases on SQL Server and PostgreSQL for dependable business data.",
    h1: "Database Design & Development",
    summary: "Well-structured SQL databases, performance tuning and reporting data models that the rest of your software can rely on.",
    definition:
      "Database development is the design of how business data is structured, stored, secured and queried. Namtap designs relational databases, improves slow or unreliable ones, and builds the reporting layers that turn transactions into management information.",
    value:
      "Almost every software problem that is hard to fix later, from inconsistent reports to slow screens, traces back to the data model. Getting it right makes everything built on top simpler.",
    covers: ["Database architecture", "SQL development", "Query performance tuning", "Data migration", "Reporting databases"],
    problems: [
      "Reports from different systems that never agree",
      "Screens and reports that get slower every month",
      "Duplicate customers, products or vendors",
      "Business data held in spreadsheets with no access control or history",
    ],
    audience: ["Businesses moving from spreadsheets to a proper database", "Teams with a slow or inconsistent existing database", "Multi-location operators consolidating data"],
    deliverables: [
      "Data model with documented tables, relationships and rules",
      "Migration scripts and cleaned, imported data",
      "Indexed, tuned queries for critical screens and reports",
      "Backup, restore and access-control configuration",
    ],
    technologies: ["SQL", "Microsoft SQL Server", "PostgreSQL", "Supabase"],
    considerations: [
      "Naming and structure standards are agreed first so the database stays understandable",
      "Historical data often needs cleaning before migration",
      "Reporting workloads may need separate structures from day-to-day transactions",
    ],
    security: "Access is controlled per role, sensitive columns are restricted, and row-level rules are used where different users must see different records.",
    pricing: "Tuning and review work is billed hourly from $85 per hour. New database design is quoted as part of the application or as a fixed-price piece of work.",
    faqs: [
      { q: "SQL Server or PostgreSQL?", a: "Both are robust relational databases. SQL Server fits naturally in organizations already using Microsoft technology and .NET. PostgreSQL is open source with no licence cost and is widely supported by cloud platforms. The choice usually follows your existing stack and hosting." },
      { q: "Can you fix a slow database without rebuilding the application?", a: "Often, yes. Many performance problems are resolved through indexing, query changes and archiving old data, without altering the application's behaviour." },
    ],
    relatedServices: ["cloud-consulting", "custom-software-development", "system-integration"],
    relatedIndustries: ["retail", "gas-stations-and-convenience-stores"],
    relatedTech: ["sql-databases", "dotnet"],
    updated: U,
  },
  {
    slug: "api-development",
    category: "integration",
    name: "API Development & Integration",
    seoTitle: "API Development & API Integration Services | Namtap",
    description:
      "REST API development and API integration services: build secure, documented APIs and connect your applications to third-party platforms.",
    h1: "API Development & Integration",
    summary: "Secure, documented REST APIs and reliable connections to the third-party platforms your business depends on.",
    definition:
      "An API (application programming interface) is the controlled way one software system exchanges data with another. Namtap designs and builds REST APIs for your own applications and integrates your systems with APIs provided by other vendors.",
    value:
      "APIs let systems share data automatically and let you add a mobile app, partner connection or new front end later without rebuilding the core application.",
    covers: ["Custom REST API development", "Third-party API integration", "API security", "API documentation", "Webhooks"],
    problems: [
      "A partner or customer asking for a system-to-system connection",
      "An application whose data is locked inside its own screens",
      "Integrations that fail silently and are discovered days later",
    ],
    audience: ["Software teams needing back-end capacity", "Businesses connecting their system to a vendor's platform", "Product companies exposing an API to their own customers"],
    deliverables: [
      "API design agreed before implementation",
      "Implemented, tested endpoints with authentication and input validation",
      "Reference documentation for developers",
      "Error handling, retries and logging for integrations",
    ],
    technologies: ["REST APIs", "ASP.NET Core", "C#", "TypeScript", "JSON", "OAuth 2.0"],
    considerations: [
      "Third-party APIs have rate limits, costs and terms that shape the design",
      "Versioning is planned from the start so future changes do not break existing consumers",
      "Some vendors require an approval or partner agreement before granting API access",
    ],
    security: "Every endpoint validates its input on the server, authenticates the caller and returns only the data that caller is entitled to. Keys and tokens are stored as server-side secrets.",
    pricing: "Quoted per integration or API after reviewing the systems involved and their documentation.",
    faqs: [
      { q: "Can Namtap work with our existing software systems?", a: "In most cases, yes. If your systems provide an API, a database connection or structured exports, we can integrate with them. Where a vendor restricts access, integration depends on their documentation and approval, and we confirm that before quoting." },
      { q: "How do businesses securely integrate third-party software?", a: "Use the vendor's official API with its recommended authentication, grant the integration the minimum permissions it needs, keep credentials in a secret store, validate all incoming data and log every exchange so problems can be traced." },
    ],
    relatedServices: ["system-integration", "web-application-development", "business-process-automation"],
    relatedIndustries: ["retail", "logistics-and-transportation", "real-estate"],
    relatedTech: ["rest-apis", "dotnet", "typescript"],
    updated: U,
  },
  {
    slug: "system-integration",
    category: "integration",
    name: "System, CRM & ERP Integration",
    seoTitle: "System Integration, CRM & ERP Integration Consulting | Namtap",
    description:
      "System integration consulting: connect CRM, ERP, accounting, ecommerce, point-of-sale and back-office software so data is entered once and reported consistently.",
    h1: "System, CRM & ERP Integration",
    summary: "Connect CRM, ERP, accounting, ecommerce and back-office systems so information is entered once and trusted everywhere.",
    definition:
      "System integration is the work of making separate software products exchange data automatically and consistently. Namtap plans which system owns each piece of information and builds the connections between your CRM, ERP, accounting, ecommerce, point-of-sale and reporting tools.",
    value:
      "Integrated systems reduce duplicate data entry, keep records consistent between departments and make consolidated reporting possible without manual reconciliation.",
    covers: ["CRM integration", "ERP integration", "Third-party software integration", "Data integration and synchronization", "Financial system integrations", "Ecommerce and vendor integrations"],
    problems: [
      "Orders, invoices or customers entered separately in two systems",
      "Month-end spent reconciling numbers that should already match",
      "Each location or department exporting spreadsheets for head office",
      "A new system that must work with the ones already in place",
    ],
    audience: ["Mid-sized businesses running several specialized systems", "Multi-location retail and service operators", "Enterprises adding a new platform to an existing landscape"],
    deliverables: [
      "Integration map: systems, data owned by each, direction and frequency of exchange",
      "Implemented integrations with monitoring and alerts on failure",
      "Data matching rules for customers, products and accounts",
      "Consolidated reporting data set where required",
    ],
    technologies: ["REST APIs", ".NET", "SQL databases", "Scheduled jobs", "Secure file transfer"],
    considerations: [
      "The systems Namtap can integrate are those that provide an API, database access or reliable import and export; this is confirmed system by system during discovery",
      "Proprietary vendors may require their own approval or licence for integration",
      "Agreeing which system is the source of truth for each data type prevents conflicts",
    ],
    security: "Integrations use dedicated service accounts with limited permissions, encrypted connections and logged transfers. Personal and financial data is only moved where there is a business need.",
    pricing: "Quoted per integration after a review of each system's integration options.",
    faqs: [
      { q: "How do CRM and ERP integrations work?", a: "An integration reads records from one system through its API or database when they change or on a schedule, transforms them into the format the other system expects, writes them there, and records the result. Rules decide which system wins when both have changed the same record." },
      { q: "How do I integrate multiple business software systems?", a: "Start by listing the systems and the data each holds, decide the owner of each data type, then connect them in order of business value. Avoid point-to-point connections multiplying without a plan; a simple central integration layer is easier to maintain." },
    ],
    relatedServices: ["api-development", "business-process-automation", "database-development"],
    relatedIndustries: ["gas-stations-and-convenience-stores", "retail", "logistics-and-transportation"],
    relatedTech: ["rest-apis", "sql-databases", "dotnet"],
    updated: U,
  },
  {
    slug: "website-development",
    category: "web",
    name: "Website & Ecommerce Development",
    seoTitle: "Business Website & Ecommerce Development Services | Namtap",
    description:
      "Corporate websites, ecommerce stores, landing pages and website redesigns that load fast, rank well and connect to your business systems. From $1,500.",
    h1: "Website & Ecommerce Development",
    summary: "Corporate websites, ecommerce stores and redesigns that are fast, accessible and connected to the rest of your systems.",
    definition:
      "Website development is the design and build of a company's public web presence: its corporate site, online store or campaign landing pages. Namtap builds websites as part of a wider technology offering, so they connect cleanly to enquiry handling, inventory, booking or other systems behind them.",
    value:
      "A business website has a job: to be found, to explain clearly what you offer and to turn visitors into enquiries or orders. We build for speed, clarity and measurable results rather than decoration.",
    covers: ["Corporate website development", "Ecommerce development", "Landing pages", "Responsive web design", "Website redesign"],
    problems: [
      "An outdated site that is hard to use on a phone",
      "Enquiry forms that do not reliably reach anyone",
      "A site that is slow or invisible in search results",
      "An online store disconnected from inventory or accounting",
    ],
    audience: ["Small and mid-sized businesses", "Retailers moving online", "Established companies refreshing their corporate presence"],
    deliverables: [
      "Site structure and page content plan",
      "Responsive design consistent with your brand",
      "Working enquiry or checkout flow, tested end to end",
      "Search-ready pages: metadata, structured data, sitemap",
      "Training or documentation for updating content",
    ],
    technologies: ["React", "TypeScript", "HTML and CSS", "Ecommerce platforms", "Supabase"],
    considerations: [
      "Content, especially real photographs and accurate service descriptions, is the most common cause of delay; we agree who provides it up front",
      "Existing page addresses are redirected so search visibility is not lost in a redesign",
      "Ecommerce needs decisions on payments, tax, shipping and returns",
    ],
    security: "Sites are served over HTTPS, forms are validated on the server and protected against spam, and customer data is stored with restricted access.",
    pricing: "Website projects start at $1,500. Ecommerce and sites with custom functionality are quoted after a short discovery conversation.",
    faqs: [
      { q: "How long does a business website take?", a: "A straightforward corporate website usually takes a few weeks once content is available. Ecommerce and sites with integrations take longer, mainly depending on the catalogue and the systems to be connected." },
      { q: "Can you redesign our site without losing search rankings?", a: "A redesign carries some risk, which we manage by keeping or redirecting existing addresses, preserving the content that already performs and checking indexing after launch. No one can guarantee rankings." },
    ],
    relatedServices: ["technical-seo", "software-maintenance", "api-development"],
    relatedIndustries: ["restaurants-and-hospitality", "real-estate", "retail"],
    relatedTech: ["react", "typescript"],
    updated: U,
  },
  {
    slug: "technical-seo",
    category: "web",
    name: "Technical SEO, Local SEO & AI Search Optimization",
    seoTitle: "Technical SEO, Local SEO & AI Search Optimization | Namtap",
    description:
      "Technical SEO audits, local SEO, website performance optimization and AI search readiness so customers and answer engines can find and understand your business.",
    h1: "Technical SEO, Local SEO & AI Search Optimization",
    summary: "Make your website crawlable, fast and clearly understood by search engines and AI answer engines.",
    definition:
      "Technical SEO is the engineering side of search visibility: making sure search engines and AI assistants can reach, render and correctly interpret your pages. Namtap audits and fixes crawlability, page speed, structured data and local business signals.",
    value:
      "Good content cannot rank if it cannot be crawled or loads slowly. Fixing the technical foundation makes every other marketing effort more effective. We do not promise rankings; we remove the obstacles to earning them.",
    covers: ["Technical SEO audits", "Local SEO and Google Business Profile optimization", "Website performance optimization", "Structured data", "AI search (answer engine) readiness"],
    problems: [
      "Pages that exist but do not appear in search results",
      "Slow loading, especially on mobile",
      "A business that does not show up for searches in its own city",
      "AI assistants describing the company inaccurately or not at all",
    ],
    audience: ["Local service businesses", "Companies with an existing site that underperforms", "Organizations relaunching or migrating a website"],
    deliverables: [
      "Audit report with findings ranked by impact",
      "Fixes to metadata, canonical addresses, sitemap and robots rules",
      "Page speed improvements measured before and after",
      "Structured data for the organization, services and FAQs",
      "Search Console and Bing Webmaster Tools set-up guidance",
    ],
    technologies: ["Google Search Console", "Bing Webmaster Tools", "Schema.org structured data", "Core Web Vitals"],
    considerations: [
      "Search results change over weeks and months, not days",
      "Local visibility depends on consistent business details across the web and genuine customer reviews",
      "AI answer engines draw on the same clear, factual, crawlable content that benefits traditional search",
    ],
    security: "SEO work never involves hidden text, purchased links or content shown only to crawlers. These practices risk penalties and are not used.",
    pricing: "Monthly SEO plans start at $750. One-off technical audits are quoted separately.",
    faqs: [
      { q: "Can you guarantee first-page rankings?", a: "No, and no reputable provider can. Rankings are decided by search engines and change constantly. We commit to specific, measurable technical improvements and report the actual results." },
      { q: "What is AI search optimization?", a: "It is making your company's information easy for AI-powered search tools to retrieve and cite: clear factual descriptions of what you do and for whom, direct answers to common questions, structured data and pages that can be read without running scripts." },
    ],
    relatedServices: ["website-development", "software-maintenance"],
    relatedIndustries: ["restaurants-and-hospitality", "real-estate", "professional-services"],
    relatedTech: ["react", "typescript"],
    updated: U,
  },
  {
    slug: "software-maintenance",
    category: "support",
    name: "Software Maintenance & Application Support",
    seoTitle: "Software Maintenance & Application Support Services | Namtap",
    description:
      "Ongoing software maintenance and application support: updates, bug fixes, security patches, hosting management and small enhancements on flexible monthly plans.",
    h1: "Software Maintenance & Application Support",
    summary: "Keep websites and applications secure, up to date and improving with flexible monthly support.",
    definition:
      "Software maintenance is the continuing work of keeping an application secure, compatible and useful after launch: applying updates, fixing defects, monitoring performance and making small improvements. Namtap supports software it has built and, after a review, software built by others.",
    value: "Software that is not maintained gradually becomes insecure and expensive to change. A steady, modest maintenance effort avoids emergency fixes and large catch-up projects.",
    covers: ["Website maintenance", "Application support", "Technical support", "Security updates", "Hosting management", "Performance monitoring"],
    problems: [
      "No one to call when a business-critical application has a problem",
      "Dependencies and frameworks years out of date",
      "Small change requests that never get done",
      "A previous developer who is no longer available",
    ],
    audience: ["Businesses relying on custom software without an in-house developer", "Companies whose original vendor has moved on", "Namtap clients after project delivery"],
    deliverables: [
      "Onboarding review of the code, hosting and known issues",
      "Regular dependency and security updates",
      "Defect fixes and agreed small enhancements",
      "Backups and monitoring checks",
      "Monthly summary of work done",
    ],
    technologies: [".NET", "Angular", "React", "TypeScript", "SQL databases", "CI/CD pipelines"],
    considerations: [
      "Support hours, response expectations and what counts as an enhancement are defined in the support agreement",
      "Support is provided during agreed business hours; round-the-clock coverage and formal service-level agreements are not offered as standard",
      "Taking over third-party software starts with a paid review so that we understand what we are supporting",
    ],
    security: "Security patches are prioritized. Access to your systems is individual, limited and removed when no longer required.",
    pricing: "Flexible monthly plans sized to the application, or hourly support from $85 per hour.",
    faqs: [
      { q: "Do you provide ongoing support after a project?", a: "Yes. Most clients continue on a monthly plan covering updates, fixes and small improvements. The scope and response expectations are written into the support agreement." },
      { q: "Will you support software you did not build?", a: "Yes, after an onboarding review of the code and hosting so that both sides understand its condition and risks." },
    ],
    relatedServices: ["dedicated-development-teams", "cloud-consulting", "application-modernization"],
    relatedIndustries: ["retail", "professional-services"],
    relatedTech: ["dotnet", "angular", "react", "ci-cd"],
    updated: U,
  },
  {
    slug: "dedicated-development-teams",
    category: "support",
    name: "Dedicated Developers & Staff Augmentation",
    seoTitle: "Hire Dedicated .NET & Angular Developers | Staff Augmentation | Namtap",
    description:
      "Hire dedicated software developers experienced in .NET, C#, Angular, React and SQL to extend your in-house team on a monthly or long-term basis.",
    h1: "Dedicated Developers & IT Staff Augmentation",
    summary: "Add experienced .NET, Angular and React developers to your own team for a project or on a continuing basis.",
    definition:
      "Staff augmentation places external developers inside your team, working to your priorities, tools and processes, without the time and commitment of hiring. Namtap provides developers experienced in C#, .NET, Angular, React, TypeScript and SQL for dedicated engagements.",
    value: "You add capacity or a missing skill quickly, keep direction of the work, and can scale the engagement up or down as the roadmap changes.",
    covers: ["Dedicated development teams", "IT staff augmentation", "Hire software developers", "Hire .NET developers", "Hire Angular developers"],
    problems: [
      "A roadmap larger than the current team can deliver",
      "A specific skill gap, such as Angular front-end or .NET back-end work",
      "Hiring that is taking months",
      "A key developer leaving mid-project",
    ],
    audience: ["Software companies and product teams", "Enterprise IT departments", "Agencies needing engineering capacity"],
    deliverables: [
      "Developers matched to your technology stack",
      "Participation in your planning, stand-ups and code reviews",
      "Work delivered in your repositories under your standards",
      "Regular reporting of time and progress",
    ],
    technologies: ["C#", ".NET", "ASP.NET Core", "Angular", "React", "TypeScript", "JavaScript", "SQL", "Git"],
    considerations: [
      "You direct priorities; Namtap is responsible for the developers' availability and professional standards",
      "Availability and start dates depend on current capacity and are confirmed before an agreement is signed",
      "All work product belongs to you under the engagement agreement",
    ],
    security: "Developers work within your access policies and tooling, under confidentiality terms, and access is revoked at the end of the engagement.",
    pricing: "Dedicated engagements are billed monthly or hourly. Rates depend on role and commitment and are provided on request.",
    faqs: [
      { q: "Should a company hire developers or outsource a project?", a: "Outsource a project when the outcome can be clearly specified and you do not want to manage the work day to day. Add dedicated developers when you have technical leadership and an evolving roadmap but lack capacity. Hire permanently when the need is long-term and core to your business." },
      { q: "What is the difference between a dedicated team and a fixed-price project?", a: "In a fixed-price project the vendor commits to delivering an agreed scope for an agreed price. With a dedicated team you pay for capacity and decide what it works on, which suits changing priorities." },
    ],
    relatedServices: ["software-maintenance", "custom-software-development", "web-application-development"],
    relatedIndustries: ["professional-services"],
    relatedTech: ["dotnet", "angular", "react", "typescript"],
    updated: U,
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
