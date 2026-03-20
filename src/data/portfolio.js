export const ME = {
  name: 'Pradnya Bhondivale',
  short: 'Pradnya',
  title: 'B.Tech Computer Engineering · VJTI Mumbai',
  email: 'pradnyabhondivale@gmail.com',
  phone: '+91 9137676400',
  github: 'https://github.com/pradnyabhondivale',
  linkedin: 'https://linkedin.com/in/pradnya-bhondivale',
  diplomaScore: '97.06%',
  cgpa: '7.52',
  resumeUrl: '/resume.pdf',
  leetcode: 'https://leetcode.com/u/pradnya_b07/',
  leetcodeHandle: 'pradnya_b07',
  collegeEmail: 'pbbhondivale_b25@ce.vjti.ac.in',
  bio: "Motivated B.Tech Computer Engineering student at VJTI Mumbai with a strong foundation in programming, software development, and problem-solving. Experienced in designing and implementing application-based solutions through academic projects and internship exposure. Demonstrates leadership, analytical thinking, and effective team collaboration — proven as Institute Topper and Class Representative.",
  collegeEmail: 'pbbhondivale_b25@ce.vjti.ac.in',
  leetcode: 'https://leetcode.com/u/pradnya_b07/',
  leetcodeHandle: 'pradnya_b07',
  interests: ['Hackathons', 'Startups', 'Teaching & Mentoring', 'Open Source', 'AI/ML Research', 'App Development'],
}

export const STATS = [
  { label: 'B.Tech CGPA',       value: '7.52',  icon: '📊', color: '#4ade80' },
  { label: 'Diploma Score',     value: '97%',   icon: '🏆', color: '#fbbf24' },
  { label: 'Projects Built',    value: '5',     icon: '🚀', color: '#60a5fa' },
  { label: 'Technologies',      value: '10+',   icon: '⚡', color: '#c084fc' },
  { label: 'Internship',        value: '1',     icon: '💼', color: '#f97316' },
  { label: 'Committees',        value: '3',     icon: '🎨', color: '#f472b6' },
]

export const APPS = [
  { id: 'home',     icon: '🏠', label: 'Home',      color: '#4ade80', desc: 'Dashboard'    },
  { id: 'about',    icon: '🤖', label: 'AI Twin',   color: '#f472b6', desc: 'Chat with me' },
  { id: 'projects', icon: '📁', label: 'Projects',  color: '#60a5fa', desc: '5 projects'   },
  { id: 'skills',   icon: '💡', label: 'Skills',    color: '#fbbf24', desc: 'Tech stack'   },
  { id: 'brain',    icon: '🧠', label: 'Skill Map', color: '#c084fc', desc: 'Neural graph' },
  { id: 'terminal', icon: '⚡', label: 'Terminal',  color: '#a3e635', desc: 'bash~'        },
  { id: 'timeline', icon: '⏳', label: 'Journey',   color: '#fb923c', desc: 'My path'      },
  { id: 'awards',   icon: '🏆', label: 'Vault',     color: '#fbbf24', desc: 'Achievements' },
  { id: 'contact',  icon: '📡', label: 'Contact',   color: '#34d399', desc: 'Reach out'    },
  { id: 'resume',   icon: '📄', label: 'Resume',    color: '#f472b6', desc: 'My CV'        },
]

