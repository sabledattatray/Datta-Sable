import React from 'react';
import {
  BarChart3, Database, Code2, Globe, Zap, TrendingUp,
  Activity, Layers, FileText, Sparkles,
  PenTool, LayoutGrid, Book, Search, Cpu,
  Monitor, Server, Palette, Megaphone, ShoppingCart, Workflow,
  HelpCircle, User, Mail, Users, MessageSquare, PhoneCall
} from 'lucide-react';

export const legacyNavLinks = [
  { label: 'Start Here', href: '/start-here' },
  { label: 'Services',   href: '/services',   mega: true },
  { label: 'Pricing',    href: '/pricing' },
  { label: 'Portfolio',  href: '/portfolio',  mega: true },
  { label: 'Products',   href: '/products' },
  { label: 'Dashboards', href: '/dashboards', mega: true },
  { label: 'Workspace',  href: '/tools',      mega: true },
  { label: 'Blog',       href: '/blog',       mega: true },
  { label: 'Connect',    href: '/contact',    mega: true },
];

export const navLinks = [
  { label: 'Services', href: '/services', mega: true },
  { label: 'Portfolio', href: '/portfolio', mega: true },
  { label: 'Dashboards', href: '/dashboards', mega: true },
  { label: 'Products', href: '/products', mega: true },
  { label: 'Resources', href: '/start-here', mega: true },
  { label: 'Blog', href: '/blog', mega: true },
  { label: 'About', href: '/about', mega: true },
];

