/**
 * Portfolio Data for Akshita Pator
 * ---------------------------------------------------------------------------
 * PLACEHOLDER GUIDE:
 * Search for "PLACEHOLDER" in this file to replace personal links, dates,
 * email address, or repository URLs with your exact details.
 */

export const PERSONAL_INFO = {
  name: 'Akshita Pator',
  initials: 'AP',
  role: 'Computer Science Engineering Student | AI/ML Enthusiast | Software Developer',
  shortTagline: 'Building AI-powered applications, full-stack systems, and geospatial solutions.',
  heroIntro:
    'Computer Science & Engineering undergraduate focused on practical software engineering, Agentic AI workflows, and geospatial machine learning. Seeking Software Development Engineer (SDE), AI/ML Engineer, and Software Engineer internship opportunities.',
  location: 'India',
  // PLACEHOLDER: Replace with your active email address
  email: 'akshita.pator@example.com',
  github: 'https://github.com/akshita-p24',
  // PLACEHOLDER: Replace with your LinkedIn profile URL
  linkedin: 'https://www.linkedin.com/in/akshita-pator-placeholder',
  // PLACEHOLDER: Replace public/Akshita_Pator_Resume.pdf with your actual resume PDF
  resumeUrl: '/Akshita_Pator_Resume.pdf',
  resumeFileName: 'Akshita_Pator_Resume.pdf',
  // Uses the profile.jpeg copied to public/profile.jpeg
  profileImage: '/profile.jpeg',
  availability: 'Open to SDE & AI/ML Internships',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_CONTENT = {
  headline: 'Engineering practical intelligence from data, code, and real-world systems.',
  paragraphs: [
    'I am a B.Tech Computer Science and Engineering student at Dhemaji Engineering College, Assam, with a strong foundation in software development, data structures, and applied machine learning.',
    'My work spans building Agentic AI systems with role-based workflows and Retrieval-Augmented Generation (RAG), full-stack web applications, and geospatial AI pipelines using satellite imagery and environmental datasets.',
    'I enjoy translating complex technical problems—whether automating multi-role business operations or analyzing satellite data for disaster early warning—into clean, maintainable, and reliable software.',
  ],
  highlights: [
    {
      title: 'Education',
      value: 'B.Tech CSE (CGPA 8.56)',
      subtitle: 'Dhemaji Engineering College, Assam',
      icon: 'GraduationCap',
    },
    {
      title: 'Internship Experience',
      value: 'IIT Guwahati & Infosys',
      subtitle: 'Research & Agentic AI Development',
      icon: 'Briefcase',
    },
    {
      title: 'Technical Projects',
      value: 'AI, Full-Stack & GeoAI',
      subtitle: 'FranchiseOps AI, GeoNex & Flood Monitor',
      icon: 'FolderGit2',
    },
    {
      title: 'Areas of Interest',
      value: 'SDE & Applied AI/ML',
      subtitle: 'Agentic AI, RAG, Backend & Geospatial ML',
      icon: 'Sparkles',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: 'Code2',
    skills: ['Python', 'Java', 'C', 'JavaScript', 'SQL'],
  },
  {
    title: 'Frontend Development',
    icon: 'Layout',
    skills: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive UI Design'],
  },
  {
    title: 'Backend Development',
    icon: 'Server',
    skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'Role-Based Access Control'],
  },
  {
    title: 'AI & Machine Learning',
    icon: 'BrainCircuit',
    skills: [
      'Agentic AI',
      'RAG Pipelines',
      'SQL Copilot',
      'Scikit-learn',
      'Geospatial ML',
      'Remote Sensing Analysis',
    ],
  },
  {
    title: 'Databases',
    icon: 'Database',
    skills: ['PostgreSQL', 'SQLite', 'Vector Stores', 'Relational Schema Design'],
  },
  {
    title: 'Developer Tools & Platforms',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'Google Earth Engine', 'Vite', 'VS Code', 'Linux / CLI'],
  },
];

