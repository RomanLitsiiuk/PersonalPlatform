/**
 * CV / Resume data for main page
 */
export const cvData = {
  name: 'Roman Litsiiuk',
  title: 'Senior Frontend Engineer (React / TypeScript)',
  email: 'email placeholder',
  phone: ['phone placeholder'],
  location: 'Country',
  linkedin: 'linkedin-link-placeholder',
  nationality: 'Ukrainian',

  profile: `Senior Frontend Engineer with 7 years of experience building scalable web and mobile applications using React, React Native, and TypeScript. Experienced in developing real-time collaboration platforms (SSE, WebSockets), RBAC systems, secure document workflows, and performance-sensitive enterprise applications. Strong focus on frontend architecture, maintainability, and production stability, supported by automated testing (Cypress, Detox). Primarily frontend-focused, with solid full-stack experience (Node.js, REST APIs) when needed.`,

  coreTech: [
    'React',
    'TypeScript',
    'React Native',
    'Redux',
    'RxJS',
    'WebSockets/SSE',
    'Cypress',
    'Detox',
    'REST',
  ],

  experience: [
    {
      role: 'Senior Software Engineer (Frontend)',
      company: 'Qwil Messenger',
      type: 'Enterprise Communication Platform',
      period: '12/2021 – 12/2025',
      location: 'Remote',
      highlights: [
        'Played a key role in building and evolving a large-scale enterprise communication platform (React/TypeScript web + React Native/TypeScript mobile).',
        'Progressed into frontend ownership during the final 2 years, leading architectural decisions and long-term platform scalability.',
        'Architected and maintained role-based access control (RBAC), enabling granular permission models for admin, staff, and client users in a multi-tenant environment.',
        'Delivered complex real-time features including messaging, video integrations, document signing workflows, and secure data-sharing.',
        'Refactored legacy frontend modules and improved overall architecture to enhance maintainability and long-term scalability.',
        'Improved frontend performance through bundle optimization, rendering efficiency improvements, and responsiveness tuning across devices.',
        'Defined and maintained automated testing strategy (Cypress for web, Detox for mobile), increasing release stability.',
        'Collaborated cross-functionally with backend, product, and design teams to deliver stable, production-ready enterprise releases.',
      ],
      stack: ['React', 'TypeScript', 'React Native', 'WebSockets/SSE', 'Cypress', 'Detox', 'RxJS', 'styled-components'],
    },
    {
      role: 'JavaScript Software Engineer',
      company: 'SysGears',
      type: 'Projects: Insurance Directory, back office for ecommerce platform, GrowHow.',
      period: '12/2019 – 11/2021',
      location: 'Dnipro, Ukraine',
      highlights: [
        'Designed and implemented complex frontend solutions using React, Redux, TypeScript, and RxJS.',
        'Developed and maintained several client-side applications from scratch, covering the full development lifecycle from requirements to deployment.',
        'Built cross-platform mobile applications using React Native, achieving consistent UX across iOS and Android.',
        'Implemented responsive, pixel-perfect UI using Styled Components, SCSS, and modern CSS methodologies.',
        'Added backend functionality with Node.js and Express for SPA applications when required.',
        'Supported and maintained production systems with rapid issue resolution and continuous improvements.',
        'Collaborated closely with designers, backend teams, and product stakeholders, helping define and refine technical requirements.',
      ],
      stack: ['React', 'TypeScript', 'Redux', 'Material-UI', 'Node.js', 'GraphQL', 'MongoDB', 'PostgreSQL'],
    },
    {
      role: 'Front-End Developer',
      company: 'Dinarys GmbH',
      type: 'Projects: restaurant online store, delivery service, back office.',
      period: '01/2019 – 12/2019',
      location: 'Dnipro, Ukraine',
      highlights: [
        'Implemented the frontend for a restaurant online store and contributed to the store\'s back-office system.',
        'Developed web applications with React and Redux, delivering responsive and high-performance interfaces.',
        'Built UI with Material-UI, ensuring clean, consistent, and accessible design.',
        'Provided ongoing maintenance, optimized JavaScript performance, and implemented new features based on customer feedback.',
      ],
      stack: ['JavaScript', 'TypeScript', 'React', 'Redux', 'styled-components'],
    },
    {
      role: 'Mechanical Design Engineer (CAD)',
      company: 'Yuzhnoye State Design Office',
      type: 'Designed engineering structures and systems based on complex technical requirements.',
      period: '03/2013 – 01/2019',
      location: 'Dnipro, Ukraine',
      highlights: [
        'Created 3D component models using SolidWorks and Autodesk Inventor.',
        'Developed construction models in Autodesk Revit, including wiring and pipeline structures.',
        'Produced detailed technical documentation and blueprints for engineering teams.',
      ],
      stack: ['SolidWorks', 'AutoCAD', 'Autodesk Inventor'],
    },
  ],

  education: {
    degree: "Master's Degree in Engineering (Industrial Systems)",
    institution: 'Dnipro University of Technology',
    details: 'Key areas: system modeling, applied mathematics, CAD (SolidWorks).',
    period: '09/2007 – 08/2012',
    location: 'Dnipro, Ukraine',
  },

  certificates: [
    { name: 'NodeJS - The Complete Guide (MVC, REST APIs, GraphQL, Deno)', issuer: 'Udemy' },
    { name: 'Front-End Pro', issuer: 'Hillel IT School' },
    { name: 'Front-End Basic', issuer: 'Hillel IT School' },
  ],

  skills: [
    'JavaScript',
    'React',
    'Redux',
    'NodeJS',
    'Detox',
    'SCSS',
    'TypeScript',
    'React Native',
    'RxJS',
    'Cypress',
    'MongoDB',
    'GraphQL',
  ],

  languages: [
    { name: 'English', level: 'Professional' },
    { name: 'Russian', level: 'Native' },
    { name: 'Ukrainian', level: 'Native' },
  ],

  summary: 'Open to Senior Frontend / React roles in product-driven companies, including React Native and frontend-focused full-stack opportunities. Based in Poland, remote-ready, open to relocation.',
} as const;