export const PROJECTS = [
  {
    id: 1,
    name: 'Carbon Emission Calculator',
    sub: 'Working Project',
    emoji: '🌱',
    color: '#34d399',
    category: 'Web',
    complexity: 3,
    year: 2024,
    status: 'WORKING',
    desc: 'Developed a system to monitor and calculate carbon emissions. Generates analytical reports for sustainable decisions. Includes real-time data input and visualization.',
    problem: 'Individuals and organizations lack easy tools to track and understand their carbon footprint in real time.',
    whyStack: 'Python for data processing and analytics. Flask as a lightweight backend — no heavy framework needed for this scope. Matplotlib for generating visual reports directly from data.',
    stack: ['Python', 'Flask', 'Matplotlib', 'Pandas', 'SQLite'],
    impact: 'Generates analytical reports for sustainable decisions with real-time data input.',
    repo: 'https://github.com/pradnyabhondivale',
  },
  {
    id: 2,
    name: 'TryOnX',
    sub: 'AI-Based Virtual Try-On System · Working Project',
    emoji: '👗',
    color: '#4ade80',
    category: 'AI',
    complexity: 5,
    year: 2025,
    status: 'WORKING',
    desc: 'Uses computer vision for virtual product trials. Improves user experience in e-commerce platforms by letting customers virtually try on items before purchasing.',
    problem: 'E-commerce customers cannot try products before buying, leading to high return rates and poor purchase confidence.',
    whyStack: 'Computer vision (OpenCV) for real-time image processing. Python for CV pipeline — best ecosystem for this. Flutter for the mobile frontend to reach both Android and iOS.',
    stack: ['Python', 'OpenCV', 'Computer Vision', 'Flutter'],
    impact: 'Improves user experience in e-commerce platforms with virtual product trials.',
    repo: 'https://github.com/pradnyabhondivale',
  },
  {
    id: 3,
    name: 'Authenix',
    sub: 'Voice and Face Authentication',
    emoji: '🔐',
    color: '#f43f5e',
    category: 'Android',
    complexity: 4,
    year: 2025,
    status: 'BUILT',
    desc: 'Flutter application with dual biometric authentication. Enhanced security using voice recognition and facial recognition together for stronger identity verification.',
    problem: 'Single-factor authentication (just face or just password) is vulnerable. Dual biometrics significantly raises the security bar.',
    whyStack: 'Flutter for cross-platform mobile development — one codebase for both Android and iOS. Built-in ML Kit for on-device biometric processing without sending data to servers.',
    stack: ['Flutter', 'Dart', 'Voice Recognition', 'Face Recognition', 'ML Kit'],
    impact: 'Dual biometric authentication enhances security through combined voice and facial recognition.',
    repo: 'https://github.com/pradnyabhondivale',
  },
  {
    id: 4,
    name: 'AttendEase',
    sub: 'Student Attendance System',
    emoji: '📋',
    color: '#f59e0b',
    category: 'Web',
    complexity: 2,
    year: 2024,
    status: 'WORKING',
    desc: 'Flask-based system for attendance tracking. Supports Excel and CSV export for easy record management and institutional reporting.',
    problem: 'Manual attendance is time-consuming, error-prone, and hard to export for institutional records.',
    whyStack: 'Flask — lightweight and quick to deploy for a focused tool. SQLite for simple, self-contained data storage. openpyxl for Excel export without external dependencies or licensing.',
    stack: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'openpyxl'],
    impact: 'Streamlines attendance tracking with Excel and CSV export support.',
    repo: 'https://github.com/pradnyabhondivale',
  },
  {
    id: 5,
    name: 'PolyDocGen',
    sub: 'Automated Document Generation Application',
    emoji: '📄',
    color: '#8b5cf6',
    category: 'Android',
    complexity: 3,
    year: 2025,
    status: 'BUILT',
    desc: 'Android app for automated document generation. Uses templates and dynamic input forms to generate structured documents quickly and accurately.',
    problem: 'Generating repetitive structured documents (forms, letters, certificates) manually wastes time and introduces errors.',
    whyStack: 'Java for Android — stable, well-supported for Android Studio projects. XML layouts for clean, maintainable UI. SQLite to store templates offline so the app works without internet.',
    stack: ['Java', 'Android Studio', 'XML', 'SQLite'],
    impact: 'Automates document generation using templates and dynamic input forms.',
    repo: 'https://github.com/pradnyabhondivale',
  },
]