export const EXPERIENCES = [
  {
    id: 'iit-guwahati',
    organization: 'Indian Institute of Technology (IIT) Guwahati',
    logoLabel: 'IITG',
    role: 'Research Intern',
    // PLACEHOLDER: Update with exact internship dates
    duration: 'Research Internship (Dates Placeholder)',
    location: 'Guwahati, Assam',
    type: 'Research',
    summary:
      'Worked on AI/ML and geospatial technology research, applying satellite data processing and machine learning methods to real-world environmental and hazard analysis.',
    responsibilities: [
      'Explored and implemented machine learning workflows for geospatial and remote sensing datasets.',
      'Processed multi-source spatial and environmental data to support hazard risk modeling and analysis.',
      'Collaborated on structured research experiments, data preprocessing pipelines, and technical documentation.',
    ],
    outcomes: [
      'Built hands-on research experience combining geospatial data engineering with applied machine learning.',
      'Strengthened foundational methodology for regional hazard monitoring systems such as landslide and flood analysis.',
    ],
    technologies: ['Python', 'Machine Learning', 'Geospatial Analysis', 'Google Earth Engine', 'Remote Sensing'],
  },
  {
    id: 'infosys-springboard',
    organization: 'Infosys Springboard',
    logoLabel: 'IS',
    role: 'AI & Software Development Intern (Internship 7.0 – Batch 4)',
    // PLACEHOLDER: Update with exact internship dates
    duration: 'Internship 7.0 – Batch 4 (Dates Placeholder)',
    location: 'Remote',
    type: 'Industry Program',
    summary:
      'Focused on Agentic AI development and full-stack system design, building FranchiseOps AI as an end-to-end franchise operations platform.',
    responsibilities: [
      'Designed and developed FranchiseOps AI, an Agentic AI-based Franchise Management System.',
      'Implemented role-based access control (RBAC), performance monitoring views, and modular backend APIs.',
      'Integrated AI agents including an SQL Copilot for natural-language querying and a RAG pipeline for policy/knowledge retrieval.',
    ],
    outcomes: [
      'Delivered a working multi-module Agentic AI application demonstrating practical LLM orchestration and structured data access.',
      'Applied software engineering best practices across API design, frontend integration, and AI workflow reliability.',
    ],
    technologies: ['Python', 'Agentic AI', 'RAG', 'SQL Copilot', 'React.js', 'REST APIs', 'SQL'],
  },
];

