// EDIT THIS FILE ONLY. Anything left as "" (or an empty list) is hidden on the site.
export const profile = {
  name: 'Bala Swathi',
  initials: 'BS',
  role: 'Python Backend Developer',
  focus: 'FastAPI · Flask · REST APIs · PostgreSQL · JWT and RBAC',
  tagline:
    'I build secure, database-backed REST APIs in Python, from authentication and role-based access to multi-tenant healthcare and marketplace workflows.',
  location: 'Guntur, Andhra Pradesh, India',
  email: 'swathibala16@gmail.com',
  github: 'https://github.com/Swathi16-cmy',
  linkedin: 'https://www.linkedin.com/in/balaswathi/',
  resume: '/resume.pdf',
  resumeFileName: 'Bala_Swathi_Resume.pdf',
}

export const stats = [
  { value: '1 yr', label: 'Professional experience' },
  { value: '3', label: 'Backend projects' },
  { value: '5-role', label: 'RBAC with JWT' },
  { value: '8.0', label: 'B.Tech CGPA' },
]

export const about =
  'I am a Python backend developer with about a year of professional experience at Trysol Global Services. I work mostly with FastAPI and Flask, designing REST APIs, relational schemas and authentication. My projects include TapCure, a multi-tenant healthcare appointment and digital token platform, and CrewNBuild, a construction marketplace that connects homeowners with builders. I also built AI Proposal Writer, a FastAPI and React app that generates client proposals with an LLM and exports them as PDFs. I am based in Guntur, Andhra Pradesh.'

export const skills = [
  { group: 'Programming', items: ['Python', 'SQL', 'Java', 'JavaScript'] },
  { group: 'Backend and APIs', items: ['FastAPI', 'Flask', 'REST APIs', 'SQLAlchemy', 'Pydantic', 'Node.js'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'] },
  { group: 'Authentication and security', items: ['JWT access/refresh tokens', 'bcrypt', 'Role-Based Access Control'] },
  { group: 'Tools and cloud', items: ['Git', 'GitHub', 'AWS EC2', 'Alembic', 'Swagger/OpenAPI'] },
  { group: 'Data and ML', items: ['Pandas', 'NumPy', 'Matplotlib', 'Supervised/unsupervised learning (academic)'] },
]

export const experience = [
  {
    company: 'Trysol Global Services Pvt. Ltd.',
    title: 'Associate Software Engineer',
    period: 'Nov 2025 – Present',
    points: [
      'Contributed to backend development using Python, Flask, SQL and REST API concepts through internal projects and development assignments.',
      'Worked on API-driven application functionality, database design and integration, and backend workflow implementation.',
      'Applied Git-based version control and software development lifecycle practices while developing, reviewing and refining features.',
      'Built practical experience with request handling, data validation, database operations and API testing.',
    ],
  },
]

export const projects = [
  {
    name: 'TapCure',
    summary: 'Healthcare appointment and digital token management platform.',
    points: [
      'Backend REST APIs for a multi-tenant platform covering hospital, doctor, receptionist and patient workflows.',
      'JWT access/refresh tokens, bcrypt password hashing, five-role RBAC and hospital-level tenant isolation.',
      'Modules for departments, doctor schedules, patient records, appointments and digital token queues.',
      'Queue status, waiting-time estimates, rescheduling/cancellation and operational reporting endpoints.',
      'Notifications, medicine reminders, prescriptions, pharmacy operations and audit logging.',
      'SQLAlchemy ORM with Alembic migrations: PostgreSQL in production, SQLite locally.',
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Pydantic', 'Alembic', 'JWT'],
    code: '', demo: '',
  },
  {
    name: 'CrewNBuild',
    summary: 'Construction project marketplace connecting homeowners and builders.',
    points: [
      'Backend API development for project creation and management.',
      'APIs for builder discovery, profiles, hiring requests, negotiation and project-award workflows.',
      'Materials marketplace workflows: product discovery, cart and order management.',
      'Site monitoring features, including site updates and project information exchange.',
    ],
    stack: ['Python', 'REST APIs', 'Backend API development'],
    code: '', demo: '',
  },
  {
    name: 'AI Proposal Writer',
    summary: 'Full-stack app that turns client and project details into an AI-written proposal.',
    points: [
      'FastAPI REST backend with JWT authentication, bcrypt hashing and per-user authorization.',
      'Anthropic API generation with a strict JSON contract and an offline fallback generator.',
      'Version history with restore, an approval step and ReportLab PDF export.',
      'React dashboard with analytics, clients, templates and light/dark themes.',
      '17 pytest API tests run on every push with GitHub Actions.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'React', 'LLM'],
    code: 'https://github.com/Swathi16-cmy/ai-proposal-writer', demo: 'https://ai-proposal-writer-wocl.onrender.com',
    demoNote: 'Free hosting: the demo may take up to a minute to wake up.',
  },
]

export const education = [
  { degree: 'B.Tech, Information Technology', school: 'Kallam Haranadha Reddy Institute of Technology', period: '2021 – 2025', score: '80% (8.0 CGPA)' },
  { degree: 'Intermediate, MPC', school: 'SIMS Junior College', period: '2019 – 2021', score: '84%' },
  { degree: 'SSC', school: 'Kanna High School', period: '2019', score: '97%' },
]

export const certifications = [] // e.g. ['Certification name, Issuer, Year']