export const SKILL_NODES = [
  { id: 'py',      name: 'Python',     level: 72, color: '#4ade80', x: 200, y: 80,  r: 30, cat: 'lang'     },
  { id: 'c',       name: 'C / C++',    level: 70, color: '#60a5fa', x: 90,  y: 140, r: 27, cat: 'lang'     },
  { id: 'java',    name: 'Java',        level: 68, color: '#fb923c', x: 340, y: 70,  r: 26, cat: 'lang'     },
  { id: 'php',     name: 'PHP',         level: 45, color: '#a78bfa', x: 460, y: 90,  r: 20, cat: 'lang'     },
  { id: 'js',      name: 'JavaScript',  level: 50, color: '#fbbf24', x: 570, y: 70,  r: 21, cat: 'lang'     },
  { id: 'html',    name: 'HTML/CSS',    level: 75, color: '#f472b6', x: 150, y: 230, r: 28, cat: 'web'      },
  { id: 'xml',     name: 'XML',         level: 65, color: '#e879f9', x: 300, y: 215, r: 22, cat: 'web'      },
  { id: 'flutter', name: 'Flutter',     level: 65, color: '#38bdf8', x: 430, y: 200, r: 25, cat: 'mobile'   },
  { id: 'android', name: 'Android',     level: 65, color: '#fdba74', x: 560, y: 210, r: 24, cat: 'mobile'   },
  { id: 'flask',   name: 'Flask',       level: 68, color: '#86efac', x: 100, y: 350, r: 25, cat: 'backend'  },
  { id: 'sql',     name: 'SQL',         level: 70, color: '#67e8f9', x: 240, y: 365, r: 26, cat: 'backend'  },
  { id: 'git',     name: 'Git/GitHub',  level: 72, color: '#fca5a5', x: 390, y: 340, r: 26, cat: 'tools'    },
  { id: 'vsc',     name: 'VS Code',     level: 85, color: '#93c5fd', x: 520, y: 350, r: 28, cat: 'tools'    },
  { id: 'latex',   name: 'LaTeX',       level: 60, color: '#d8b4fe', x: 630, y: 310, r: 20, cat: 'tools'    },
  { id: 'cv',      name: 'OpenCV',      level: 60, color: '#c084fc', x: 160, y: 460, r: 23, cat: 'ai'       },
]

export const SKILL_EDGES = [
  ['py','flask'],['py','cv'],['c','py'],['java','android'],
  ['flutter','android'],['html','flask'],['sql','flask'],
  ['git','vsc'],['xml','android'],['xml','flutter'],
]

export const EDUCATION = [
  {
    year: '2025 – Present',
    degree: 'Bachelor of Technology in Computer Engineering',
    inst: 'VJTI Mumbai',
    detail: 'CGPA: 7.52 · Mumbai University',
    icon: '🎓',
    accent: '#4ade80',
  },
  {
    year: '2022 – 2025',
    degree: 'Diploma in Information Technology',
    inst: 'Government Polytechnic Thane',
    detail: '97.06% · Institute Topper · Class Representative (CR)',
    icon: '🥇',
    accent: '#f59e0b',
  },
  {
    year: '2022',
    degree: 'SSC',
    inst: 'SV Joshi School, Dombivli',
    detail: '88.80% · Maharashtra Board',
    icon: '📘',
    accent: '#8b5cf6',
  },
]

export const EXPERIENCE = [
  {
    role: 'Python Intern',
    company: 'V2V EdTech LLP',
    period: 'Jun 2024 – Jul 2024',
    icon: '🐍',
    accent: '#4ade80',
    bullets: [
      'Developed problem-solving skills through hands-on Python programming.',
      'Applied structured logic and clean coding practices.',
      'Built project: Next Gen Gaming.',
    ],
  },
]

export const SKILLS = {
  'Programming Languages': [
    { n: 'Python',      v: 72, i: '🐍' },
    { n: 'C',           v: 70, i: '⚙️' },
    { n: 'C++',         v: 70, i: '⚙️' },
    { n: 'Java',        v: 68, i: '☕' },
    { n: 'PHP (Basic)', v: 45, i: '🐘' },
  ],
  'Web Technologies': [
    { n: 'HTML',               v: 75, i: '🌐' },
    { n: 'CSS',                v: 72, i: '🎨' },
    { n: 'JavaScript (Basic)', v: 50, i: '⚡' },
    { n: 'XML',                v: 65, i: '📄' },
  ],
  'Database & Tools': [
    { n: 'SQL',                v: 70, i: '🗃️' },
    { n: 'Git & GitHub',       v: 72, i: '🐙' },
    { n: 'Android Studio',     v: 65, i: '📱' },
    { n: 'Visual Studio Code', v: 85, i: '💻' },
    { n: 'LaTeX',              v: 60, i: '📝' },
  ],
  'Frameworks & Platforms': [
    { n: 'Flask',              v: 68, i: '🌶️' },
    { n: 'Flutter',            v: 65, i: '💙' },
    { n: 'OpenCV',             v: 60, i: '👁️' },
    { n: 'Android (Java)',     v: 65, i: '🤖' },
  ],
}

