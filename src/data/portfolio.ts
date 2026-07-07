export const personal = {
  name: "Vikhyat Singh",
  title: "Software Engineer",
  tagline:
    "Building performant, accessible, and secure web experiences with React & TypeScript.",
  bio: `I'm a Software Engineer with 3+ years of experience crafting high-performance web applications. I specialize in React ecosystems, TypeScript, and frontend architecture. Currently building a GenAI Data Security platform at Concentric AI. I care deeply about developer experience, accessibility, and creating UI that feels delightful to use.`,
  location: "Bangalore, India",
  email: "vikhyatsingh628@gmail.com",
  phone: "+91-8102329080",
  availableForWork: true,
  links: {
    github: "https://github.com/vikhyatsingh123",
    linkedin: "https://linkedin.com/in/vikhyat-singh-337777197",
    resume: "/resume.pdf",
  },
};

export const experiences = [
  {
    id: 1,
    company: "Concentric AI",
    role: "Software Engineer",
    period: "April 2026 – Present",
    location: "Bangalore, India",
    description:
      "Architecting and developing a GenAI Data Security platform enabling enterprise governance and compliance across 520+ AI applications including ChatGPT, Claude, Gemini, Perplexity, and Copilot.",
    highlights: [
      "Architected and developed GenAI Data Security platform, enabling enterprise governance and compliance across 520+ AI applications including ChatGPT, Claude, Gemini, Perplexity, and Copilot.",
      "Developed a Plasmo + React + TypeScript Chrome extension that intercepts prompts, file uploads, and drag-and-drop interactions, enforcing DLP policies before sensitive data leaves the browser",
      "Designed policy-driven enforcement workflows with Allow, Warn, Block, and Redact actions, integrating content evaluation APIs to detect PII, PHI, secrets, and sensitive enterprise data",
      "Built investigation and audit dashboards covering 520+ AI apps, 7k+ policy violations, and 20k+ AI conversations with semantic search, conversation drilldowns, and exportable compliance reports",
      "Drove frontend code quality by establishing reusable component architecture and optimizing rendering performance for data-intensive dashboard modules",
    ],
    tech: [
      "React",
      "TypeScript",
      "Plasmo",
      "Chrome Extension",
      "Tailwind CSS",
      "REST APIs",
    ],
    logo: "C",
    color: "from-violet-500 to-indigo-600",
  },
  {
    id: 2,
    company: "314e Corporation",
    role: "Software Engineer",
    period: "June 2023 – April 2026",
    location: "Bangalore, India",
    description:
      "Built complex frontend systems — an in-browser video editor, enterprise-grade component library, and a company-wide Launchpad platform — with a strong focus on performance, testing, and developer tooling.",
    highlights: [
      "Developed an in-browser video editor with Fabric.js, supporting interactive/non-interactive annotations, frame navigation, video/transcript trimming, and undo/redo—built entirely without external editing libraries",
      "Built responsive, pixel-perfect UI components with Tailwind CSS and Ant Design, and implemented advanced data fetching and state management using TanStack React Query",
      "Architected reusable and HOC-based components to streamline feature expansion and reduce duplicate code by 40%",
      "Integrated AG Grid with virtualization to handle 10K+ records efficiently; used OPFS to store large annotations JSON and optimized rendering to reduce memory usage and improve UI performance",
      "Offloaded heavy processing from the main thread using Web Workers, improving UI responsiveness by 30%",
      "Achieved 85%+ unit test coverage using Vitest and implemented end-to-end testing with Playwright",
      "Led end-to-end development and deployment of Launchpad, now actively used by all internal teams for client on-boarding, billing, and provisioning—cutting manual effort by 60%",
      "Implemented real-time provisioning updates via SSE, improving visibility for DevOps, backend, and sales teams and reducing coordination delays by 20%",
      "Created custom ESLint rules, standardizing code quality and reducing review time across all frontend teams",
    ],
    tech: [
      "React",
      "TypeScript",
      "Fabric.js",
      "AG Grid",
      "Tailwind CSS",
      "Zustand",
      "Lodash",
      "Redux",
      "Playwright",
      "Vite",
      "Webpack",
    ],
    logo: "314e",
    color: "from-blue-500 to-cyan-600",
  },
];

