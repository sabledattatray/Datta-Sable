import { BarChart3, Code2, Database, Workflow, Sheet, Compass } from 'lucide-react';

export const consultingServices = [
  { title: 'Web development & business applications', description: 'Give your business a digital home, or build the application your next stage needs.', capabilities: ['Business websites & e-commerce', 'SaaS MVPs, portals & admin systems', 'CRM, HRMS & custom workflows'], technology: 'Next.js · React · TypeScript · PostgreSQL', href: '/services/web-solutions', cta: 'Explore web development', icon: Code2 },
  { title: 'Business intelligence & analytics', description: 'Bring your performance into focus with reporting built around the decisions you make.', capabilities: ['Power BI dashboards & executive reporting', 'Semantic models & DAX optimization', 'Financial, operational & KPI reporting'], technology: 'Power BI · DAX · SQL · Tableau', href: '/services/dashboards', cta: 'Explore BI solutions', icon: BarChart3 },
  { title: 'Microsoft Fabric & data engineering', description: 'Connect fragmented data to a reliable foundation for analytics and reporting.', capabilities: ['Lakehouse, warehouse & OneLake design', 'ETL pipelines & data integration', 'Capacity planning & performance reviews'], technology: 'Microsoft Fabric · SQL Server · Python', href: '/services/consulting', cta: 'Explore data solutions', icon: Database },
  { title: 'AI & business automation', description: 'Turn repetitive tasks into connected workflows, with human review where it matters.', capabilities: ['Workflow orchestration & API integrations', 'Document processing & data extraction', 'AI-assisted tools & intelligent reporting'], technology: 'n8n · APIs · Python · AI integrations', href: '/services/automation', cta: 'Explore automation', icon: Workflow },
  { title: 'Excel & MIS automation', description: 'Move beyond copy-paste reporting to consistent, repeatable business information.', capabilities: ['Power Query & folder-based ingestion', 'Reconciliation & operational MIS', 'Excel-to-web reporting workflows'], technology: 'Advanced Excel · Power Query · SQL', href: '/contact?project=Excel%20Automation', cta: 'Discuss Excel automation', icon: Sheet },
  { title: 'Technical consulting', description: 'Get a practical plan for your next system, technical decision or ongoing engineering need.', capabilities: ['Project discovery & solution architecture', 'Technical audits & modernization', 'Deployment planning & engineering support'], technology: 'Business context first. Technology second.', href: '/services/consulting', cta: 'Discuss your requirements', icon: Compass },
] as const;

export const businessSolutions = [
  ['Logistics & operations', 'Shipment visibility, delivery performance, workforce and vendor reporting.'],
  ['Financial services', 'Portfolio monitoring, collections, risk analysis and management reporting.'],
  ['Startups & SaaS', 'MVPs, customer portals, subscription applications and admin workflows.'],
  ['Recruitment & HR', 'Applicant workflows, employee portals, HR systems and people analytics.'],
  ['Small & medium businesses', 'Professional websites, customer management and Excel automation.'],
  ['Agencies & technology partners', 'Development collaboration, BI implementation and ongoing technical support.'],
] as const;

export const deliverySteps = [
  ['Discover', 'Understand your business, existing systems, priorities and expected outcomes.'],
  ['Plan', 'Agree the scope, architecture, milestones, costs and responsibilities.'],
  ['Design', 'Work through the user experience, interface direction and data models.'],
  ['Build & validate', 'Develop, test functionality, reconcile data and review progress together.'],
  ['Launch & support', 'Deploy, document and hand over, with ongoing support where agreed.'],
] as const;

export const engagements = [
  { title: 'Fixed-scope projects', description: 'A clear outcome, a defined brief and an agreed delivery plan.', examples: 'Business websites · Dashboards · Automation · MVPs', price: 'Custom quotation based on approved scope.', cta: 'Request a quote', project: 'Technical Consulting' },
  { title: 'Freelance & remote contracts', description: 'Hands-on engineering for your project or an existing delivery team.', examples: 'Power BI · Microsoft Fabric · Full-stack · Data engineering', price: 'Hourly, daily or monthly, based on requirements.', cta: 'Discuss a contract', project: 'Remote Contract' },
  { title: 'Technology partnership', description: 'A direct, ongoing collaboration as your business and systems evolve.', examples: 'Maintenance · Improvements · Reporting · Technical support', price: 'A tailored retainer or support agreement.', cta: 'Explore a partnership', project: 'Technical Consulting' },
] as const;

export const clientFaqs = [
  ['What types of projects do you work on?', 'I work on business websites, custom web applications, Power BI dashboards, Microsoft Fabric solutions, data engineering and reporting automation. Share your business challenge so we can establish the right scope.'],
  ['Do you work with international clients?', 'Remote collaboration is available for businesses and agencies outside India. We can discuss communication, time-zone overlap and delivery arrangements before agreeing an engagement.'],
  ['How much does a business website cost?', 'The existing pricing page provides starting points. Your quotation depends on the agreed pages, functionality, integrations and support. Domain, hosting, paid APIs and subscriptions are separate unless included in the written scope.'],
  ['How long does a project take?', 'Timing depends on scope, content readiness, integrations and review cycles. The project plan sets the milestones and estimated delivery dates before development begins.'],
  ['Can you automate existing Excel reports?', 'Yes. Folder-based ingestion, Power Query, reconciliation and repeatable reporting are common starting points. A review of sample files and business rules helps determine what can be automated.'],
  ['Can you integrate with existing business systems?', 'Where the systems provide suitable APIs, exports or database access, integrations can connect reporting and operational workflows. Access, security and licensing requirements are reviewed during discovery.'],
  ['Do you provide hosting and deployment support?', 'Deployment planning and assistance can be included in the agreed scope. Hosting accounts, domains and third-party fees are discussed separately.'],
  ['Who owns the source code after completion?', 'Source-code ownership, third-party licensing and handover deliverables are defined in the project agreement. Confirm these arrangements in writing before the project begins.'],
  ['Do you provide maintenance and ongoing support?', 'Maintenance, improvements and reporting support can be arranged separately. Coverage, response expectations and fees depend on the support agreement.'],
  ['Can I hire you on a freelance or monthly contract?', 'Freelance, remote contract and longer-term engagements can be discussed based on scope, capacity and the working arrangements you need.'],
  ['Do you work with confidential business data?', 'Data access, confidentiality expectations and NDA arrangements can be agreed before sensitive information is shared. Please avoid including confidential records in an initial inquiry.'],
  ["How does the founder’s website initiative work?", 'The initiative page explains current availability, eligibility, starter scope and discovery terms. Offers depend on selection and remaining capacity; domain, hosting and third-party expenses are excluded unless agreed.'],
] as const;

export const projectTypes = ['Website Development', 'E-commerce', 'SaaS / MVP', 'Custom Business Application', 'Power BI', 'Microsoft Fabric', 'Data Engineering', 'Excel Automation', 'AI & Automation', 'Technical Consulting', 'Remote Contract', 'Other'] as const;