export const ACHIEVEMENTS = [
  {
    icon: '🏆',
    title: 'Institute Topper',
    org: 'Government Polytechnic Thane',
    year: '2025',
    detail: 'Scored 97.06% — highest in the institute.',
    color: '#fbbf24',
    big: true,
  },
  {
    icon: '🎓',
    title: 'Class Representative (CR)',
    org: 'Government Polytechnic Thane',
    year: '2022 – 2025',
    detail: 'Elected Class Rep for all 3 years of Diploma.',
    color: '#4ade80',
  },
  {
    icon: '🌱',
    title: 'Inheritance Mentorship Program',
    org: 'VJTI Mumbai',
    year: '2025',
    detail: 'Selected as Mentee in VJTI\'s internal mentorship program.',
    color: '#8b5cf6',
  },
  {
    icon: '🎨',
    title: 'Technovanza Committee',
    org: 'VJTI Tech Fest',
    year: '2025',
    detail: 'Member — Design and Fine Arts committee.',
    color: '#60a5fa',
  },
  {
    icon: '📢',
    title: 'Rangwardhan Committee',
    org: 'VJTI Cultural Fest',
    year: '2025',
    detail: 'Member — Public Relations committee.',
    color: '#f472b6',
  },
  {
    icon: '💼',
    title: 'Python Internship',
    org: 'V2V EdTech LLP',
    year: 'Jun – Jul 2024',
    detail: 'Completed internship, built Next Gen Gaming project.',
    color: '#f97316',
  },
]

export const TIMELINE = [
  { year: '2022',      title: 'SSC — 88.80%',            detail: 'SV Joshi School, Dombivli · Maharashtra Board',                      icon: '📘', color: '#8b5cf6', level: 1 },
  { year: '2022',      title: 'Diploma IT Starts',        detail: 'Government Polytechnic Thane — B.Sc. IT pathway',                    icon: '📗', color: '#60a5fa', level: 2 },
  { year: '2022–25',   title: 'Class Representative',     detail: 'Elected CR for all 3 years — leadership + coordination',             icon: '🎓', color: '#4ade80', level: 3 },
  { year: 'Jun–Jul 2024', title: 'Python Intern',         detail: 'V2V EdTech LLP — hands-on Python, built Next Gen Gaming',            icon: '💼', color: '#f97316', level: 4 },
  { year: '2025',      title: 'Diploma Topper 🏆',        detail: '97.06% · Institute Topper · Government Polytechnic Thane',           icon: '🥇', color: '#fbbf24', level: 5 },
  { year: '2025',      title: 'B.Tech CSE — VJTI Mumbai', detail: 'Lateral entry into India\'s oldest engineering college · CGPA 7.52', icon: '🏛️', color: '#f472b6', level: 6 },
  { year: '2025',      title: 'Committees + Mentorship',  detail: 'Technovanza · Rangwardhan · Inheritance Mentorship Program',         icon: '🌱', color: '#34d399', level: 7 },
]

export const INTERESTS = [
  { icon: '🏆', title: 'Hackathons',          detail: 'Love the energy of building under pressure. Looking to compete in national-level hackathons.' },
  { icon: '🚀', title: 'Startups',            detail: 'Interested in the startup ecosystem — building products that solve real problems from scratch.' },
  { icon: '👩‍🏫', title: 'Teaching & Mentoring', detail: 'Enjoy explaining concepts clearly. Was Class Rep, now a mentee — aspire to mentor others too.' },
  { icon: '🌐', title: 'Open Source',          detail: 'Want to contribute to open-source projects and build tools the community actually uses.' },
  { icon: '🤖', title: 'AI / ML',              detail: 'Exploring computer vision (already used in TryOnX) and want to go deeper into ML pipelines.' },
  { icon: '📱', title: 'App Development',      detail: 'Building Android and Flutter apps that are functional, clean, and solve real daily problems.' },
]


export const CREATIVE_WORKS = [
  {
    id: 1,
    title: 'Sketch Work',
    type: 'Drawing',
    img: '/art/art1.svg',   // 👉 Replace with: /art/art1.jpg (your actual photo)
    desc: 'Pencil sketching — trains my eye for proportion, detail, and spatial reasoning.',
    skill: 'Sharpens problem visualization and UI layout thinking.',
    color: '#f472b6',
  },
  {
    id: 2,
    title: 'Painting',
    type: 'Painting',
    img: '/art/art2.svg',   // 👉 Replace with: /art/art2.jpg (your actual photo)
    desc: 'Acrylic / watercolor painting — working with color, composition, and mood.',
    skill: 'Color theory directly improves UI/UX design sense and visual hierarchy.',
    color: '#c084fc',
  },
  {
    id: 3,
    title: 'Digital Design',
    type: 'Design',
    img: '/art/art3.svg',   // 👉 Replace with: /art/art3.jpg (your actual photo)
    desc: 'Design work from Technovanza committee — posters, event graphics, visual assets.',
    skill: 'Designing for real events builds layout, typography, and brand thinking.',
    color: '#60a5fa',
  },
  {
    id: 4,
    title: 'Creative Sketching',
    type: 'Drawing',
    img: '/art/art4.svg',   // 👉 Replace with: /art/art4.jpg (your actual photo)
    desc: 'Concept sketches and ideation drawings — turning ideas into visual form.',
    skill: 'Translating abstract ideas to visuals is core to good system design.',
    color: '#34d399',
  },
]