export const skills = {
  core: [
    { name: "ReactJS", level: 96, url: "./icons/react.png" },
    { name: "TypeScript", level: 93, url: "./icons/typescript.png" },
    { name: "JavaScript", level: 95, url: "./icons/javascript.png" },
    { name: "HTML5", level: 98, url: "./icons/html.png" },
    { name: "CSS3", level: 96, url: "./icons/css.png" },
    { name: "Tailwind CSS", level: 98, url: "./icons/tailwind.jpeg" },
    { name: "Redux", level: 94, url: "./icons/redux.jpeg" },
    { name: "Zustand", level: 95, url: "./icons/zustand.jpeg" },
    { name: "KeaJS", level: 93, url: "./icons/kea.png" },
    { name: "Tanstack React Query", level: 93, url: "./icons/tanstack.png" },
    { name: "Ant Design", level: 98, url: "./icons/ant.jpeg" },
    { name: "Framer motion", level: 92, url: "./icons/framer.png" },
    { name: "Material UI", level: 92, url: "./icons/material.png" },
    { name: "FabricJs / Canvas", level: 90, url: "./icons/fabric.svg" },
    { name: "Jest", level: 93, url: "./icons/jest.png" },
    { name: "Vitest", level: 93, url: "./icons/vitest.jpeg" },
    { name: "Playwright", level: 92, url: "./icons/playwright.png" },
    { name: "AG Grid", level: 88, url: "./icons/ag grid.jpeg" },
    { name: "Lodash", level: 97, url: "./icons/lodash.png" },
    { name: "Webpack", level: 93, url: "./icons/webpack.png" },
    { name: "Vite", level: 93, url: "./icons/vite.jpeg" },
    { name: "BiomeJS", level: 93, url: "./icons/biome.png" },
    { name: "C++ / C", level: 91, url: "./icons/cpp.png" },
  ],
  tools: [
    "ESLint",
    "Prettier",
    "Git",
    "GitHub Actions",
    "SonarQube",
    "Plasmo",
    "Figma",
    "Chrome DevTools",
    "Extension development",
    "REST APIs",
    "Vercel",
    "CI / CD",
    "Cursor",
    "Claude",
    "Agentic AI",
  ],
  softSkills: [
    "Frontend architecture",
    "Component system design",
    "Performance optimization",
    "Cross-browser compatibility",
    "Accessibility (WCAG)",
    "Code review",
    "REST API integration",
    "Custom ESLint tooling",
  ],
};

