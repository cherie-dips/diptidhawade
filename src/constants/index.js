export const navLinks = [
  { id: 1, name: "Projects", hash: "projects" },
  { id: 2, name: "Experience", hash: "experience" },
  { id: 3, name: "Contact", hash: "contact" },
];

// CV PDF: place your cv.pdf in public/assets/cv.pdf
export const cvPdfUrl = '/assets/cv.pdf';

// Line above the name in the intro, next to a green dot. Edit or empty it as plans change.
export const heroStatus = 'Open to software and AI roles';

// ─── Hero ─────────────────────────────────────────────────────────────────
export const heroContent = {
  title: 'Dipti Dhawade',
  tagline: 'Computer Science & Artificial Intelligence | Plaksha University',
  description: `I’m a CS & AI student at Plaksha University, focused on building software that turns research into real products. My work spans full-stack development, AI/ML systems, and low-level programming — I’ve shipped RAG-powered chatbots, trained lightweight deep learning models for edge deployment, and designed robotic grippers for underwater manipulation. I’m a C/C++ enthusiast currently building my own scripting language, and I care about writing code that doesn’t just run fast but actually makes an impact.`,

  accomplishments: [
    'Millennium Fellow - Millennium Campus Network × United Nations, 2024',
    'GWiST Member - DS Brar Centre for Girls & Women in STEM, Plaksha University',
    'OxNet Scholar - Pembroke College, Oxford University, 2020',
    'Young Scholars Program - Ashoka University, 2020',
    'Vice Head Girl - Jawahar Navodaya Vidyalaya Ahmednagar',
    'Taekwondo National Inter-School Sports Competitor - Competed among 600+ schools',
  ],
};

export const plakshaUniversityUrl = 'https://www.plaksha.edu.in';
export const navBotWebsiteUrl = "https://navbot-web.onrender.com/";
export const notesWebsiteUrl = "https://cherie-dips.github.io/Interview.ai/#notes";
export const leetcodeUrl = "https://leetcode.com/u/LBQ7IYa12g/";
export const codechefUrl = "https://www.codechef.com/users/plaksha_cc_23";
export const githubUrl = "https://github.com/cherie-dips";
// ─── Travel Globe: cities (lat/lng, emoji) ─────────────────────────────────
export const cities = [
  {
    id: "london",
    name: "London",
    country: "UK",
    lat: 51.5074,
    lng: -0.1278,
    emoji: "🎡",
  },
  {
    id: "edinburgh",
    name: "Edinburgh",
    country: "Scotland",
    lat: 55.9533,
    lng: -3.1883,
    emoji: "🏰",
  },
  {
    id: "oxford",
    name: "Oxford",
    country: "UK",
    lat: 51.752,
    lng: -1.2577,
    emoji: "🎓",
  },
  {
    id: "brighton",
    name: "Brighton",
    country: "UK",
    lat: 50.8225,
    lng: -0.1372,
    emoji: "🎠",
  },
  {
    id: "noida",
    name: "Noida",
    country: "India",
    lat: 28.5355,
    lng: 77.391,
    emoji: "🏙️",
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    country: "India",
    lat: 30.7333,
    lng: 76.7794,
    emoji: "🌹",
  },
  {
    id: "pune",
    name: "Pune",
    country: "India",
    lat: 18.5204,
    lng: 73.8567,
    emoji: "🏯",
  },
  {
    id: "goa",
    name: "Goa",
    country: "India",
    lat: 15.2993,
    lng: 74.124,
    emoji: "🏖️",
  },
  {
    id: "bangalore",
    name: "Bangalore",
    country: "India",
    lat: 12.9716,
    lng: 77.5946,
    emoji: "🌿",
  },
  {
    id: "dehradun",
    name: "Dehradun",
    country: "India",
    lat: 30.3165,
    lng: 78.0322,
    emoji: "🏔️",
  },
  {
    id: "srikakulam",
    name: "Srikakulam",
    country: "India",
    lat: 18.2949,
    lng: 83.8938,
    emoji: "🌊",
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    country: "India",
    lat: 17.385,
    lng: 78.4867,
    emoji: "🕌",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    country: "India",
    lat: 19.076,
    lng: 72.8777,
    emoji: "🌆",
  },
  {
    id: "kolkata",
    name: "Kolkata",
    country: "India",
    lat: 22.5726,
    lng: 88.3639,
    emoji: "🌉",
  },
];