export const megaMenuData: Record<string, any> = {

  Services: {
    featured: {
      title: 'Full-Stack Web Development',
      desc: 'Next.js, React, Node.js, and PostgreSQL — end-to-end web applications built for scale and performance.',
      href: '/services/web-solutions',
      tag: 'Most Popular',
    },
    items: [
      { title: 'Next.js Development',    desc: 'Fast, SEO-ready React apps.',        icon: <Code2 size={18} />,     href: '/services/web-solutions',    color: '#c9f31d' },
      { title: 'UI/UX Design',           desc: 'Figma-to-code premium interfaces.',  icon: <Palette size={18} />,   href: '/services/web-design',       color: '#a78bfa' },
      { title: 'WordPress & CMS',        desc: 'Custom themes & headless setups.',   icon: <Globe size={18} />,     href: '/services/web-solutions',    color: '#60a5fa' },
      { title: 'Power BI Dashboards',    desc: 'Enterprise BI architecture.',        icon: <BarChart3 size={18} />, href: '/services/dashboards',       color: '#fb923c' },
      { title: 'SEO & Technical Audit',  desc: 'Rankings, speed & Core Web Vitals.', icon: <Search size={18} />,   href: '/services/seo-optimization', color: '#34d399' },
      { title: 'Excel & MIS Automation', desc: 'Free online dashboard generator.',   icon: <Workflow size={18} />, href: 'https://excel.dattasable.com/', color: '#10b981' },
      { title: 'Python Automation',      desc: 'ETL pipelines & data processing.',   icon: <Cpu size={18} />,       href: '/services/automation',       color: '#c9f31d' },
      { title: 'E-commerce Dev',         desc: 'WooCommerce & Shopify builds.',      icon: <ShoppingCart size={18} />, href: '/services/web-solutions',  color: '#00C9F2' },
      { title: 'API & Backend Dev',      desc: 'REST APIs & Node.js services.',      icon: <Server size={18} />,    href: '/services/web-solutions',    color: '#a78bfa' },
      { title: 'Digital Marketing',      desc: 'GTM, ads tracking & analytics.',     icon: <Megaphone size={18} />, href: '/services/seo-optimization', color: '#fb923c' },
      { title: 'Data Visualisation',     desc: 'Tableau, charts & infographics.',    icon: <Activity size={18} />,  href: '/services/dashboards',       color: '#60a5fa' },
      { title: 'Graphic Design',         desc: 'CorelDRAW vector brand assets.',     icon: <PenTool size={18} />,   href: '/services/graphic-design',   color: '#34d399' },
    ]
  },

  Portfolio: {
    featured: {
      title: 'Web Apps & Dashboards',
      desc: 'Full-stack builds, BI dashboards, and automation projects with real measurable impact.',
      href: '/portfolio',
      tag: 'Live Projects',
    },
    items: [
      { title: 'Web Applications',    desc: 'Next.js & React full-stack builds.', icon: <Monitor size={18} />,     href: '/portfolio?category=Web',          color: '#c9f31d' },
      { title: 'BI Dashboards',       desc: 'Power BI & Tableau live reports.',   icon: <BarChart3 size={18} />,   href: '/portfolio?category=Dashboard',    color: '#60a5fa' },
      { title: 'UI/UX Projects',      desc: 'Interface design case studies.',     icon: <Palette size={18} />,     href: '/portfolio?category=Design',       color: '#a78bfa' },
      { title: 'Automation Projects', desc: 'Python & ETL workflow builds.',        icon: <Zap size={18} />,          href: '/portfolio?category=Automation',   color: '#34d399' },
      { title: 'SEO Case Studies',    desc: 'Traffic growth & ranking wins.',     icon: <TrendingUp size={18} />,  href: '/portfolio?category=SEO',          color: '#fb923c' },
      { title: 'Certifications',      desc: 'Google & LinkedIn verified credentials.', icon: <Sparkles size={18} />,   href: '/certification',                   color: '#c9f31d' },
    ]
  },

  Blog: {
    featured: {
      title: 'Tutorials & Guides',
      desc: 'Practical articles on AI, Next.js, SEO, WordPress, and Digital Marketing.',
      href: '/blog',
      tag: 'Updated Weekly',
    },
    items: [
      { title: 'AI Tutorials',        desc: 'ChatGPT, Gemini & workflow tools.', icon: <Sparkles size={18} />,  href: '/blog?category=AI',           color: '#c9f31d' },
      { title: 'Next.js & React',     desc: 'Full-stack dev guides.',            icon: <Code2 size={18} />,     href: '/blog?category=Engineering',  color: '#60a5fa' },
      { title: 'SEO Guides',          desc: 'Rank higher on Google.',            icon: <Search size={18} />,    href: '/blog?category=SEO',          color: '#34d399' },
      { title: 'WordPress',           desc: 'Themes, plugins & speed tips.',     icon: <Globe size={18} />,     href: '/blog?category=WordPress',    color: '#fb923c' },
      { title: 'Digital Marketing',   desc: 'Ads, GTM & CRM strategies.',        icon: <Megaphone size={18} />, href: '/blog?category=Marketing',    color: '#f472b6' },
      { title: 'Data & Power BI',     desc: 'BI, dashboards & SQL insights.',    icon: <BarChart3 size={18} />, href: '/blog?category=Analysis',     color: '#a78bfa' },
    ]
  },

  Dashboards: {
    featured: {
      title: 'Excel Dashboard Generator',
      desc: 'Free client-side Excel dashboard & automated KPI report generator. Multi-sheet .xlsx exports with live formulas.',
      href: 'https://excel.dattasable.com/',
      tag: 'Flagship App',
    },
    items: [
      { title: 'Excel Generator',   desc: 'Automated KPI dashboard maker.',      icon: <BarChart3 size={18} />, href: 'https://excel.dattasable.com/',       color: '#10b981' },
      { title: 'Aura FinTech BI',   desc: 'Excel model & download ($15.9M).',    icon: <TrendingUp size={18} />, href: '/dashboards/aura-capital-sales',       color: '#c9f31d' },
      { title: 'Global Sales',      desc: 'Real-time revenue monitoring.',       icon: <Globe size={18} />,     href: '/dashboards/global-sales-intelligence', color: '#a78bfa' },
      { title: 'EMI Intelligence',  desc: 'Collection & loan performance.',      icon: <Activity size={18} />,  href: '/dashboards/collection-intelligence',   color: '#c9f31d' },
      { title: 'Revenue Intel',     desc: 'MoM forecasting & SQL reporting.',    icon: <TrendingUp size={18} />, href: '/dashboards/revenue-intelligence',      color: '#60a5fa' },
      { title: 'Sales Pipeline',    desc: 'Deal velocity & CRM conversion.',     icon: <BarChart3 size={18} />, href: '/dashboards/sales-pipeline',            color: '#34d399' },
      { title: 'Blinkit Analytics', desc: '10M+ row quick-commerce metrics.',    icon: <Database size={18} />,  href: '/dashboards/blinkit-sales',             color: '#fb923c' },
      { title: 'Surgical AI',       desc: 'C-suite AI command centre.',          icon: <Sparkles size={18} />,  href: '/dashboards/surgical-ai',               color: '#c9f31d' },
      { title: 'Interactive Demo',  desc: 'Live embedded BI experience.',        icon: <Layers size={18} />,    href: '/dashboards/interactive',               color: '#00C9F2' },
      { title: 'All Dashboards',    desc: 'Explore the full BI portfolio.',      icon: <LayoutGrid size={18} />, href: '/dashboards',                          color: '#a78bfa' },
    ]
  },

  Workspace: {
    featured: {
      title: 'Excel Dashboard Generator',
      desc: 'Free browser-based Excel dashboard & automated MIS report builder. 100% in-browser privacy.',
      href: 'https://excel.dattasable.com/',
      tag: 'Flagship Tool',
    },
    items: [
      { title: 'Digital Products',     desc: 'Fabric study packages & BI toolkits.',   icon: <ShoppingCart size={18} />, href: '/products',                  color: '#c9f31d' },
      { title: 'Excel Generator',      desc: 'Free browser-side KPI & MIS builder.', icon: <BarChart3 size={18} />, href: 'https://excel.dattasable.com/', color: '#10b981' },
      { title: 'Open MIS',            desc: 'Free browser-side Excel dashboard builder.', icon: <BarChart3 size={18} />,     href: '/tools/open-mis',             color: '#c9f31d' },
      { title: 'Surgical Tools',      desc: 'Generators, formatting & counter tools.', icon: <Zap size={18} />,          href: '/tools',                      color: '#c9f31d' },
      { title: 'Workflow Chains',     desc: 'Multi-node automated AI pipelines.',     icon: <Workflow size={18} />,     href: '/chains',                     color: '#fb923c' },
      { title: 'Templates Hub',       desc: 'Downloadable BI & database templates.',  icon: <Layers size={18} />,       href: '/templates',                  color: '#60a5fa' },
      { title: 'Architecture Library', desc: 'System blueprints & design patterns.',  icon: <Layers size={18} />,       href: '/knowledge/architecture',     color: '#a78bfa' },
      { title: 'Infrastructure Hub',   desc: 'Deployments, server logs & uptime.',     icon: <Server size={18} />,       href: '/infrastructure',             color: '#00C9F2' },
      { title: 'Live Analytics Feed',  desc: 'Real-time telemetry & visitor logs.',    icon: <Activity size={18} />,     href: '/analytics-live',             color: '#c9f31d' },
      { title: 'FAQ & Help',           desc: 'Find direct answers to common queries.', icon: <HelpCircle size={18} />,   href: '/faq',                        color: '#fb923c' },
      { title: 'RFC Directory',        desc: 'Technical Requests for Comments.',       icon: <FileText size={18} />,     href: '/knowledge/rfc',              color: '#60a5fa' },
      { title: 'System Glossary',      desc: 'Technical terminology index.',           icon: <Book size={18} />,         href: '/glossary',                   color: '#a78bfa' },
    ]
  },

  Connect: {
    featured: {
      title: 'Get in Touch',
      desc: 'Collaborate with Datta Sable on enterprise data solutions, custom BI dashboards, and automation strategy.',
      href: '/contact',
      tag: 'Contact',
    },
    items: [
      { title: 'About Datta',        desc: 'Learn about my background & BI philosophy.', icon: <User size={18} />,      href: '/about',                      color: '#c9f31d' },
      { title: 'Contact Me',         desc: 'Start a project or consult with me.',        icon: <Mail size={18} />,      href: '/contact',                    color: '#60a5fa' },
      { title: 'WhatsApp Chat',      desc: 'Direct message on WhatsApp for fast replies.', icon: <PhoneCall size={18} />, href: 'https://wa.me/918010803756?text=Hi%20Datta,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.', color: '#25D366' },
      { title: 'LinkedIn Profile',   desc: 'Professional network & updates.',            icon: <Users size={18} />,     href: 'https://www.linkedin.com/in/dattasable/', color: '#0A66C2' },
      { title: 'Twitter / X',        desc: 'Real-time thoughts & tech updates.',         icon: <MessageSquare size={18} />, href: 'https://x.com/sabledattatray', color: '#1DA1F2' },
      { title: 'GitHub Codebase',    desc: 'Explore open-source BI templates.',          icon: <Code2 size={18} />,     href: 'https://github.com/sabledattatray', color: '#a78bfa' },
      { title: 'YouTube Channel',    desc: 'Watch technical tutorials & masterclasses.', icon: <Globe size={18} />,     href: 'https://www.youtube.com/@sabledatttatray', color: '#FF0000' },
    ]
  }
};