export const PROJECTS = [
  {
    id: 'franchiseops-ai',
    title: 'FranchiseOps AI',
    category: 'Agentic AI & Full-Stack',
    tagline: 'Agentic AI-based Franchise Management System with RBAC, SQL Copilot, and RAG.',
    problemStatement:
      'Multi-branch franchise networks struggle with fragmented operational data, manual reporting, and slow access to standard operating procedures across different staff roles.',
    solutionOverview:
      'Built an Agentic AI franchise management platform combining role-based access control, automated performance monitoring, an SQL Copilot for natural-language database queries, and RAG-based knowledge retrieval.',
    technologies: ['Python', 'Agentic AI', 'RAG', 'SQL Copilot', 'React.js', 'FastAPI', 'SQL'],
    // PLACEHOLDER: Replace with exact repository URL
    githubUrl: 'https://github.com/akshita-p24/franchiseops-ai',
    // Set liveDemoUrl to null if not deployed, or replace with deployed URL
    liveDemoUrl: null,
    accentIcon: 'Bot',
    details: {
      problem:
        'Franchise managers, regional leads, and store operators need different levels of operational visibility while frequently querying sales/inventory metrics and referencing franchise policy documents.',
      objectives: [
        'Enforce clean role-based access control across administrative and franchise-level users.',
        'Enable natural-language querying over structured franchise databases via an SQL Copilot.',
        'Provide grounded answers from operational manuals and policies using Retrieval-Augmented Generation (RAG).',
        'Surface franchise performance monitoring in a clear, actionable interface.',
      ],
      architecture:
        'Modular frontend-backend architecture where authenticated user requests pass through an RBAC layer before routing to either structured operational APIs, an SQL Copilot agent that translates intent into read-safe SQL queries, or a RAG retrieval pipeline backed by indexed franchise documentation.',
      implementation: [
        'Designed role-scoped endpoints and UI views to separate franchisor and franchisee workflows.',
        'Built an Agentic AI orchestration layer that routes user intents between database analytics and document retrieval.',
        'Implemented an SQL Copilot workflow to generate and execute structured queries against franchise tables.',
        'Integrated a RAG knowledge base for contextual Q&A over operational guidelines.',
      ],
      challenges: [
        'Ensuring generated SQL queries remain accurate to the database schema and respect role boundaries.',
        'Keeping RAG responses grounded in retrieved operational documents without hallucinating policy details.',
      ],
      results:
        'Successfully demonstrated as the core project for Infosys Springboard Internship 7.0 (Batch 4), unifying structured analytics, role-based operations, and AI-assisted knowledge retrieval in one platform.',
    },
  },
  {
    id: 'geonex-landslide',
    title: 'GeoNex – Landslide Early Warning System',
    category: 'Geospatial AI',
    tagline: 'Geospatial AI-powered system supporting landslide risk monitoring in Northeast India.',
    problemStatement:
      'Hilly terrain and intense monsoon rainfall make Northeast India highly vulnerable to landslides, requiring timely spatial risk assessment and early warning support.',
    solutionOverview:
      'Developed a geospatial AI system integrating terrain, environmental, and rainfall indicators to evaluate landslide susceptibility and support early warning workflows.',
    technologies: ['Python', 'Geospatial ML', 'Google Earth Engine', 'Remote Sensing', 'Scikit-learn'],
    // PLACEHOLDER: Replace with exact repository URL
    githubUrl: 'https://github.com/akshita-p24/geonex-landslide-ews',
    liveDemoUrl: null,
    accentIcon: 'Mountain',
    details: {
      problem:
        'Landslides in Northeast India cause recurring infrastructure disruption and safety risks. Traditional manual monitoring lacks continuous spatial coverage across remote hilly regions.',
      objectives: [
        'Aggregate terrain and environmental factors relevant to slope stability in Northeast India.',
        'Apply machine learning models to identify and classify landslide-prone zones.',
        'Structure an early warning workflow that pairs spatial susceptibility with dynamic trigger indicators.',
      ],
      architecture:
        'A geospatial data pipeline that ingests elevation/terrain derivatives and satellite-derived environmental layers, runs preprocessing and feature alignment, and feeds trained ML classifiers to generate spatial risk outputs.',
      implementation: [
        'Prepared multi-factor geospatial feature layers including terrain and environmental attributes.',
        'Trained and evaluated machine learning classification workflows for susceptibility mapping.',
        'Organized spatial outputs for clear regional risk visualization and early warning interpretation.',
      ],
      challenges: [
        'Aligning multi-resolution geospatial datasets and handling cloud-cover gaps in satellite observations.',
        'Accounting for regional terrain variability across Northeast India.',
      ],
      results:
        'Delivered an end-to-end geospatial AI prototype tailored to Northeast India’s terrain and hazard context, reinforcing practical research skills in environmental ML.',
    },
  },
  {
    id: 'flood-detection-monitoring',
    title: 'Flood Detection & Monitoring System',
    category: 'Remote Sensing & ML',
    tagline: 'Satellite-based flood mapping and analysis using Google Earth Engine and Sentinel imagery.',
    problemStatement:
      'Rapidly assessing flood extent during severe weather events is difficult with ground-only reporting, especially in cloud-prone and hard-to-reach regions.',
    solutionOverview:
      'Created a satellite-based flood detection and analysis pipeline using Google Earth Engine, Sentinel imagery, rainfall datasets, and machine learning approaches.',
    technologies: ['Google Earth Engine', 'Python', 'Sentinel Imagery', 'Machine Learning', 'Rainfall Data'],
    // PLACEHOLDER: Replace with exact repository URL
    githubUrl: 'https://github.com/akshita-p24/flood-detection-monitoring',
    liveDemoUrl: null,
    accentIcon: 'Waves',
    details: {
      problem:
        'Effective flood response requires timely identification of inundated areas alongside rainfall context, which is challenging when optical imagery is obscured by clouds.',
      objectives: [
        'Leverage Sentinel satellite imagery within Google Earth Engine for scalable spatial processing.',
        'Combine satellite observations with rainfall data to contextualize flood events.',
        'Apply machine learning and threshold-based analysis to delineate flooded regions.',
      ],
      architecture:
        'Cloud-assisted geospatial workflow built around Google Earth Engine for Sentinel imagery ingestion, temporal pre/post-event comparison, rainfall correlation, and ML-assisted water/flood classification.',
      implementation: [
        'Queried and preprocessed Sentinel imagery over target regions and time windows in Google Earth Engine.',
        'Integrated rainfall datasets to correlate precipitation spikes with surface water expansion.',
        'Evaluated flood-extent detection logic using machine learning and remote sensing indices.',
      ],
      challenges: [
        'Separating permanent water bodies from temporary flood inundation across seasonal baselines.',
        'Managing noise and terrain shadows in satellite radar/imagery preprocessing.',
      ],
      results:
        'Established a reproducible satellite-based flood monitoring workflow capable of analyzing inundation patterns alongside rainfall data.',
    },
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Dhemaji Engineering College, Assam',
    period: '2024 – Present',
    score: 'CGPA: 8.56',
    status: 'Current',
    highlights: [
      'Coursework in Data Structures, Algorithms, Database Management Systems, Operating Systems, and Artificial Intelligence.',
      'Active builder of applied AI/ML, full-stack, and geospatial engineering projects.',
    ],
  },
  {
    degree: 'Class XII (Pre-University)',
    institution: 'GVS PU College, Bangalore',
    period: 'Completed',
    score: '94%',
    status: 'Completed',
    highlights: [
      'Strong academic foundation in Mathematics, Physics, and Computer Science.',
    ],
  },
  {
    degree: 'Class X (Secondary School)',
    institution: 'New Horizon High School, Bangalore',
    period: 'Completed',
    score: '87%',
    status: 'Completed',
    highlights: [
      'Consistent academic performance across core STEM and analytical subjects.',
    ],
  },
];

export const CERTIFICATIONS_AND_PROGRAMS = [
  {
    title: 'Infosys Springboard Internship 7.0 – Batch 4',
    issuer: 'Infosys Springboard',
    category: 'Technical Internship Program',
    description:
      'Completed project-based training and development in Agentic AI, building FranchiseOps AI with RBAC, SQL Copilot, and RAG.',
  },
  {
    title: 'IIT Guwahati Research Internship',
    issuer: 'IIT Guwahati',
    category: 'Research Program',
    description:
      'Applied AI/ML and geospatial analysis techniques to satellite and environmental datasets for regional hazard research.',
  },
  {
    title: 'Sanchar Mitra',
    issuer: 'Department of Telecommunications (DoT) Initiative',
    category: 'Technical Outreach & Program Experience',
    description:
      'Participated as a student volunteer in technical outreach and digital awareness initiatives, communicating telecom safety and digital literacy concepts.',
  },
  {
    title: 'Verified Technical Certifications',
    issuer: 'Additional Coursework (Placeholder)',
    category: 'Continuous Learning',
    description:
      'Placeholder card for verified cloud, Python, or AI/ML certificates with credential links.',
  },
];
