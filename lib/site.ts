/**
 * Single source of truth for brand + SEO data.
 * Change the values here (or set NEXT_PUBLIC_SITE_URL) and every page,
 * the sitemap, robots, OG image and JSON-LD update together.
 */
export const site = {
  name: "Qunatelyx",
  // TODO: confirm production domain. Override with NEXT_PUBLIC_SITE_URL.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://qunatelyx.com").replace(/\/$/, ""),
  tagline: "Custom software, SaaS and web application development",
  description:
    "Qunatelyx builds scalable web applications, SaaS platforms and APIs with React, Next.js, Node.js, NestJS and MongoDB — from first prototype to production.",
  email: "afzaalbd@gmail.com", // TODO: replace with a company address
  locale: "en_US",
  address: { locality: "Faisalabad", country: "PK" },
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

export const projects = [
  {
    name: "SaaS Website Builder Platform",
    desc: "A scalable multi-tenant SaaS platform for dynamic website generation, with a role-based admin panel, framework and theme presets, domain/DNS management, and AWS S3-backed media storage.",
    tags: ["Next.js", "React", "Vue.js", "Node.js", "Express.js", "MongoDB", "AWS-S3"],
  },
  {
    name: "Machine Production Management System",
    desc: "A full-stack system to manage machine production data and factory workflows, with real-time analytics dashboards and reporting.",
    tags: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
  },
  {
    name: "Map-Based Application",
    desc: "A NestJS backend integrating map libraries and geolocation APIs, built with a modular architecture following NestJS best practices.",
    tags: ["NestJS", "Node.js", "TypeScript"],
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
