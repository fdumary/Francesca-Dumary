import type { StaticImageData } from "next/image";
import awIntake from "@/assets/aw-intake.webp";
import awMap from "@/assets/aw-map.webp";
import awWelcome from "@/assets/aw-welcome.webp";
import eliChat from "@/assets/eli-chat.webp";
import eliOnboarding from "@/assets/eli-onboarding.webp";
import eliTools from "@/assets/eli-tools.webp";
import owlChat from "@/assets/owl-chat.webp";
import owlHome from "@/assets/owl-home.webp";

export const site = {
  name: "Francesca Dumary",
  role: "Frontend and full-stack developer",
  location: "Pompano Beach, Florida",
  email: "francescadumary@yahoo.com",
  linkedin: "https://www.linkedin.com/in/fdumary",
  github: "https://github.com/fdumary",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fdumary.vercel.app",
  // The PDF lives in /public. Set this to null to hide the download buttons.
  resume: "/Francesca-Dumary-Resume.pdf" as string | null,
};

export const resumeHref = site.resume;

export const nav = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

/** The four facts a recruiter looks for first. */
export const glance = [
  { label: "Looking for", value: "Frontend or full-stack roles" },
  { label: "Based in", value: "Pompano Beach, Florida" },
  { label: "Studying", value: "M.S. Computer Science, FAU, finishing May 2027" },
  { label: "Right now", value: "AI Trainer at Handshake AI and Snorkel AI" },
];

/** A real screen captured from the live demo. */
export type Screen = { label: string; image: StaticImageData; alt: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  address: string;
  tint: string;
  tint2: string;
  tech: string[];
  demo: string;
  code: string;
  note?: string;
  screens: Screen[];
};

export const eliCase = {
  role: "Product Developer at Devin, December 2025 to February 2026",
  about:
    "A chat companion for people dealing with dating burnout. It has a calm, accessible interface, remembers past details, adjusts to the user's mood and supports guided self-reflection.",
  built:
    "I designed 10 high-fidelity Figma screens for chat, onboarding and reflection, then built the whole app myself in TypeScript and React, including multi-turn memory and tone detection on top of the ChatGPT API.",
  results: [
    { value: 90, suffix: "%", label: "user satisfaction across 25 usability sessions with 50+ testers" },
    { value: 80, suffix: "%", label: "more return sessions once Eli had memory and tone detection" },
    { value: 70, suffix: "%", label: "faster task completion with the new chat, onboarding and reflection screens" },
  ],
};

