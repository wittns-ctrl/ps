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
  // TODO: confirm the number may be public before publishing.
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
    name: 'SupaMeal',
    url: 'https://supameal.vercel.app/',
    image: null,
    text: 'Restaurant ordering and management platform with a React front end and a NestJS/TypeScript backend.',
    tech: ['React', 'NestJS', 'TypeScript'],
  },
  {
    name: 'UmucoCore',
    url: 'https://www.umucocore.rw/',
    image: null,
    text: 'A digital archive preserving and sharing Rwandan culture.',
    tech: ['Node.js', 'API'],
  },
]

// Prices are "starting from", in US dollars. `popular: true` gives a card the dark highlight.
export const pricing = [
  { name: 'Starter', price: 150, features: ['1–3 page website', 'Responsive design', 'Contact form', 'Deployed and live'] },
  { name: 'Business', price: 400, popular: true, features: ['4–8 pages', 'Editable content', 'SEO basics', '1 month of support'] },
  { name: 'Full Stack MVP', price: 800, features: ['React front end', 'API and database', 'Auth and dashboard', 'Deployment'] },
]

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++'] },
  { group: 'Frontend', items: ['React', 'HTML · CSS', 'Responsive UI', 'Vite', 'API integration'] },
  { group: 'Backend', items: ['Node.js · NestJS', 'Express · FastAPI', 'REST APIs', 'JWT · Auth', 'Swagger'] },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'] },
  { group: 'Tools', items: ['Git & GitHub', 'Docker · Linux', 'Postman', 'BullMQ · Cloudinary', 'Mongoose · SQLAlchemy'] },
  { group: 'Exploring', items: ['AI & ML', 'NumPy · Pandas', 'AI Engineering', 'Cloud', 'DevOps'] },
]

// TODO: add program name and start year.
export const education = [
  { when: 'Present', title: 'Rwanda Coding Academy', text: 'Student in software programming, focused on full stack development and API design.' },
]