// Focused commercial navigation; legacy destinations remain in the directory.
megaMenuData.Work = {
  ...megaMenuData.Portfolio,
  items: [
    { title: 'Selected Projects', desc: 'Applications, data platforms and automation.', href: '/portfolio', icon: <Code2 size={18} /> },
    { title: 'Case Studies', desc: 'The problems, decisions and engineering behind the work.', href: '/portfolio/fabric-master', icon: <FileText size={18} /> },
    { title: 'Dashboard Projects', desc: 'Explore the interactive analytics collection.', href: '/dashboards', icon: <BarChart3 size={18} /> },
    { title: 'GitHub', desc: 'Public repositories and source code.', href: 'https://github.com/sabledattatray', icon: <Code2 size={18} /> },
  ],
};
megaMenuData.Products = {
  featured: { title: 'Fabric Master', desc: 'Independent Fabric planning and engineering tools.', href: 'https://fabric.dattasable.com/' },
  items: [
    { title: 'Fabric Master', desc: 'Independent capacity planning platform.', href: 'https://fabric.dattasable.com/', icon: <Database size={18} /> },
    { title: 'Excel Dashboard Generator', desc: 'Browser-based dashboard and MIS workspace.', href: 'https://excel.dattasable.com/', icon: <BarChart3 size={18} /> },
    { title: 'Digital Products', desc: 'Browse the existing product catalog.', href: '/products', icon: <ShoppingCart size={18} /> },
    { title: 'eBooks', desc: 'Practical engineering guides.', href: '/ebooks', icon: <Book size={18} /> },
  ],
};
megaMenuData.Resources = {
  featured: { title: 'Start Here', desc: 'Find your next technical learning path.', href: '/start-here' },
  items: [
    { title: 'Start Here', desc: 'Curated pathways through the publication.', href: '/start-here', icon: <Book size={18} /> },
    { title: 'Technical Blog', desc: 'Practical guides on data and engineering.', href: '/blog', icon: <FileText size={18} /> },
    { title: 'Business Solutions', desc: 'Connect a business problem to services, projects and guides.', href: '/solutions', icon: <Layers size={18} /> },
    { title: 'Project Planner', desc: 'Find your starting point and download a discovery brief.', href: '/project-planner', icon: <Layers size={18} /> },
    { title: 'Knowledge Hub', desc: 'Collections, reference shelf and deeper reading.', href: '/knowledge', icon: <Layers size={18} /> },
    { title: 'Workspace & Tools', desc: 'Utilities, templates and practical workflows.', href: '/tools', icon: <LayoutGrid size={18} /> },
    { title: 'Dashboards', desc: 'Interactive analytics demonstrations.', href: '/dashboards', icon: <BarChart3 size={18} /> },
    { title: 'Certifications', desc: 'Professional learning and credentials.', href: '/certification', icon: <Sparkles size={18} /> },
    { title: 'Newsletter', desc: 'Join the existing technical newsletter.', href: '/#newsletter', icon: <Mail size={18} /> },
    ...megaMenuData.Workspace.items.filter((item: { href: string }) => !['/products', '/tools', '/knowledge'].includes(item.href)),
  ],
};
megaMenuData.About = {
  featured: { title: 'About Datta', desc: 'Independent by design. Business-first engineering.', href: '/about' },
  items: [
    { title: 'About', desc: 'Meet the consultant behind the work.', href: '/about', icon: <User size={18} /> },
    { title: 'Professional Experience', desc: 'BI, MIS reporting and business analytics.', href: '/about#my-journey', icon: <FileText size={18} /> },
    { title: 'Contact', desc: 'Discuss your business technology project.', href: '/contact', icon: <Mail size={18} /> },
    { title: 'Certifications', desc: 'Verified professional credentials.', href: '/certification', icon: <Sparkles size={18} /> },
    ...megaMenuData.Connect.items.filter((item: { href: string }) => !['/about', '/contact', '/certification'].includes(item.href)),
  ],
};
megaMenuData.Services.items = [
  { title: 'Web Development', desc: 'Business websites, e-commerce and SaaS MVPs.', href: '/services/web-solutions', icon: <Code2 size={18} /> },
  { title: 'Custom Business Applications', desc: 'Portals, admin systems and connected workflows.', href: '/services/web-solutions', icon: <Monitor size={18} /> },
  { title: 'Business Intelligence & Power BI', desc: 'Dashboards, semantic models and DAX.', href: '/services/dashboards', icon: <BarChart3 size={18} /> },
  { title: 'Microsoft Fabric & Data Engineering', desc: 'Lakehouse, integration and capacity planning.', href: '/services/consulting', icon: <Database size={18} /> },
  { title: 'AI & Business Automation', desc: 'APIs, orchestration and human-reviewed AI workflows.', href: '/services/automation', icon: <Workflow size={18} /> },
  { title: 'Excel & MIS Automation', desc: 'Repeatable reporting around your business rules.', href: '/contact?project=Excel%20Automation', icon: <Activity size={18} /> },
  { title: 'Technical Consulting', desc: 'Discovery, architecture and engineering support.', href: '/services/consulting', icon: <Cpu size={18} /> },
  { title: 'Pricing & Engagements', desc: 'Existing plans and scoped project quotations.', href: '/pricing', icon: <FileText size={18} /> },
  ...megaMenuData.Services.items.filter((item: { href: string }) => ['/services/web-design', '/services/seo-optimization', '/services/graphic-design'].includes(item.href)),
];
