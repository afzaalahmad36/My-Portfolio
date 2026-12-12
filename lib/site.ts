/**
 * Single source of truth for brand + SEO data.
 * Change the values here (or set NEXT_PUBLIC_SITE_URL) and every page,
 * the sitemap, robots, OG image and JSON-LD update together.
 */
export const site = {
  name: "Qunatelyx",
  // TODO: confirm production domain. Override with NEXT_PUBLIC_SITE_URL.
  url: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://qunatelyx.com").replace(/\/$/, ""),
  tagline: "Custom software, SaaS and web application development",
  description:
    "Qunatelyx builds scalable web applications, SaaS platforms and APIs with React, Next.js, Node.js, NestJS and MongoDB — from first prototype to production.",
  email: "afzaalbd@gmail.com", // TODO: replace with a company address
  locale: "en_US",
  keywords: [
    "custom software development",
    "SaaS development",
    "web application development",
    "Next.js development",
    "React development",
    "Node.js backend development",
    "NestJS development",
    "MongoDB",
    "API development",
  ],
  knowsAbout: ["Next.js", "React", "Node.js", "NestJS", "TypeScript", "MongoDB", "AWS", "SaaS architecture"],
  logo: "/icon-512.png",
  address: { locality: "Faisalabad", country: "PK" },
  // Set NEXT_PUBLIC_FIVERR_URL to your Fiverr profile/gig URL to show "Hire us on Fiverr" buttons.
  fiverrUrl: process.env.NEXT_PUBLIC_FIVERR_URL ?? "",
  sameAs: [] as string[], // add company LinkedIn / GitHub / X URLs here
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// TODO: placeholder service copy derived from the existing portfolio skills.
export const services = [
  {
    name: "Custom Web Applications",
    desc: "Fast, accessible React and Next.js applications with server rendering, clean architecture and typed APIs.",
  },
  {
    name: "SaaS Platform Development",
    desc: "Multi-tenant products with role-based access, billing-ready foundations, domain management and cloud media storage.",
  },
  {
    name: "Backend & API Development",
    desc: "Secure REST APIs with Node.js, Express and NestJS, including authentication, authorization and database design.",
  },
  {
    name: "Dashboards & Internal Tools",
    desc: "Real-time analytics dashboards and workflow systems that turn operational data into decisions.",
  },
  {
    name: "Maps & Geolocation Apps",
    desc: "Map-based applications built on modular NestJS backends and geolocation APIs.",
  },
  {
    name: "Cloud & Deployment",
    desc: "AWS-backed hosting and storage, CI-friendly builds and production-ready configuration.",
  },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  desc: string;
  delivered: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "saas-website-builder-platform",
    name: "SaaS Website Builder Platform",
    category: "SaaS platform",
    summary:
      "A multi-tenant platform that generates websites dynamically, with an admin panel, theme presets and domain management built in.",
    desc: "A scalable multi-tenant SaaS platform for dynamic website generation, with a role-based admin panel, framework and theme presets, domain/DNS management, and AWS S3-backed media storage.",
    delivered: [
      "Multi-tenant architecture for dynamic website generation",
      "Role-based admin panel with separate permissions per role",
      "Framework and theme presets to launch new sites quickly",
      "Domain and DNS management",
      "AWS S3-backed media storage",
    ],
    tags: ["Next.js", "React", "Vue.js", "Node.js", "Express.js", "MongoDB", "AWS-S3"],
  },
  {
    slug: "machine-production-management-system",
    name: "Machine Production Management System",
    category: "Dashboard & internal tool",
    summary:
      "A full-stack system for managing machine production data and factory workflows, with real-time analytics and reporting.",
    desc: "A full-stack system to manage machine production data and factory workflows, with real-time analytics dashboards and reporting.",
    delivered: [
      "Management of machine production data and factory workflows",
      "Real-time analytics dashboards",
      "Reporting for production and operations",
      "Typed React front end on a Node.js / Express API",
    ],
    tags: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
  },
  {
    slug: "map-based-application",
    name: "Map-Based Application",
    category: "Backend & geolocation",
    summary:
      "A NestJS backend that integrates map libraries and geolocation APIs, organised in a modular architecture.",
    desc: "A NestJS backend integrating map libraries and geolocation APIs, built with a modular architecture following NestJS best practices.",
    delivered: [
      "Integration of map libraries and geolocation APIs",
      "Modular NestJS architecture following framework best practices",
      "Typed Node.js backend in TypeScript",
    ],
    tags: ["NestJS", "Node.js", "TypeScript"],
  },
];

export const experience = [
  {
    period: "Oct 2023 – Present",
    company: "DevStrings",
    role: "Full Stack Developer",
    desc: "Building scalable full-stack systems — a SaaS website builder platform, machine production management dashboards, and map-based applications — using React, Next.js, NestJS, Node.js, and MongoDB.",
  },
  {
    period: "Aug 2022 – Sept 2023",
    company: "Gamica Cloud",
    role: "Backend Developer",
    desc: "Developed and optimized RESTful APIs with Node.js, Express.js, and MongoDB, implementing authentication, authorization, and database schemas.",
  },
];

const dev = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
export const skills: { name: string; logo: string; invertOnDark?: boolean }[] = [
  { name: "TypeScript", logo: `${dev}/typescript/typescript-original.svg` },
  { name: "React", logo: `${dev}/react/react-original.svg` },
  { name: "Next.js", logo: `${dev}/nextjs/nextjs-original.svg` },
  { name: "Vue.js", logo: `${dev}/vuejs/vuejs-original.svg` },
  { name: "Node.js", logo: `${dev}/nodejs/nodejs-original.svg` },
  { name: "NestJS", logo: `${dev}/nestjs/nestjs-original.svg` },
  { name: "Express", logo: `${dev}/express/express-original.svg`, invertOnDark: true },
  { name: "MongoDB", logo: `${dev}/mongodb/mongodb-original.svg` },
  { name: "PostgreSQL", logo: `${dev}/postgresql/postgresql-original.svg` },
  { name: "AWS", logo: `${dev}/amazonwebservices/amazonwebservices-original.svg`, invertOnDark: true },
  { name: "Tailwind CSS", logo: `${dev}/tailwindcss/tailwindcss-original.svg` },
  { name: "Git", logo: `${dev}/git/git-original.svg` },
];
