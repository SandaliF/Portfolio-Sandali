import { FaReact, FaNodeJs, FaPython, FaJava, FaGitAlt, FaDocker, FaHtml5, FaCss3Alt } from 'react-icons/fa'
import { SiTypescript, SiJavascript, SiNextdotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiExpress, SiPlaywright, SiMysql, SiSupabase } from 'react-icons/si'
import { TbBrandCpp } from 'react-icons/tb'

// Skills data - Easy to customize
export const skills = [
  {
    name: 'Python',
    icon: FaPython,
    category: 'Language',
    color: 'text-blue-500',
  },
  {
    name: 'Java',
    icon: FaJava,
    category: 'Language',
    color: 'text-orange-500',
  },
  {
    name: 'C++',
    icon: TbBrandCpp,
    category: 'Language',
    color: 'text-blue-700',
  },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    category: 'Language',
    color: 'text-yellow-500',
  },
  {
    name: 'TypeScript',
    icon: SiTypescript,
    category: 'Language',
    color: 'text-blue-600',
  },
  {
    name: 'React',
    icon: FaReact,
    category: 'Frontend',
    color: 'text-blue-500',
  },
  {
    name: 'Next.js',
    icon: SiNextdotjs,
    category: 'Frontend',
    color: 'text-gray-900 dark:text-white',
  },
  {
    name: 'HTML',
    icon: FaHtml5,
    category: 'Frontend',
    color: 'text-orange-500',
  },
  {
    name: 'CSS',
    icon: FaCss3Alt,
    category: 'Frontend',
    color: 'text-blue-500',
  },
  {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    category: 'Frontend',
    color: 'text-cyan-500',
  },
  
  
  {
    name: 'Node.js',
    icon: FaNodeJs,
    category: 'Backend',
    color: 'text-green-600',
  },
  // {
  //   name: 'Express',
  //   icon: SiExpress,
  //   category: 'Backend',
  //   color: 'text-gray-700 dark:text-gray-300',
  // },
  
  
  {
    name: 'MySQL',
    icon: SiMysql,
    category: 'Database',
    color: 'text-blue-600',
  },
  // {
  //   name: 'MongoDB',
  //   icon: SiMongodb,
  //   category: 'Database',
  //   color: 'text-green-600',
  // },
  {
    name: 'PostgreSQL',
    icon: SiPostgresql,
    category: 'Database',
    color: 'text-blue-700',
  },
  // {
  //   name: 'Supabase',
  //   icon: SiSupabase,
  //   category: 'Backend',
  //   color: 'text-green-500',
  // },
  {
    name: 'Git',
    icon: FaGitAlt,
    category: 'Tools',
    color: 'text-orange-600',
  },
  {
    name: 'Playwright',
    icon: SiPlaywright,
    category: 'Automation',
    color: 'text-purple-600',
  },

  // {
  //   name: 'Docker',
  //   icon: FaDocker,
  //   category: 'Tools',
  //   color: 'text-blue-500',
  // },
]

// Projects data - Easy to customize
export const projects = [
  {
    id: 1,
    title: 'Geometric Deep Learning for Molecular Dynamics',
    period: '2025 July - Present',
    description: 'Final Year Project: Developing a geometric deep learning framework using 3D molecular structures and graph neural networks to predict protein-ligand interactions for drug discovery.',
    technologies: ['Python', 'PyTorch', 'PyTorch Geometric', 'Graph Neural Networks', 'Molecular Modeling'],
    // githubUrl: '',
    // liveUrl: '',
    image: '/images/project1.png',
  },
  {
    id: 2,
    title: 'RoadResQ - Mobile App',
    period: '2025 July - December',
    description: 'Developed the frontend for RoadResQ, a mobile-first roadside assistance platform that helps stranded drivers locate nearby mechanics in real time. The interface enables location-based mechanic discovery, ETA displays, and seamless call/SMS integration, providing a fast and reliable user experience even in low-connectivity environments.',
    technologies: ['Flutter', 'Firebase'],
    githubUrl: 'https://github.com/yourusername/expense-tracker',
    liveUrl: null, // Mobile app - no live URL
    image: '/images/project2.webp',
  },
  
 {
    id: 3,
    title: 'Learning Managemnet System',
    period: '2025 January - May',
    description: 'Developed the frontend of a Learning Management System, enabling user-friendly course management, student interactions, and seamless navigation.',
    technologies: ['NextJS', 'typesricpt'],
    githubUrl: 'https://github.com/SandaliF/lms-frontend.git',
    // liveUrl: ',
    image: '/images/project3.jpg',
  },
  {
    id: 4,
    title: 'Hotel and Restaurant Managemnet System',
    period: '2024 July - November',
    description: 'The third year Software Engineering Project to manage the functions of a Hotel and Restaurant Management System for a set of hotels with separate interfaces for customers administrators.',
    technologies: ['NextJS', 'TypeScript', 'PostgreSQL'],
    githubUrl: 'https://github.com/AdeeshaD2001/opal-system',
    // liveUrl: '',
    image: '/images/project4.jpg',
  },
  {
    id:5,
    title: 'Human Resource Management System',
    period: '2023 Jul -Oct',
    description: ' The second year DBMS project designed as a software solution to specifically satisfy the needs of a HR Department of a multinational company.',
    technologies: ['ReactJS', 'MySQL', 'NodeJS'],
    githubUrl: 'https://github.com/yourusername/ml-deployment',
    // liveUrl: 'https://your-ml-app.herokuapp.com',
    image: '/images/project5.jpg',
  },
  {
    id: 6,
    title: 'RPAL Interpreter',
    period: '2024 January - May',
    description: 'An interpreter for the functional programming language. RPAL consists of a lexical analyzer, parser and a CSE machine. The interpreter can execute a given RPAL program by constructing the abstract syntax tree, standardizing the AST and evaluating the program to get the output.',
    technologies: ['Java'],
    githubUrl: 'https://github.com/ThiliT/RPAL-interpreter.git',
    image: '/images/project6.png',
  },
 
  
  
]