export const projects = [
  {
    id: 1,
    name: "FabriPix",
    description:
      "A lightweight (88.4 KB gzipped) image-editing npm package with 3K+ weekly downloads. Features a rich annotation system — crop, blur, zoom, pan, undo/redo, shapes, callouts, emojis, and freehand drawing — exposed via a clean prop-driven API.",
    tags: ["React", "TypeScript", "Fabric.js", "Canvas", "Vite", "npm"],
    github: "https://github.com/vikhyatsingh123/fabri-pix",
    live: "https://www.npmjs.com/package/fabri-pix",
    stars: 10,
    featured: true,
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    id: 2,
    name: "TrailSteps",
    description:
      "A Manifest V3 Chrome Extension live on the Web Store with 10+ active users. Captures user interactions across any website in real time, converting them into editable step-by-step guides with Lexical rich-text editing and PDF export.",
    tags: [
      "React",
      "TypeScript",
      "Zustand",
      "Lexical",
      "Webpack",
      "Chrome Extension",
    ],
    github: "https://github.com/vikhyatsingh123/TrailSteps",
    live: "https://chromewebstore.google.com",
    stars: 5,
    featured: true,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: 3,
    name: "Naruto-Shippuden",
    description:
      "Led this open-source Hacktoberfest community project to 163+ GitHub stars and 756+ forks by welcoming contributors from around the world. A tribute to Naruto anime characters built collaboratively.",
    tags: ["HTML", "CSS", "Open Source", "Hacktoberfest"],
    github: "https://github.com/vikhyatsingh123/Naruto-Shippuden",
    live: "https://vikhyatsingh123.github.io/Naruto-Shippuden/",
    stars: 163,
    featured: false,
    gradient: "from-orange-500 to-red-600",
  },
  {
    id: 4,
    name: "SlugTerra",
    description:
      "Another Hacktoberfest open-source project that grew to 44 GitHub stars and 241 forks through community collaboration.",
    tags: ["HTML", "CSS", "Open Source", "Hacktoberfest"],
    github: "https://github.com/vikhyatsingh123/SlugTerra",
    live: "https://vikhyatsingh123.github.io/SlugTerra/",
    stars: 44,
    featured: false,
    gradient: "from-green-500 to-teal-600",
  },
  {
    id: 4,
    name: "Woodo",
    description:
      "Another Hacktoberfest open-source project that grew to 44 GitHub stars and 241 forks through community collaboration.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/vikhyatsingh123/Woodo",
    live: "https://vikhyatsingh123.github.io/Woodo/",
    stars: 0,
    featured: false,
    gradient: "from-yellow-500 to-purple-600",
  },
  {
    id: 4,
    name: "Netflix Clone",
    description:
      "Another Hacktoberfest open-source project that grew to 44 GitHub stars and 241 forks through community collaboration.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/vikhyatsingh123/Netflix-clone",
    live: "https://vikhyatsingh123.github.io/Netflix-clone/",
    stars: 0,
    featured: false,
    gradient: "from-black to-brown-600",
  },
];

export const openSource = [
  {
    repo: "vikhyatsingh123/fabri-pix",
    description:
      "Architected and published a lightweight (88.4 KB) image-editing npm package now at 3K+ weekly downloads, with an extensible annotation system exposed via a clean prop-driven API.",
    pr: "npm · 3K+ weekly downloads",
    merged: true,
    link: "https://github.com/vikhyatsingh123/fabri-pix",
  },
  {
    repo: "vikhyatsingh123/TrailSteps",
    description:
      "Published a Manifest V3 Chrome Extension on the Web Store. Captures user interactions and converts them to editable step-by-step guides with Lexical rich-text editing and PDF export.",
    pr: "Chrome Web Store · 10+ users",
    merged: true,
    link: "https://github.com/vikhyatsingh123/TrailSteps",
  },
  {
    repo: "vikhyatsingh123/Naruto-Shippuden",
    description:
      "Led this Hacktoberfest community project to 163+ stars and 756+ forks, welcoming contributors from around the world as project maintainer.",
    pr: "★ 163 · 756 forks",
    merged: true,
    link: "https://github.com/vikhyatsingh123/Naruto-Shippuden",
  },
  {
    repo: "vikhyatsingh123/SlugTerra",
    description:
      "Maintained Hacktoberfest 2021–2022 open-source project, growing the contributor community to 44 stars and 241 forks.",
    pr: "★ 44 · 241 forks",
    merged: true,
    link: "https://github.com/vikhyatsingh123/SlugTerra",
  },
];

export const education = [
  {
    institution: "National Institute of Technology, Patna",
    degree: "Bachelor of Technology",
    stream: "Electronics and Communication Engineering",
    period: "July 2019 – June 2023",
    gpa: "8.32 / 10",
    highlights: [
      "2nd place out of 708 teams — Access Denied Hackathon 2021 (VIT)",
      "Led Hacktoberfest open-source project to 140+ stars and 750+ forks",
      "Global Rank 830 in Google Kickstart 2022 Round H",
    ],
  },
];

export const stats = [
  { label: "Years Experience", value: "3+", numericValue: 3, suffix: "+" },
  { label: "npm Downloads/wk", value: "3K+", numericValue: 3000, suffix: "" },
  { label: "GitHub Stars", value: "220+", numericValue: 220, suffix: "+" },
  { label: "AI Apps Secured", value: "520+", numericValue: 520, suffix: "+" },
];