// ─── Contact ───────────────────────────────────────────
// Each link can have icon: 'linkedin' | 'github' | 'email' for logo display
export const contact = {
  email: 'diptidhawade2002@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dipti-dhawade-927a29214/', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/cherie-dips', icon: 'github' },
  ],
};

// ─── Experience ──────────────────────────────────────────────────────────────
export const experiences = [
  {
    role: 'Research Intern',
    organization: 'Indian School of Business (ISB)',
    duration: 'June 2026 – July 2026',
    description:
      'Developed a multi-dimensional vulnerability profiling framework for ~7,000 rural blocks across India, integrating 30+ indicators across exposure, sensitivity, and adaptive capacity under Prof. Ashwini Chhatre. Processed block-level datasets from satellite/remote sensing sources (CROPGRIDS, CHIRPS, CHIRTS, SoilGrids) and government surveys to assess climate vulnerability across these units.',
    tags: ['Python', 'Google Earth Engine', 'Data Analysis'],
  },
  {
    role: 'Intern',
    organization: 'Reimagining Higher Education Foundation, Plaksha University',
    duration: 'Oct 2024 – May 2025',
    description:
      "Coordinated high-stake events like Founders' Day and Foundation Day at Plaksha University & conducted campus tours for founders, prospective students, and visitors. Researched and managed prospect donors list to support fundraising.",
    tags: ['Event Management', 'Fundraising'],
  },
  {
    role: 'Intern',
    organization: 'Centre for Thinking, Language and Communication (CTLC), Plaksha University',
    duration: 'Sep 2023 – May 2024',
    description:
      'Reviewed and synthesized scholarly literature to support academic research papers.',
    tags: ['Research', 'Academic Writing'],
  },
  {
    role: 'Intern',
    organization: 'Action in Rural Technology and Service (ARTS), Srikakulam, Andhra Pradesh',
    duration: 'June 2023 – July 2023',
    description:
      'Researched economic and financial literacy in rural and tribal Savara communities; developed a project enabling small business creation, loan access, and sustainable income generation using local resources.',
    tags: ['Social Impact', 'Research'],
  },
];

// Filter chips above the project grid, in display order. Each project lists the ones it belongs to.
export const projectCategories = ['Systems', 'Full-stack', 'AI / ML', 'Robotics'];