// Experience/Achievements data - Easy to customize
export const experiences = [
  
  {
    id: 1,
    type: 'experience',
    title: 'Software Engineering Intern',
    organization: 'Algospring PVT (Ltd)',
    period: 'December 2024 - May 2025',
    description: 'Worked in the RPA team to design, develop, and deploy automation solutions for business processes. Created and optimized bots using RPA tools to reduce manual effort, improve accuracy, and streamline repetitive tasks.',
    icon: '💼',
  },
  {
    id: 2,
    type: 'achievement',
    title: 'Dean\'s List',
    organization: 'University of Moratuwa',
    period: 'Semester 6',
    description: 'Achieved Dean\'s List recognition for outstanding academic performance in Computer Science & Engineering.',
    icon: '🏆',
  },
  {
    id: 3,
    type: 'achievement',
    title: 'Hackathon Finalist',
    organization: 'ENIGMA 2.0',
    period: 'September 2025',
    description: 'Top 10 Finalist in "Enigma 2.0", a coding competition organized by the Mathematics Society of University of Moratuwa.',
    icon: '🥇',
  },
  {
    id: 4,
    type: 'achievement',
    title: 'Participant',
    organization: 'IEEEXtreme 18.0 & MoraXtreme 9.0',
    period: 'October 2024',
    description: 'Participated in the hackathons to solve challenging problems, enhance teamwork, and sharpen problem-solving and programming skills. Ranked 96th out of 350+ teams in MoraXtreme 9.0.',
    icon: '🏆', 
  },
  // {
  //   id: 5,
  //   type: 'achievement',
  //   title: 'Open Source Contributor',
  //   organization: 'GitHub',
  //   period: '2022 - Present',
  //   description: 'Active contributor to open-source projects. Maintained and improved documentation for popular React libraries.',
  //   icon: '🌟',
  // },
]

// Personal information - Easy to customize
export const personalInfo = {
  name: 'Sandali Fernando',
  title: 'Final-Year CSE Undergraduate | Software Engineering Enthusiast',
  email: 'sandalif.21@cse.mrt.ac.lk',
  github: 'https://github.com/SandaliF',
  linkedin: 'https://www.linkedin.com/in/sandalif',
  location: 'Kandana, Sri Lanka',
  contact_number : '+94 76 562 3756',
  university: 'University of Moratuwa',
  department: 'Department of Computer Science & Engineering',
  about: `I am a passionate final-year undergraduate student in Computer Science & Engineering at the University of Moratuwa, with a strong foundation in software development and a keen interest in building innovative solutions.

My journey in technology began with curiosity and has evolved into a deep passion for creating impactful software applications. I specialize in full-stack development, with expertise in modern web technologies including React, Next.js, Node.js, and various databases.

Throughout my academic journey, I've maintained good academic performance while actively engaging in projects, internships, and research opportunities. I believe in continuous learning and staying updated with the latest industry trends and best practices.

Outside of coursework, I like experimenting with small side projects, taking part in hackathons when possible, and learning from other developers. I’m always open to collaborating on meaningful work and contributing wherever I can add value.`,
}

