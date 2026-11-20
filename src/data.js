// Edit your content here. Every section of the site reads from this file.

export const profile = {
  name: 'Witness Mugisha',
  fullName: 'Mugisha Witness Bienvenue',
  email: 'mugishawitness15@gmail.com',
  role: 'Backend Engineer · Aspiring AI Engineer',
  headline: ['Engineering the systems behind ', 'great products.'],
  intro:
    'Software developer and student at Rwanda Coding Academy, building scalable APIs and backend systems from Kigali.',
  photo: '/headshot.jpg',
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/wittns-ctrl' },
  { label: 'X', href: 'https://x.com/MWitness5379' },
  // TODO: confirm the number may be public before publishing.
  { label: 'WhatsApp', href: 'https://wa.me/250736752015' },
]

export const stack = [
  ['N', 'Node.js'], ['Ns', 'NestJS'], ['Py', 'Python'], ['F', 'FastAPI'],
  ['Pg', 'PostgreSQL'], ['M', 'MongoDB'], ['R', 'Redis'], ['D', 'Docker'],
]

export const services = [
  { icon: 'server', title: 'Backend Development', text: 'Robust, maintainable server-side apps with Node.js, NestJS, Express and FastAPI.' },
  { icon: 'code', title: 'API Design & Integration', text: 'RESTful APIs with JWT auth, role-based access and clear Swagger docs.' },
  { icon: 'db', title: 'Databases & Performance', text: 'Solid data models on PostgreSQL, MySQL and MongoDB, with Redis caching and BullMQ jobs.' },
  { icon: 'chip', title: 'AI & Data', note: '(exploring)', text: 'Data work with NumPy and Pandas, growing toward AI engineering.' },
]

export const about = [
  "I'm a software developer who builds scalable, efficient and user-centred applications. I specialise in backend engineering and API design, turning real-world problems into reliable systems with Node.js, NestJS, Express, Python and FastAPI.",
  "I care about clean architecture, secure authentication and well-documented APIs. I'm always learning, and I'm now growing into AI engineering so I can build intelligent solutions that make a real impact.",
]

export const facts = ['📍 Kigali, Rwanda', '🎓 Rwanda Coding Academy', '⚙️ Backend · APIs', '🤖 Learning AI/ML']

// To add a screenshot: put the image in /public (e.g. public/supameal.png) and set image: '/supameal.png'
export const projects = [
  {
    name: 'SupaMeal',
    url: 'https://supameal.vercel.app/',
    image: null,
    text: 'Restaurant ordering and management platform with a NestJS/TypeScript backend.',
    tech: ['NestJS', 'TypeScript', 'React'],
  },
  {
    name: 'UmucoCore',
    url: 'https://www.umucocore.rw/',
    image: null,
    text: 'A digital archive preserving and sharing Rwandan culture.',
    tech: ['Node.js', 'API'],
  },
  {
    name: 'D2A Health',
    url: 'https://d2a-health.vercel.app/',
    image: null,
    text: 'Digital health platform connecting patients with care.',
    tech: ['Node.js', 'API'],
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++'] },
  { group: 'Backend', items: ['Node.js · NestJS', 'Express · FastAPI', 'REST APIs', 'JWT · Auth', 'Swagger'] },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'] },
  { group: 'Tools', items: ['Git & GitHub', 'Docker · Linux', 'Postman', 'BullMQ · Cloudinary', 'Mongoose · SQLAlchemy'] },
  { group: 'Exploring', items: ['AI & ML', 'NumPy · Pandas', 'AI Engineering', 'Cloud', 'DevOps'] },
]

// TODO: add program name and start year.
export const education = [
  { when: 'Present', title: 'Rwanda Coding Academy', text: 'Student in software programming, focused on backend engineering and API design.' },
]
