// All site content lives here so it is easy to update.
// Everything below is taken from Harikrishnan's resume plus the updates he
// provided; nothing is invented.

export const profile = {
  name: 'Harikrishnan P',
  role: 'Backend Developer',
  company: {
    name: 'Rentomojo',
    url: 'https://www.rentomojo.com',
    note: 'Publicly listed — went public a few months ago',
    tenure: '4 years',
  },
  tagline:
    'Programming is my hobby. It became my part-time job during my college days. I’m passionate about coding and learning new technology. I wish to work with people who are also in love with coding.',
  location: 'Palakkad, Kerala, India',
  email: 'iampharikrishnan@gmail.com',
  phone: '+91 9188250822',
  phoneHref: '+919188250822',
  links: {
    linkedin: 'https://www.linkedin.com/in/harikrishnan-pradeep-4b488b1ab/',
    github: 'https://github.com/iampharikrishnan',
  },
  hobbies: ['Drawing', 'Programming'],
}

// What I work on at Rentomojo (backend developer, 4 years).
export const rentomojoWork = [
  {
    name: 'Package Builder',
    description:
      'Custom package builder. On the backend it uses the Gemini API to create custom packages.',
    tags: ['Backend', 'Gemini API'],
  },
  {
    name: 'Limitless',
    description: 'Worked on the Limitless module.',
    tags: ['Backend'],
  },
  {
    name: 'Reward',
    description: 'Worked on the Reward module.',
    tags: ['Backend'],
  },
  {
    name: 'Order Modification',
    description: 'Order modification flows.',
    tags: ['Backend'],
  },
  {
    name: 'Financial Module',
    description: 'Worked on the financial module.',
    tags: ['Backend', 'Finance'],
  },
  {
    name: 'Service Request',
    description: 'Service request management.',
    tags: ['Backend'],
  },
  {
    name: 'Chatbot',
    description: 'Worked on the chatbot.',
    tags: ['Backend', 'Chatbot'],
  },
  {
    name: 'KYC',
    description:
      'Worked on KYC in a small way; understands how KYC works internally.',
    tags: ['Backend', 'KYC'],
  },
]

export const experience = [
  {
    role: 'Backend Developer',
    company: 'Rentomojo',
    companyUrl: 'https://www.rentomojo.com',
    period: 'Last 4 years · Present',
    note: 'Rentomojo has gone public a few months back.',
    bullets: [
      'Backend development across customer-facing and internal modules.',
      'Package Builder — custom package creation with Gemini API on the backend.',
      'Limitless, Reward, Order Modification, Financial Module, Service Request.',
      'Chatbot and KYC (small scope; knows how KYC works internally).',
    ],
  },
  {
    role: 'Intern',
    company: 'Pravaha Softwares and Consultancy Services Pvt. Ltd.',
    period: 'October 2020 – 2021',
    bullets: [
      'Developed a token booking app using Flutter and Firebase.',
      'Developed screens for ERP projects in ASP.NET.',
      'Worked on Oracle database; created triggers and procedures.',
    ],
  },
]

// Personal projects listed on the original resume.
export const projects = [
  {
    name: 'Crypto Cracker',
    description: 'Application to extract plain text from encrypted text.',
    tech: ['ASP.NET'],
  },
  {
    name: 'CAT',
    description: 'Application for automating data entry.',
    tech: ['ASP.NET'],
  },
]

export const skillGroups = [
  {
    title: 'Backend & APIs',
    items: ['Backend Development', 'REST APIs', 'Gemini API', 'ASP.NET', 'Django'],
  },
  {
    title: 'Databases',
    items: ['Database Management', 'Oracle', 'Oracle Triggers & Procedures'],
  },
  {
    title: 'Frontend & Mobile',
    items: ['React', 'Flutter', 'Firebase'],
  },
]

export const education = [
  {
    school: 'Rajadhani Institute of Science and Technology, Mankara',
    period: 'August 2016 – 2020',
    degree: 'B.Tech, Computer Science and Engineering',
    detail: 'KTU · CGPA 7.3',
  },
  {
    school: 'Kannadi School, Palakkad',
    period: 'June 2014 – 2016',
    degree: 'Plus Two & SSLC',
    detail: '75% (Plus Two) · 90% (SSLC)',
  },
]

export const certifications = [
  {
    name: 'Ethical Hacking',
    detail: 'Workshop by IIT Madras.',
  },
]