export const githubActivity = {
  years: ["2026", "2025", "2024", "2023", "2022"],
  totalContributions: {
    "2026": 286,
    "2025": 1279,
    "2024": 1420,
    "2023": 981,
    "2022": 560,
  },
  longestStreak: 21,
  currentStreak: 8,
  codeContributions: [
    {
      company: "Concentric AI",
      period: "2026–Present",
      additions: 45212,
      deletions: 12491,
      commits: 280,
      prsReviewed: 95,
    },
    {
      company: "314e Corporation",
      period: "2023–2026",
      additions: 431596,
      deletions: 112782,
      commits: 3276,
      prsReviewed: 428,
    },
  ],
};

export const openSourcePrograms = [
  {
    name: "GirlScript Summer of Code",
    shortName: "GSSoC",
    role: "Supervisor",
    years: ["2022"],
    description:
      "Guided contributors and supervised project admins to tracks across multiple editions of this community-driven open-source program.",
    color: "from-orange-400 to-red-500",
    roleColor:
      "text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-950/40",
  },
  {
    name: "Kharagpur Winter of Code",
    shortName: "KWoC",
    role: "Mentor",
    years: ["2022"],
    description:
      "Mentored students through their first open-source contributions at IIT Kharagpur's annual winter program.",
    color: "from-blue-400 to-indigo-500",
    roleColor:
      "text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-950/40",
  },
  {
    name: "Social Winter of Code",
    shortName: "SWoC",
    role: "Contributor",
    years: ["2021", "2022"],
    description:
      "Contributed to open-source projects as part of the largest open-source program in India, earning recognition for impactful pull requests.",
    color: "from-purple-400 to-pink-500",
    roleColor:
      "text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/40",
  },
];

export const competitiveProgramming = {
  contests: [
    {
      name: "Google Kickstart",
      color: "from-blue-500 to-cyan-500",
      cert: "kickstart.png",
      results: [
        {
          round: "Round H 2022",
          rank: 830,
          participants: 30000,
          percentile: 98,
        },
        {
          round: "Round E 2022",
          rank: 1001,
          participants: 8500,
          percentile: 88,
        },
      ],
    },
    {
      name: "Meta Hacker Cup",
      color: "from-blue-600 to-indigo-600",
      cert: "hackercup.png",
      results: [
        {
          round: "Qualification Round 2022",
          rank: 2244,
          participants: 25000,
          percentile: 91,
        },
        {
          round: "Round 2 2021",
          rank: 2826,
          participants: 20000,
          percentile: 86,
        },
      ],
    },
    {
      name: "Access Denied Hackathon",
      color: "from-purple-500 to-pink-500",
      cert: "hackathon.png",
      results: [
        { round: "VIT 2021", rank: 2, participants: 708, percentile: 99 },
      ],
    },
    {
      name: "ICPC",
      color: "from-orange-500 to-red-500",
      cert: "icpc.png",
      results: [
        { round: "ICPC 2021", rank: 13, participants: 2596, percentile: 99.5 },
      ],
    },
  ],
  profiles: [
    {
      platform: "LeetCode",
      username: "vikhyatsingh",
      rating: 1756,
      solved: 499,
      badge: "Knight",
      streak: 82,
      color: "#FFA116",
      bg: "from-amber-400 to-orange-500",
    },
    {
      platform: "Codeforces",
      username: "Madara__Uchiha",
      rating: 1420,
      solved: 758,
      badge: "Specialist",
      streak: 111,
      color: "#1DA1F2",
      bg: "from-blue-500 to-cyan-500",
    },
    {
      platform: "CodeChef",
      username: "vikhyat_123",
      rating: 1807,
      solved: 239,
      badge: "4 Star",
      streak: 10,
      color: "#5B4638",
      bg: "from-amber-700 to-amber-900",
    },
    {
      platform: "HackerRank",
      username: "vikhyatsingh628",
      rating: 1875,
      solved: 180,
      badge: "5 Star",
      streak: 0,
      color: "#5B4638",
      bg: "from-yellow-200 to-green-900",
    },
  ],
};
