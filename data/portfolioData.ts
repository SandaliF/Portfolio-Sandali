import { FaReact, FaNodeJs, FaPython, FaJava, FaGitAlt, FaDocker } from 'react-icons/fa'
import { SiTypescript, SiJavascript, SiNextdotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiExpress } from 'react-icons/si'
import { TbBrandCpp } from 'react-icons/tb'

// Skills data - Easy to customize
export const skills = [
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
    name: 'TypeScript',
    icon: SiTypescript,
    category: 'Language',
    color: 'text-blue-600',
  },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    category: 'Language',
    color: 'text-yellow-500',
  },
  {
    name: 'Node.js',
    icon: FaNodeJs,
    category: 'Backend',
    color: 'text-green-600',
  },
  {
    name: 'Express',
    icon: SiExpress,
    category: 'Backend',
    color: 'text-gray-700 dark:text-gray-300',
  },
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
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    category: 'Frontend',
    color: 'text-cyan-500',
  },
  {
    name: 'MongoDB',
    icon: SiMongodb,
    category: 'Database',
    color: 'text-green-600',
  },
  {
    name: 'PostgreSQL',
    icon: SiPostgresql,
    category: 'Database',
    color: 'text-blue-700',
  },
  {
    name: 'Git',
    icon: FaGitAlt,
    category: 'Tools',
    color: 'text-orange-600',
  },
  {
    name: 'Docker',
    icon: FaDocker,
    category: 'Tools',
    color: 'text-blue-500',
  },
]

// Projects data - Easy to customize
export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce application with user authentication, product management, shopping cart, and payment integration. Built with React, Node.js, and MongoDB.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
    githubUrl: 'https://github.com/yourusername/ecommerce-platform',
    liveUrl: 'https://your-ecommerce-demo.vercel.app',
    image: '/images/project1.jpg', // Placeholder - add your project images
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features. Features include task assignment, due dates, and progress tracking.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.io'],
    githubUrl: 'https://github.com/yourusername/task-manager',
    liveUrl: 'https://your-task-manager.vercel.app',
    image: '/images/project2.jpg',
  },
  {
    id: 3,
    title: 'Machine Learning Model Deployment',
    description: 'Deployed a machine learning model for image classification using Flask and Docker. Includes RESTful API endpoints and a web interface for predictions.',
    technologies: ['Python', 'Flask', 'TensorFlow', 'Docker', 'AWS'],
    githubUrl: 'https://github.com/yourusername/ml-deployment',
    liveUrl: 'https://your-ml-app.herokuapp.com',
    image: '/images/project3.jpg',
  },
  {
    id: 4,
    title: 'Social Media Dashboard',
    description: 'A comprehensive dashboard for managing social media accounts with analytics, scheduling, and engagement tracking. Features include data visualization and automated posting.',
    technologies: ['React', 'Chart.js', 'Node.js', 'MongoDB', 'OAuth'],
    githubUrl: 'https://github.com/yourusername/social-dashboard',
    liveUrl: 'https://your-dashboard.vercel.app',
    image: '/images/project4.jpg',
  },
  {
    id: 5,
    title: 'Mobile App - Expense Tracker',
    description: 'A cross-platform mobile application for tracking expenses with categories, budgets, and financial reports. Built with React Native and integrated with cloud storage.',
    technologies: ['React Native', 'Firebase', 'Redux', 'Chart.js'],
    githubUrl: 'https://github.com/yourusername/expense-tracker',
    liveUrl: null, // Mobile app - no live URL
    image: '/images/project5.jpg',
  },
  {
    id: 6,
    title: 'API Gateway & Microservices',
    description: 'Designed and implemented a microservices architecture with API gateway, service discovery, and load balancing. Includes authentication, logging, and monitoring services.',
    technologies: ['Node.js', 'Docker', 'Kubernetes', 'Redis', 'Nginx'],
    githubUrl: 'https://github.com/yourusername/microservices',
    liveUrl: null,
    image: '/images/project6.jpg',
  },
]

// Experience/Achievements data - Easy to customize
export const experiences = [
  {
    id: 1,
    type: 'achievement',
    title: 'Dean\'s List - Academic Excellence',
    organization: 'University of Moratuwa',
    period: '2022 - 2023',
    description: 'Achieved Dean\'s List recognition for outstanding academic performance in Computer Science & Engineering.',
    icon: '🏆',
  },
  {
    id: 2,
    type: 'experience',
    title: 'Software Engineering Intern',
    organization: 'Tech Company XYZ',
    period: 'Summer 2023',
    description: 'Developed and maintained web applications using React and Node.js. Collaborated with senior developers on feature implementation and bug fixes.',
    icon: '💼',
  },
  {
    id: 3,
    type: 'achievement',
    title: 'Hackathon Winner',
    organization: 'University Hackathon 2023',
    period: 'March 2023',
    description: 'Won first place in the university hackathon for developing an innovative solution using machine learning and web technologies.',
    icon: '🥇',
  },
  {
    id: 4,
    type: 'experience',
    title: 'Research Assistant',
    organization: 'CSE Department, University of Moratuwa',
    period: '2023 - Present',
    description: 'Assisting in research projects related to distributed systems and cloud computing. Contributing to academic papers and presentations.',
    icon: '🔬',
  },
  {
    id: 5,
    type: 'achievement',
    title: 'Open Source Contributor',
    organization: 'GitHub',
    period: '2022 - Present',
    description: 'Active contributor to open-source projects. Maintained and improved documentation for popular React libraries.',
    icon: '🌟',
  },
]

// Personal information - Easy to customize
export const personalInfo = {
  name: 'Sandali Fernando',
  title: 'Final-Year CSE Undergraduate | Aspiring Software Engineer',
  email: 'sandali.fernando@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  location: 'Moratuwa, Sri Lanka',
  university: 'University of Moratuwa',
  department: 'Department of Computer Science & Engineering',
  about: `I am a passionate final-year undergraduate student in Computer Science & Engineering at the University of Moratuwa, with a strong foundation in software development and a keen interest in building innovative solutions.

My journey in technology began with curiosity and has evolved into a deep passion for creating impactful software applications. I specialize in full-stack development, with expertise in modern web technologies including React, Next.js, Node.js, and various databases.

Throughout my academic journey, I've maintained excellent academic performance while actively engaging in projects, internships, and research opportunities. I believe in continuous learning and staying updated with the latest industry trends and best practices.

When I'm not coding, I enjoy contributing to open-source projects, participating in hackathons, and exploring new technologies. I'm always excited to collaborate on interesting projects and connect with fellow developers.`,
}