export const projects: Project[] = [
  {
    slug: "eli",
    name: "Eli, a wellness companion",
    kind: "AI chat companion",
    summary:
      "A chat companion for people dealing with dating burnout. It has a calm, accessible interface, remembers past details, adjusts to your mood and supports guided self-reflection.",
    address: "casual-cling-97588317.figma.site",
    tint: "#8b5cf6",
    tint2: "#3b2a8c",
    tech: ["React", "TypeScript", "Tailwind CSS", "Radix UI", "Vite", "ChatGPT API"],
    demo: "https://casual-cling-97588317.figma.site/",
    code: "https://github.com/fdumary/Eli",
    note: "Eli is designed for adults, so the demo opens with an age check.",
    screens: [
      {
        label: "Chat",
        image: eliChat,
        alt: "Eli chat: the user says they feel worn out by dating apps and Eli replies with a message labelled validating",
        caption: "A conversation in the live demo. Each of Eli's replies carries a tone label, here supportive and validating.",
      },
      {
        label: "Reflection tools",
        image: eliTools,
        alt: "Eli exploration tools: four cards of guided reflection prompts on desires, boundaries, self-discovery and values",
        caption: "Guided reflection prompts in four areas. Choosing one starts a conversation about it.",
      },
      {
        label: "Onboarding",
        image: eliOnboarding,
        alt: "Eli onboarding step two: a list of off-limits topics to select and a safe word field",
        caption: "Onboarding lets people set off-limits topics and a safe word before the first message.",
      },
    ],
  },
  {
    slug: "architectwizard",
    name: "ArchitectWizard",
    kind: "Voice-guided planning tool",
    summary:
      "A voice-guided web app that helps Florida utility teams spot overlapping construction schedules. Dictate a project plan into the form, see active work on an interactive county map, and watch updates sync across tabs in real time.",
    address: "shadow-wizard-architect-gang.us",
    tint: "#f5b301",
    tint2: "#4a35c9",
    tech: ["JavaScript", "HTML", "Leaflet.js", "Web Speech API", "ElevenLabs STT"],
    demo: "https://shadow-wizard-architect-gang.us/",
    code: "https://github.com/fdumary/ArchitectWizard",
    screens: [
      {
        label: "County map",
        image: awMap,
        alt: "ArchitectWizard map of Florida counties with Orange County selected and three upcoming projects listed with dates",
        caption: "Selecting Orange County lists its upcoming projects, owners and dates.",
      },
      {
        label: "Project intake",
        image: awIntake,
        alt: "ArchitectWizard project intake form with fields for project name, company, county, description and dates, plus a voice input button",
        caption: "The intake form. Every field can be filled in by voice.",
      },
      {
        label: "Welcome",
        image: awWelcome,
        alt: "ArchitectWizard welcome screen asking whether the visitor is a citizen or represents a company",
        caption: "The first screen routes citizens to the map and companies to the intake form.",
      },
    ],
  },
  {
    slug: "owl-advisor",
    name: "Owl Advisor",
    kind: "Campus chatbot, built with a hackathon team",
    summary:
      "A campus chatbot for FAU students. It answers questions about class locations, open courses, parking and advisor contacts in one place.",
    address: "owl-advisor.vercel.app",
    tint: "#2f6bff",
    tint2: "#b3263f",
    tech: ["JavaScript", "HTML", "CSS", "Python", "Vercel"],
    demo: "https://owl-advisor.vercel.app/",
    code: "https://github.com/fdumary/Owl-Advisor",
    screens: [
      {
        label: "Chat",
        image: owlChat,
        alt: "Owl Advisor chat answering where the Engineering East building is and giving details for a COP 3530 section, including open seats and parking",
        caption: "Asking about a building and a course section in the live app.",
      },
      {
        label: "Home",
        image: owlHome,
        alt: "Owl Advisor home screen with an owl mascot greeting FAU students",
        caption: "The home screen. Selecting the owl opens the chat.",
      },
    ],
  },
];

export const experience = [
  {
    role: "AI Trainer",
    org: "Handshake AI Fellowship",
    place: "Remote",
    when: "August 2026 to now",
    current: true,
    points: [
      "Design original computer science and software engineering tasks that push the limits of current AI models, each with a prompt, a reference solution and grading criteria.",
      "Build scoring rubrics and guidelines that keep evaluations fair and repeatable across annotators.",
    ],
  },
  {
    role: "AI Trainer",
    org: "Snorkel AI",
    place: "Remote",
    when: "August 2026 to now",
    current: true,
    points: [
      "Review model responses on coding, reasoning and open-ended tasks against detailed rubrics, and write feedback used directly in model training.",
      "Run model-generated TypeScript, React and Python code and test the edge cases to confirm it works.",
    ],
  },
  {
    role: "Product Developer",
    org: "Devin",
    place: "Miami, Florida",
    when: "December 2025 to February 2026",
    current: false,
    caseStudy: "eli",
    points: [
      "Prototyped Eli, an AI wellness companion, in TypeScript and React, from my own Figma screens.",
      "Built multi-turn memory and tone detection on the ChatGPT API.",
    ],
  },
];

export const hackathons = [
  { event: "Code to Costa Rica Hackathon", result: "Certificate of Achievement" },
  { event: "CMBB Biotech Bridge Hackathon 2026", result: "Certificate of Completion" },
  { event: "Cognizant Classic Ideathon", result: "Certificate of Completion" },
];

export const education = [
  { degree: "M.S. Computer Science", school: "Florida Atlantic University", when: "August 2026 to May 2027" },
  { degree: "B.S. Computer Science", school: "Florida Atlantic University", when: "May 2024 to August 2026" },
  { degree: "A.A. Computer Science", school: "Broward College", when: "August 2022 to May 2024" },
];

export const toolbox = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "HTML", "CSS", "C/C++"] },
  { group: "Frameworks", items: ["React", "Tailwind CSS", "Radix UI", "Node.js", "Flask", "FastAPI", "Leaflet.js"] },
  { group: "Data and cloud", items: ["MongoDB", "Amazon Web Services", "Vercel"] },
  { group: "Tools", items: ["Figma", "Git", "GitHub", "Vite"] },
];
