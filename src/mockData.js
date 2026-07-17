export const INITIAL_PROFILE = {
  name: "Alex Johnson",
  department: "Information Technology",
  year: "2nd Year",
  bio: "Enthusiastic developer interested in frontend aesthetics, UI/UX, and creative web development. Always down to join cool projects!",
  skills: ["Javascript", "React", "CSS Animations", "Figma", "Git"],
  github: "https://github.com/alexj-dev",
  leetcode: "https://leetcode.com/alexj_codes",
  codeforces: "https://codeforces.com/profile/alex_cf",
  linkedin: "https://linkedin.com/in/alexjohnson-dev",
  achievements: "Winner of HackHarvard 2025 (Best Design Category), open-source contributor."
};

export const DEFAULT_PROJECTS = [
  {
    id: "proj-1",
    title: "EcoSphere: Gamified Carbon Tracker",
    leaderName: "Sarah Jenkins",
    type: "Hackathon",
    description: "An app that gamifies reducing your carbon footprint. Users scan receipts, log travel, and compete in local leaderboards. Building this for the upcoming GreenTech Hackathon. Looking for UI/UX designers and backend developers to structure the DB schema.",
    skills: ["React Native", "Node.js", "MongoDB", "Figma", "TailwindCSS"],
    teamSize: 4,
    deadline: "2026-08-10"
  },
  {
    id: "proj-2",
    title: "NeuroPath: Brain Tumor Segmenter",
    leaderName: "Dr. Ryan Vance",
    type: "Research Project",
    description: "Developing a lightweight convolutional neural network to automatically segment MRI scans for tumor detection. The goal is a web portal where doctors upload scans and view 3D bounding boxes. Funded by the university CS department.",
    skills: ["Python", "PyTorch", "Flask", "React", "Three.js", "Docker"],
    teamSize: 3,
    deadline: "2026-09-01"
  },
  {
    id: "proj-3",
    title: "DeFi Split: Smart Bill Sharing",
    leaderName: "Karthik Mehta",
    type: "Startup / Side Project",
    description: "A decentralized app to split bills among friends using stablecoins. Solves cross-border peer-to-peer payments without heavy bank transfer fees. Already have smart contracts written, need a clean frontend and Web3 wallet integration.",
    skills: ["React", "Solidity", "Ethers.js", "Web3.js", "CSS Grid"],
    teamSize: 3,
    deadline: "2026-08-30"
  },
  {
    id: "proj-4",
    title: "OmniSearch: AI Academic Copilot",
    leaderName: "Elena Rostova",
    type: "Course Project",
    description: "Final project for CS 401 (Advanced AI). Building a semantic search engine over university research papers using vector embeddings. Needs a rich dashboard to display query graphs, citations, and summaries.",
    skills: ["Python", "FastAPI", "React", "PostgreSQL", "LangChain", "OpenAI API"],
    teamSize: 4,
    deadline: "2026-07-28"
  }
];

export const DEFAULT_APPLICANTS = [
  {
    id: "app-1",
    projectId: "user-proj-placeholder", // Will map to any project created by user, or let's map it dynamically
    projectName: "Next-Gen Fintech App",
    applicantProfile: {
      name: "Sophia Chen",
      department: "Computer Science",
      year: "3rd Year",
      bio: "Passionate full-stack developer with 3 hackathon wins. Love building smooth interactive user interfaces and optimizing REST APIs.",
      skills: ["React", "TypeScript", "Node.js", "CSS Animations", "PostgreSQL"],
      github: "https://github.com/sophiachen",
      leetcode: "https://leetcode.com/sophiac",
      codeforces: "https://codeforces.com/profile/sophia_cf",
      linkedin: "https://linkedin.com/in/sophiachen",
      achievements: "Winner of Global Hack 2025, Google DSC Technical Lead, open-source contributor."
    },
    message: "Hey! I've worked on similar fintech dashboards in the past and would love to build the frontend and state integration for this project. Let me know if we can connect!",
    status: "pending"
  },
  {
    id: "app-2",
    projectId: "user-proj-placeholder",
    projectName: "Next-Gen Fintech App",
    applicantProfile: {
      name: "Marcus Aurelius",
      department: "Electrical Engineering",
      year: "4th Year",
      bio: "Hardware enthusiast turning coder. Extensive knowledge of real-time systems, WebSockets, and low-latency database queries.",
      skills: ["Python", "C++", "Rust", "WebSockets", "Redis", "Docker"],
      github: "https://github.com/marcus-codes",
      leetcode: "https://leetcode.com/marcus_a",
      codeforces: "https://codeforces.com/profile/stoic_coder",
      linkedin: "https://linkedin.com/in/marcus-aurelius",
      achievements: "Embedded Software Intern at Tesla, IEEE Student Branch Secretary."
    },
    message: "I can help with the backend scaling, WebSocket alerts, and setting up the CI/CD pipeline. Your project sounds super promising!",
    status: "pending"
  },
  {
    id: "app-3",
    projectId: "user-proj-placeholder",
    projectName: "Next-Gen Fintech App",
    applicantProfile: {
      name: "Aisha Patel",
      department: "Design & UX",
      year: "2nd Year",
      bio: "Visual designer transitioned to UI development. Focused on creating inclusive, accessible, and stunning user journeys.",
      skills: ["Figma", "HTML/CSS", "React", "Adobe Creative Suite", "TailwindCSS"],
      github: "https://github.com/aisha-designs",
      leetcode: "",
      codeforces: "",
      linkedin: "https://linkedin.com/in/aishapatel-ux",
      achievements: "1st Place in University Designathon, designed UI for 2 local student startups."
    },
    message: "I looked at the project description and immediately sketched out some layouts in Figma. I would love to craft a premium visual interface that makes our team stand out!",
    status: "pending"
  }
];

export const INITIAL_CHAT_MESSAGES = {
  "app-1": [
    { sender: "system", text: "Match made! Chat unlocked.", timestamp: "2026-07-17T10:00:00Z" },
    { sender: "Sophia Chen", text: "Hey! Thanks for accepting my application. I'm really excited to work on this together!", timestamp: "2026-07-17T10:01:00Z" },
    { sender: "You", text: "Hey Sophia, glad to have you on board! Your experience with fintech dashboards looks perfect.", timestamp: "2026-07-17T10:02:00Z" },
    { sender: "Sophia Chen", text: "Awesome. Do you want to set up a quick Zoom call to discuss the tech stack and distribute tasks?", timestamp: "2026-07-17T10:03:00Z" }
  ]
};