export const AI_INTENTS = {
  projects: { keys: ['project', 'build', 'carbon', 'tryonx', 'authenix', 'attendease', 'polydocgen', 'mission'], replies: ["I've built 5 real projects: Carbon Emission Calculator, TryOnX (AI virtual try-on), Authenix (dual biometric auth), AttendEase (attendance system), and PolyDocGen (Android doc generator). Open the Projects folder to explore them!", "5 projects shipped! My most technical one is TryOnX — uses computer vision to virtually try on products. Want details on any specific project?"] },
  skills: { keys: ['skill', 'tech', 'language', 'know', 'code', 'python', 'java', 'flutter', 'flask', 'stack'], replies: ["My skills from the resume: Python, C, C++, Java, PHP — languages. HTML, CSS, JavaScript, XML — web. SQL, Git, Android Studio, VS Code, LaTeX — tools. Flask, Flutter, OpenCV for frameworks!", "Core languages: Python, C/C++, Java. For mobile: Flutter + Android Studio. Web: Flask, HTML/CSS. I also work with SQL and Git regularly."] },
  vjti: { keys: ['vjti', 'college', 'university', 'mumbai', 'btech'], replies: ["VJTI Mumbai — Veermata Jijabai Technological Institute, est. 1887! One of India's most prestigious engineering colleges. I got in through lateral entry after scoring 97.06% in my Diploma as Institute Topper 🏆", "I joined VJTI Mumbai for B.Tech Computer Engineering in 2025 via lateral entry. Current CGPA: 7.52. Also part of Technovanza and Rangwardhan committees!"] },
  diploma: { keys: ['diploma', 'topper', '97', 'polytechnic', 'gpt', 'percentage'], replies: ["I scored 97.06% in Diploma IT at Govt. Polytechnic Thane — that made me the Institute Topper! I also served as Class Representative for all 3 years 🏆", "Diploma IT, 2022–2025, Govt. Polytechnic Thane. 97.06% — highest in my institute. Class Rep throughout. Super proud of that journey!"] },
  internship: { keys: ['intern', 'v2v', 'edtech', 'work', 'experience', 'job'], replies: ["I interned at V2V EdTech LLP from June to July 2024 as a Python Intern. I worked on problem-solving through hands-on Python, applied clean coding practices, and built 'Next Gen Gaming' as my project!", "My internship was at V2V EdTech LLP — Python development, clean code practices, and I shipped a project called Next Gen Gaming by the end of it."] },
  hackathon: { keys: ['hackathon', 'hack', 'compete', 'startup', 'teach', 'mentor', 'interest', 'open source'], replies: ["I'm super interested in hackathons, startups, teaching/mentoring, and open source! I love building under pressure and the idea of creating something from zero. Check out the Interests section in my resume!", "Hackathons and startups excite me a lot — I love fast-paced building. I also enjoy teaching (was Class Rep, now a mentee who wants to mentor others). Open source is on my roadmap!"] },
  contact: { keys: ['contact', 'email', 'phone', 'reach', 'hire', 'linkedin', 'github'], replies: ["Reach me at: pradnyabhondivale@gmail.com | +91 9137676400 | GitHub: pradnyabhondivale | LinkedIn: pradnya-bhondivale. I reply fast!", "Open the Contact window to send a message! Or email directly: pradnyabhondivale@gmail.com 📧"] },
  creative: { keys: ['hobby', 'hobbies', 'draw', 'paint', 'art', 'creative', 'design', 'beyond', 'interest', 'passion'], replies: ["Yes! I enjoy drawing and painting 🎨 It's not just a hobby — sketching helps me visualize UI layouts before coding, and color sense from painting helps me design better interfaces. Creative thinking = better problem solving!", "I draw and paint in my free time! It directly improves my design thinking — I sketch wireframes, think visually about UI, and approach problems like an artist: see the whole picture first, then the details."] },
    hello: { keys: ['hi', 'hello', 'hey', 'hola', 'sup'], replies: ["Hey! 👋 I'm Pradnya's digital twin. Ask me about my projects, skills, VJTI, or interests!", "Hello! 😊 Ask me anything — projects, tech stack, my journey, or what I'm interested in!"] },
  creative: { keys: ['hobby', 'hobbies', 'draw', 'drawing', 'paint', 'painting', 'art', 'creative', 'design', 'sketch'], replies: ["Yes! I enjoy drawing and painting 🎨 It's not just a hobby — drawing improves my visualization and problem-solving. Painting sharpens my color sense which directly helps with UI/UX design. I also did design work for VJTI's Technovanza committee. Check the Creative Zone window!", "I sketch, paint, and do design work! Creativity and coding go hand-in-hand for me — both need the ability to visualize and build something from nothing. Open the Creative Zone to see my work!"] },
  easter: { keys: ['easter', 'egg', 'secret', 'hidden', 'cheat'], replies: ["🥚 Easter eggs in the OS! Try these terminal commands: whoami, matrix, sudo, konami, 'ls -la secrets', 'cat .hidden'. Also press Shift+D for dev mode, or try the Konami code: ↑↑↓↓←→←→BA!"] },
  default: { keys: [], replies: ["Try asking about: my projects, skills, VJTI, diploma, internship, hackathons, or contact info!", "I know everything about Pradnya! Ask: 'show projects', 'what tech stack', 'about VJTI', 'hackathon interests', 'contact info' 😊", "Tip: Open the Terminal and type 'help' for all commands, or 'easter' for hidden secrets 🥚"] },
}

