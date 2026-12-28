// Edit your content here. Every section of the site reads from this file.

export const profile = {
  name: 'Witness Mugisha',
  fullName: 'Mugisha Witness Bienvenue',
  email: 'mugishawitness15@gmail.com',
  role: 'Full Stack Developer',
  headline: 'Building complete products, from interface to infrastructure.',
  intro:
    'I design, build and ship web, mobile and desktop applications with TypeScript, Python and Go. Based in Kigali, studying at Rwanda Coding Academy.',
  availability: 'Open to full stack roles and freelance work',
  photo: '/portrait.jpg',
}

// Links in the top menu. Each id matches a section on the page.
export const nav = [
  { label: 'Work', id: 'work' },
  { label: 'Services', id: 'services' },
  { label: 'Skills', id: 'skills' },
  { label: 'About', id: 'about' },
]

// Pre-filled first message for email and WhatsApp.
export const contactMessage = "Hi Witness, I found your portfolio and I'd like to talk about a project."

export const socials = [
  { label: 'GitHub', href: 'https://github.com/wittns-ctrl' },
  { label: 'X', href: 'https://x.com/MWitness5379' },
  { label: 'WhatsApp', href: 'https://wa.me/250736752015' },
]

// Short list shown under the intro. The full list is in `skills` below.
export const stack = ['TypeScript', 'React', 'Next.js', 'NestJS', 'Python', 'FastAPI', 'Go', 'PostgreSQL', 'MongoDB', 'Docker']

export const services = [
  { icon: 'layers', title: 'Full stack web apps', text: 'Complete products in React and Next.js, connected to secure, well-structured APIs and databases.' },
  { icon: 'server', title: 'Backend and APIs', text: 'REST APIs in NestJS, Express and FastAPI, with authentication, role-based access and clear documentation.' },
  { icon: 'monitor', title: 'Mobile and desktop apps', text: 'Android apps in React Native, and Windows and Linux apps in Electron, built around the same product as the web.' },
  { icon: 'sparkle', title: 'AI features', text: 'Practical assistants built on Google Gemini, from study help to plain-language explanations of technical alerts.' },
]

export const about = [
  "I'm a full stack developer who takes products from first idea to live release. My work includes a PC health monitor, a restaurant ordering platform, an AI study helper and a 3D racing game.",
  "I care about clean architecture, secure authentication and interfaces that are easy to use. I'm now going deeper into AI engineering, so I can build intelligent tools that solve everyday problems.",
]

export const facts = [
  { label: 'Location', text: 'Kigali, Rwanda' },
  { label: 'Focus', text: 'Full stack development' },
  { label: 'Growing into', text: 'AI engineering' },
]

// To add a screenshot: put the image in /public (e.g. public/supameal.png) and set image: '/supameal.png'
export const projects = [
  {
    name: 'Lectio',
    kind: 'Windows app and web dashboard',
    url: 'https://getlectio.vercel.app/',
    image: '/lectio.png',
    text: 'Free PC health monitor for Windows. Tracks temperatures, CPU and GPU load, memory and drives, and warns you as soon as something crosses a safe limit.',
  },
  {
    name: 'SupaMeal',
    kind: 'Web platform',
    url: 'https://supameal.vercel.app/',
    image: '/supameal.jpg',
    text: 'Restaurant ordering and management platform covering menus, orders, table bookings, payments and reviews. React front end with a NestJS, TypeScript and MongoDB backend.',
  },
  {
    name: 'Asphalt Redline',
    kind: '3D game',
    url: 'https://asphalt-redline.vercel.app/',
    image: '/asphalt-redline.jpg',
    text: 'Free 3D racing game for Windows, Linux and Android, built with Godot. 14 cars, four tracks by day or night, a championship mode and crash damage that stays on the car.',
  },
  {
    name: 'Sage',
    kind: 'AI web, mobile and desktop app',
    url: 'https://sage-seven-theta.vercel.app/',
    image: '/sage.jpg',
    text: 'AI study helper that explains any question at your level, with photo and PDF uploads, a code canvas, quizzes and flashcards. Built with Next.js, React, TypeScript, Tailwind CSS, Supabase (PostgreSQL) and Google Gemini, plus Android, Windows and Linux apps in React Native and Electron.',
  },
]

export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'Java', 'C++'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'HTML & CSS', 'Vite', 'Framer Motion'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets', 'JWT & OAuth', 'Swagger'] },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Supabase', 'Mongoose', 'SQLAlchemy'] },
  { group: 'Mobile, desktop & games', items: ['React Native', 'Electron', 'Godot'] },
  { group: 'DevOps & testing', items: ['Docker', 'GitHub Actions', 'Linux', 'Vercel', 'Jest', 'Pytest'] },
  { group: 'Tools & services', items: ['Git & GitHub', 'Postman', 'Cloudinary', 'BullMQ'] },
  { group: 'AI', items: ['Google Gemini API'], learning: ['Machine learning', 'NumPy', 'Pandas'] },
]

export const education = [
  {
    when: '2025 – Present',
    title: 'Rwanda Coding Academy',
    text: 'Software Programming and Embedded Systems. Focused on full stack development, API design, and UI and UX design.',
  },
]
