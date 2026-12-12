
import { html, css, js, react, ts, node, mongo, git, cpp, nextjs, tailwind,  python, mysql, redux, express, vs, github, postman } from 
 "../../public/skills"

import {expiryNotifier,noteTrade,technicalBlog,pathcraftAI} from "../../public"

const skills = [
    {
      id: 1,
      name: "HTML",
      image: html,
      field: "languages",
    },
    {
      id: 2,
      name: "CSS",
      image: css,
      field: "languages",
    },
    {
      id: 3,
      name: "JavaScript",
      image: js,
      field: "languages",
    },
    {
        id: 4,
        name: "TypeScript",
        image: ts,
        field: "languages",
      },
      {
        id: 5,
        name: "C++",
        image: cpp,
        field: "languages",
      },
      {
        id: 6,
        name: "Python",
        image: python,
        field: "languages",
      },
      {
        id: 7,
        name: "React.js",
        image: react,
        field: "frameworks",
      },
      {
        id: 8,
        name: "Node.js",
        image: node,
        field: "frameworks",
      },
      {
        id: 9,
        name: "Next.js",
        image: nextjs,
        field: "frameworks",
      },
      {
        id: 10,
        name: "Express.js",
        image: express,
        field: "frameworks",
      },
      {
        id: 11,
        name: "Tailwind CSS",
        image: tailwind,
        field: "frameworks",
      },
      {
        id: 12,
        name: "Redux",
        image: redux,
        field: "frameworks",
      },
      
      {
        id: 13,
        name: "Git",
        image: git,
        field: "others",
      },
      {
        id: 14,
        name: "GitHub",
        image: github,
        field: "others",
      },
      {
        id: 15,
        name: "VS Code",
        image: vs,
        field: "others",
      },
      {
        id: 16,
        name: "Postman",
        image: postman,
        field: "others",
      },
      {
        id: 17,
        name: "MongoDB",
        image: mongo,
        field: "others",
      },
      {
        id: 18,
        name: "MySQL",
        image: mysql,
        field: "others",
      },
    ];



const projects = [
  {
    id:1,
    name:"NoteTrade",
    description:"Bookstore website where you can sell and buy books and notes",
    image:noteTrade,
    link:"https://note-trade-liard.vercel.app/",
    github:"https://github.com/happyraj011/NoteTrade",
    tech: [" Next.js"," TypeScript"," ExpressJs","MongoDB","Tailwind CSS","Node.js"," Flowbite React"],
  },
  {
    id:2,
    name:"Expiry Notifier",
    description:" Created email alert platform for product expirations using Mailtrap.",
    image:expiryNotifier,
    link:"https://expiry-notifier.vercel.app/",
    github:"https://github.com/happyraj011/Expiry-Notifier",
    tech: [" Next.js"," TypeScript"," ExpressJs","MongoDB","Tailwind CSS","Node.js"," Flowbite React"],
  },
  {
    id:3,
    name:"PathCraftAI",
    description:"Engineered PathCraftAI using Next.js, Gemini AI, and Prisma to deliver AI-powered career coaching and smart resume generation.",
    image:pathcraftAI,
    link:"https://path-craft-ai.vercel.app/",
    github:"https://github.com/happyraj011/PathCraftAI",
    tech: [" Next.js"," JavaScript"," Gemini AI"," Neon"," Clerk"," Inngest","  Prisma"," Shadcn UI"],
  },
  {
    id:4,
    name:"Technical Blog",
    description:"  Create a secure, responsive MERN stack blog with rich text editing, subscriptions, and notifications.",
    image:technicalBlog,
    link:"https://mern-blog-ccd1.onrender.com",
    github:"https://github.com/happyraj011/mern-blog",
    tech: ["ReactJs"," ExpressJs","MongoDB","Tailwind CSS","Redux","Node.js"," Flowbite React"],
  },
];

const experience = [
  {
    id: 1,
    company: "Wiingy",
    roles: [
      {
        name: "Backend Developer",
        duration: "July 2026 - Present",
        points: [
          "Implemented Wise payment infrastructure for expert payouts, automating weekly payout processing with cron scheduling and controlling concurrent transactions using p-limit for reliable and scalable payment execution.",
          "Developed Google Meet event tracking to capture attendee join/leave events, participant counts, and individual attendance duration, enabling automated tracking and analysis of tutoring session participation.",
          "Migrated backend services, improved error handling, optimized complex MySQL queries, and enhanced the performance and reliability of production APIs."
        ],
      },
      {
        name: "Backend Developer Intern",
        duration: "Feb 2026 - June 2026",
        points: [
          "Developed a Stripe-based subscription system with recurring billing, auto-renewals, upgrades, downgrades, pause/resume, cancellations, and refund workflows.",
          "Built a Redis-based Stripe webhook processing pipeline using main, processing, retry, and dead-letter queues with Lua scripts for reliable asynchronous event processing.",
          "Engineered a real-time chat server using Socket.IO, integrating with an AI server and optimizing message handling using Redis HashMaps, message batching, and Redis Pipelines."
        ],
      },
    ],
  },
  {
    id: 2,
    company: "Welcro",
    roles: [
      {
        name: "Backend Developer Intern",
        duration: "Feb 2025 - July 2025",
        points: [
          "Architected and deployed a scalable advisor onboarding system using Node.js, Express.js, and MongoDB, reducing registration time by 40% and significantly boosting user activation efficiency.",
          " Spearheaded and delivered the Advisory Offerings and Get Offering modules, enabling seamless service publishing and discovery, driving a 30% increase in advisor engagement and strong feature adoption.",
          "Integrated Stripe payment gateway with secure REST API workflows and backend validation, increasing payment success rate by 25% and strengthening platform security, reliability, and transaction processing.",
          "Engineered and optimized 15+ reusable modular UI components using Next.js, TypeScript, and Tailwind CSS, improving frontend performance, accelerating development speed, and ensuring a polished, consistent UI/UX across the application."
        ],
      },
    ],
  },
];


export {skills,projects,experience};
    