export const TERMINAL_CMDS = {
  help: `PradnyaOS 5.0 — Commands
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 about        Who is Pradnya?
 projects     All 5 projects
 skills       Tech stack
 interests    What I love
 stats        Quick numbers
 timeline     Career path
 awards       Achievements
 contact      Get in touch
 creative     Art & expression
 devmode      🔒 secret
 clear        Clear screen
 whoami       Try it...
 sudo         Restricted 👀
 matrix       Go deeper
 easter       🥚 Hints
━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
  about: `┌─ IDENTITY ──────────────────────┐
│ Name:    Pradnya Bhondivale     │
│ College: VJTI Mumbai            │
│ Degree:  B.Tech CSE · 1st Year  │
│ CGPA:    7.52                   │
│ Diploma: 97.06% · TOPPER 🏆     │
│ Status:  open_to_opportunities  │
│ Email:   pradnyabhondivale      │
│          @gmail.com             │
└─────────────────────────────────┘`,
  projects: `[1] 🌱 Carbon Emission Calculator  Flask + Python + Matplotlib
[2] 👗 TryOnX                      Computer Vision + Flutter
[3] 🔐 Authenix                    Flutter + Voice + Face Auth
[4] 📋 AttendEase                  Flask + SQLite (with export)
[5] 📄 PolyDocGen                  Java + Android + SQLite
[*] 🎮 Next Gen Gaming             Python + Pygame (Internship)`,
  skills: `LANGUAGES:  Python · C · C++ · Java · PHP(Basic)
WEB:        HTML · CSS · JavaScript(Basic) · XML
DATABASE:   SQL
TOOLS:      Git · GitHub · Android Studio · VS Code · LaTeX
FRAMEWORKS: Flask · Flutter · OpenCV(Basic)`,
  interests: `🏆 Hackathons      — love building under pressure
🚀 Startups        — zero-to-one product thinking
👩‍🏫 Teaching         — was CR 3yrs, now mentee → future mentor
🌐 Open Source     — want to contribute & build for community
🤖 AI / ML         — CV already used in TryOnX, want to go deeper
📱 App Development — Android & Flutter, functional + clean`,
  stats: `┌─ QUICK STATS ──────────────────┐
│ B.Tech CGPA  : 7.52            │
│ Diploma      : 97.06% TOPPER   │
│ Projects     : 5 built         │
│ Internship   : V2V EdTech 2024 │
│ Committees   : 3 (VJTI)        │
│ Mentorship   : Inheritance     │
└────────────────────────────────┘`,
  timeline: `2022       SSC (88.80%) — SV Joshi School, Dombivli
2022       Diploma IT — Govt. Polytechnic Thane
2022–25    Class Representative (CR) — 3 years
Jun–Jul 24 Python Intern — V2V EdTech LLP
2025       Diploma: 97.06% 🏆 INSTITUTE TOPPER
2025       B.Tech CSE — VJTI Mumbai (CGPA 7.52)
2025       Technovanza + Rangwardhan + Inheritance Mentee`,
  awards: `🏆 INSTITUTE TOPPER   97.06% — Govt. Poly Thane (2025)
🎓 CLASS REP 3 YRS    Govt. Poly Thane (2022–25)
🌱 INHERITANCE MENTEE VJTI Mumbai (2025)
🎨 TECHNOVANZA        Design & Fine Arts — VJTI (2025)
📢 RANGWARDHAN        Public Relations — VJTI (2025)
💼 PYTHON INTERN      V2V EdTech LLP (Jun–Jul 2024)`,
  creative: `BEYOND CODE — Creative Side
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Hobbies:    Drawing · Painting · Design
 Connection:
   ✏️  Drawing    → UI/UX visualization
   🎨  Painting   → color & design sense
   🖌️  Design     → problem breakdown

 "Creativity isn't separate from coding.
  It IS the coding." — Pradnya
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    contact: `📧 Email:    pradnyabhondivale@gmail.com
🎓 College:   pbbhondivale_b25@ce.vjti.ac.in
🧩 LeetCode:  leetcode.com/u/pradnya_b07/
📞 Phone:    +91 9137676400
🐙 GitHub:   github.com/pradnyabhondivale
💼 LinkedIn: linkedin.com/in/pradnya-bhondivale`,
  whoami: `> Checking credentials...
> ██████████ 100%
>
> You are not Pradnya.
> But Pradnya is:
>   Institute Topper 🏆
>   VJTI B.Tech CSE 🎓
>   Python & Android dev 💻
>   Open to internships + hackathons 🚀`,
  sudo: `sudo: permission denied
> Nice try 😄
> Contact Pradnya for access:
> pradnyabhondivale@gmail.com`,
  matrix: `Initiating sequence...
01001100 01101111 01101100
> Wake up...
> The portfolio has you.
> Type 'devmode' to go deeper 🐇`,
  easter: `🥚 Easter Egg Guide
━━━━━━━━━━━━━━━━━━━
1. whoami          — identity check
2. matrix          — rabbit hole
3. sudo            — try to hack
4. ls -la secrets  — hidden files
5. cat .hidden     — origin story
6. Konami code     — ↑↑↓↓←→←→BA
7. Shift+D         — dev mode
8. Clock × 3       — surprise!
━━━━━━━━━━━━━━━━━━━`,
  devmode: `> 🔓 DEV MODE
>
> OS:        PradnyaOS 5.0
> Stack:     React 18 + Framer Motion + Vite
> Windows:   Draggable, zIndex managed
> AI:        Intent-based NLP chatbot
> Easter:    8 hidden
> Konami:    Implemented ✓
> Press Shift+D to close`,
  konami: `🎮 KONAMI CODE ACCEPTED!
> Achievement unlocked: Gamer Detected 🎮
> +30 lives added
> Fun fact: Pradnya added this at 2am.`,
  'ls -la secrets': `drwxr-xr-x  pradnya  upcoming_projects/
-rw-r--r--  pradnya  hackathon_ideas.txt
-rw-r--r--  pradnya  startup_notes.md
-rw-------  pradnya  .future_plans [LOCKED]
-rw-r--r--  pradnya  chai_count: 9999+
> cat hackathon_ideas.txt
"Smart attendance with face recognition.
 Carbon tracker mobile app.
 Ed-tech platform for rural students."`,
  'cat .hidden': `> Decrypting...
> 🔓 ORIGIN STORY
>
> "I wrote my first program in my diploma.
>  Solved my first real problem with AttendEase.
>  Built my first AI project with TryOnX.
>  97.06% and Institute Topper later,
>  here I am at VJTI — just getting started."`,
  'sudo make me a sandwich': `> sudo: Fine.
>
> 🥪 Sandwich generated.
> Ingredients: Python + 2am + WiFi + chai
>
> 🎉 Achievement: "Make me a sandwich" unlocked`,
  clear: '__CLEAR__',
}