// `slug` identifies the tile. `spotlight` is the media (an image you can enlarge, or a YouTube link);
// `texture` is a video file. `thumbnail` is the image shown on the tile (falls back to `spotlight`
// when that is an image, or the YouTube cover when it is a video). It is shown whole, in a box of
// its own shape; crop black bars out of video covers (see navbot.jpg) before using them.
// Shown in this order. The first project (of the current filter) gets the large spot; `award`
// appears in small caps above the title; `websiteLabel` names the `website` link (default "Live").
export const myProjects = [
  {
    title: 'NavBot — Chatbot for Any Website',
    slug: 'navbot',
    categories: ['Full-stack', 'AI / ML'],
    desc: 'An AI chatbot-as-a-service that lets any website owner add a Q&A assistant to their site with a single script tag. NavBot crawls and indexes the site, then answers visitor questions by text or voice using only that site\'s content, with source links.',
    subdesc:
      'An agentic RAG pipeline plans each question with Gemini, runs multi-query search over Pinecone, reranks results with a cross-encoder, and checks the live site when the index falls short. Owners get a dashboard with analytics, editable FAQs, and widget theming.',
    href: 'https://github.com/cherie-dips/NavBot',
    website: 'https://navbot-web.onrender.com/',
    websiteLabel: 'Try it live',
    spotlight: 'https://www.youtube.com/watch?v=dQ3EHuyKFAg',
    thumbnail: '/assets/projects/navbot.jpg', // the YouTube cover with its black side bars cropped off
    tags: [
      {
        id: 1,
        name: 'React',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Pinecone',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'Gemini',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'RAG',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'Grippers for Underwater Manipulation',
    slug: 'underwater-grippers',
    categories: ['Robotics'],
    desc: 'Designed and prototyped a general-purpose underwater gripper capable of grasping spherical, rigid, delicate, and slippery objects — addressing key challenges like water drag, surface slippage, and buoyancy.',
    subdesc:
      'Uses the fin-ray effect (inspired by ray-finned fish bone structure) for passive, load-distributing grasps. Designed and 3D printed in TPU/SLA, exploring worm-follower and rack-and-pinion actuation mechanisms for improved range and precision.',
    award: '3rd place, SP Dutt Award for Innovation and Impact',
    href: 'https://github.com/cherie-dips/gripping-underwater',
    spotlight: 'https://www.youtube.com/watch?v=HWLXG5a1gso',
    thumbnail: 'https://i.ytimg.com/vi/HWLXG5a1gso/maxresdefault.jpg',
    website: 'https://cherie-dips.github.io/gripping-underwater/',
    websiteLabel: 'Project site',
    tags: [
      {
        id: 1,
        name: '3D Design',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Soft Robotics',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'Electronics',
        path: '/assets/typescript.png',
      },
    ],
  },
  {
    title: 'Vision-Based Grasping with a Reconfigurable Gripper',
    slug: 'vision-grasping',
    categories: ['Robotics', 'AI / ML'],
    desc: 'A computer vision pipeline that lets a soft fin-ray gripper (4 fingers, or 2 with two removed) handle objects it has never seen. From camera images alone, it decides which gripper configuration to use, where to grasp and how hard to squeeze, tested on 31 everyday objects.',
    subdesc:
      'A vision-language model (RoboBrain 2.5) picks the fingers and the best grasp, VGGT rebuilds the object in 3D from a video, GraspGen-X proposes grasps and PyBullet tests the pick in simulation. A PointNet predicts the object\'s weight to set the grip force, and a ResNet-18 reads that force from a camera image of the bending finger (0.81 N error on unseen objects).',
    href: 'https://github.com/cherie-dips/CVP_Project',
    website: 'https://cherie-dips.github.io/CVP_Project/',
    websiteLabel: 'Project site',
    spotlight: '/assets/projects/cvp.png',
    thumbnail: '/assets/projects/cvp-1600.png',
    tags: [
      {
        id: 1,
        name: 'PyTorch',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Vision-Language Models',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: '3D Vision',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'PyBullet',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'Interview.ai — SDE Prep with an AI Study Assistant',
    slug: 'interview-ai',
    categories: ['Full-stack', 'AI / ML'],
    desc: 'An interview-prep platform with a 265-topic SDE roadmap (DSA, System Design, OS, CN, DBMS and more) paced into a personal calendar, plus course notes with an Ask AI tutor. Its Study AI tab answers questions from your own uploaded notes, including handwritten photos, citing the exact file and page.',
    subdesc:
      'A LlamaIndex RAG pipeline reads notes with Sarvam Vision OCR, runs hybrid keyword and vector search in Neon Postgres (pgvector), reranks with a cross-encoder, and has Gemini write grounded answers in English or 10 Indian languages. It also generates flashcards, quizzes and exam revision plans with spaced repetition.',
    href: 'https://github.com/cherie-dips/Interview.ai',
    website: 'https://cherie-dips.github.io/Interview.ai/',
    spotlight: '/assets/projects/interview-ai.png',
    tags: [
      {
        id: 1,
        name: 'React',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'FastAPI',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'LlamaIndex',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'pgvector',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'Borg Scheduler — Google\'s Cluster Scheduler in C++',
    slug: 'borg-scheduler',
    categories: ['Systems'],
    desc: 'The scheduler from Google\'s Borg paper (EuroSys 2015), written in C++17 and running a small live cluster you control from the browser. A Borgmaster places jobs on five Borglet machines, and every task runs as a real process in its own Linux cgroup.',
    subdesc:
      'The scheduler does feasibility checks, three scoring policies, priority preemption, fair turns between users and the paper\'s speed-ups (score cache, equivalence classes, relaxed randomization). Around it are quotas, rolling updates and five Borgmaster replicas with failover, plus a simulator that packs a slice of Google\'s public cluster trace (12,480 machines).',
    href: 'https://github.com/cherie-dips/Borg-Scheduler',
    spotlight: '/assets/projects/borg-scheduler.png',
    tags: [
      {
        id: 1,
        name: 'C++17',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Distributed Systems',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'Scheduling',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'Docker',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'Mobile-Hi-SAM — Lightweight Text Segmentation',
    slug: 'mobile-hi-sam',
    categories: ['AI / ML'],
    desc: 'A parameter-efficient hierarchical text segmentation model designed for edge deployment. Integrates MobileSAM\'s TinyViT encoder and Hi-SAM pipeline with a custom hierarchical decoder for word, line, and paragraph segmentation on the HierText dataset.',
    subdesc:
      'Achieved ~62% of Hi-SAM\'s Panoptic Quality (PQ) using only 12.6M parameters — an ≈98% reduction in model size — making it viable for on-device inference. Built with Python and PyTorch under Prof. Anupam Sobti.',
    href: 'https://github.com/cherie-dips/DL_Project',
    texture: '/assets/projects/mobile-hi-sam.mp4',
    thumbnail: '/assets/projects/mobile-hi-sam.png',
    tags: [
      {
        id: 1,
        name: 'Python',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'PyTorch',
        path: 'assets/tailwindcss.png',
      },
    ],
  },
  {
    title: 'ConcurrentFS — Crash-Safe File System in C++',
    slug: 'concurrentfs',
    categories: ['Systems'],
    desc: 'A file system written from scratch in C++17 that lives inside one ordinary file, with its own inodes, free-space bitmaps, directories, block cache and write-ahead log. Many threads can use it at once, and it survives being killed in the middle of a write.',
    subdesc:
      'Built stage by stage from OSTEP: per-inode reader/writer locks with hand-over-hand path lookup, a sharded LRU block cache, and redo-only crash recovery with group commit. Killed at 500 points in crash tests with fsck clean every time, and 16 concurrent threads run with zero ThreadSanitizer reports.',
    href: 'https://github.com/cherie-dips/FileSystem',
    website: 'https://cherie-dips.github.io/FileSystem/',
    websiteLabel: 'Docs',
    spotlight: '/assets/projects/ConcurrentFS.png',
    thumbnail: '/assets/projects/ConcurrentFS-1600.png',
    tags: [
      {
        id: 1,
        name: 'C++17',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Concurrency',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'Write-Ahead Log',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'Crash Recovery',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'Flagzen — 3D Custom Merch Store',
    slug: 'flagzen',
    categories: ['Full-stack'],
    desc: 'A full-stack store for custom-branded merchandise: shoppers rotate products in 3D, design them in a browser studio with logos, text and layers, and see the design projected onto the 3D model before ordering. Sellers upload glTF models, mark print spots, and get print-ready 300 DPI files with every order.',
    subdesc:
      'Built with React Three Fiber and Konva on a Node/Express and MongoDB backend, with Razorpay checkout (signature-verified webhooks, automatic refunds), Google sign-in, and optional Claude-powered design ideas. Deployed on Railway behind CI-gated deploys.',
    href: 'https://github.com/cherie-dips/eCommerceSite',
    website: 'https://ecommercesite-production-2842.up.railway.app',
    spotlight: '/assets/projects/flagzen.png',
    tags: [
      {
        id: 1,
        name: 'React',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'Three.js',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'Node.js',
        path: '/assets/typescript.png',
      },
      {
        id: 4,
        name: 'MongoDB',
        path: '/assets/framer.png',
      },
    ],
  },
  {
    title: 'Chronic Wound Status Assessment using AI',
    slug: 'chronic-wound',
    categories: ['AI / ML'],
    desc: 'An AI-based chronic wound monitoring system that uses microscopic images of pH-sensitive hydrogels to enable real-time, non-invasive pH estimation for chronic wound assessment.',
    subdesc:
      'Developed under Prof. Siddharth and Prof. Rucha Joshi, the pipeline implements ResNet-18 feature extraction combined with Random Forest classification to ensure robustness against imaging variability — enabling accessible, label-free wound diagnostics.',
    href: 'https://github.com/cherie-dips/MLPR_Project',
    spotlight: '/assets/projects/chronic-wound.png',
    tags: [
      {
        id: 1,
        name: 'Python',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'OpenCV',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'PyTorch',
        path: '/assets/typescript.png',
      },
    ],
  },
];