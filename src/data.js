// Edit your content here. Every section of the site reads from this file.

export const profile = {
  name: 'Witness Mugisha',
  fullName: 'Mugisha Witness Bienvenue',
  email: 'mugishawitness15@gmail.com',
  role: 'Full Stack Developer',
  headline: ['Building complete products, ', 'from interface to infrastructure.'],
  intro:
    'Full stack developer and student at Rwanda Coding Academy, building fast React interfaces and scalable APIs from Kigali.',
  photo: '/headshot.jpg',
}

// Pre-filled first message for email and WhatsApp.
export const contactMessage = "Hi Witness, I found your portfolio and I'd like to talk about a project."

export const socials = [
  { label: 'GitHub', href: 'https://github.com/wittns-ctrl' },
  { label: 'X', href: 'https://x.com/MWitness5379' },
  { label: 'WhatsApp', href: 'https://wa.me/250736752015' },
]

export const stack = [
  ['Re', 'React'], ['TS', 'TypeScript'], ['N', 'Node.js'], ['Ns', 'NestJS'], ['Py', 'Python'],
  ['F', 'FastAPI'], ['Pg', 'PostgreSQL'], ['M', 'MongoDB'], ['R', 'Redis'], ['D', 'Docker'],
]

export const services = [
  { icon: 'layers', title: 'Full Stack Web Apps', text: 'End-to-end products: React front ends wired to secure, well-structured APIs and databases.' },
  { icon: 'monitor', title: 'Frontend Development', text: 'Responsive, accessible interfaces in React and TypeScript that feel fast on every screen.' },
  { icon: 'server', title: 'Backend & APIs', text: 'RESTful services in Node.js, NestJS, Express and FastAPI, with JWT auth, roles and Swagger docs.' },
  { icon: 'db', title: 'Databases & Performance', text: 'Solid data models on PostgreSQL, MySQL and MongoDB, with Redis caching and BullMQ jobs.' },
]

export const about = [
  "I'm a full stack developer who builds scalable, efficient and user-centred applications. I work across the whole product: React and TypeScript on the front end, and Node.js, NestJS, Express, Python and FastAPI behind it.",
  "I care about clean architecture, secure authentication, well-documented APIs and interfaces that are a pleasure to use. I'm always learning, and I'm now growing into AI engineering so I can build intelligent solutions that make a real impact.",
]

export const facts = [
  { icon: 'pin', text: 'Kigali, Rwanda' },
  { icon: 'cap', text: 'Rwanda Coding Academy' },
  { icon: 'layers', text: 'Full Stack · Web & APIs' },
  { icon: 'sparkle', text: 'Learning AI/ML' },
]

// To add a screenshot: put the image in /public (e.g. public/supameal.png) and set image: '/supameal.png'
export const projects = [
  {
    name: 'Lectio',
    url: 'https://getlectio.vercel.app/',
    image: '/lectio.png',
    text: 'Free PC health monitor for Windows. Tracks temperatures, CPU and GPU load, memory and drives, and warns you as soon as something crosses a safe limit.',
  },
  {
    name: 'SupaMeal',
    url: 'https://supameal.vercel.app/',
    image: '/supameal.jpg',
    text: 'Restaurant ordering and management platform with a React front end and a NestJS/TypeScript backend.',
  },
  {
    name: 'Asphalt Redline',
    url: 'https://asphalt-redline.vercel.app/',
    image: '/asphalt-redline.jpg',
    text: 'Free 3D racing game for Windows, Linux and Android, built with Godot. 14 cars, four tracks by day or night, a championship mode and crash damage that stays on the car.',
  },
  {
    name: 'Sage',
    url: 'https://sage-seven-theta.vercel.app/',
    image: '/sage.jpg',
    text: 'AI study helper that explains any question at your level, with photo and PDF uploads, a code canvas, quizzes and flashcards. Built with Next.js, React, TypeScript, Tailwind CSS, Supabase (PostgreSQL) and Google Gemini, plus Android, Windows and Linux apps in React Native and Electron.',
  },
]

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++'] },
  { group: 'Frontend', items: ['React', 'HTML · CSS', 'Responsive UI', 'Vite', 'API integration'] },
  { group: 'Backend', items: ['Node.js · NestJS', 'Express · FastAPI', 'REST APIs', 'JWT · Auth', 'Swagger'] },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'] },
  { group: 'Tools', items: ['Git & GitHub', 'Docker · Linux', 'Postman', 'BullMQ · Cloudinary', 'Mongoose · SQLAlchemy'] },
  { group: 'Exploring', items: ['AI & ML', 'NumPy · Pandas', 'AI Engineering', 'Cloud', 'DevOps'] },
]

export const education = [
  {
    when: '2025 – Present',
    title: 'Rwanda Coding Academy',
    text: 'Software Programming and Embedded Systems. Focused on full stack development, API design and UI & UX design.',
  },
]
