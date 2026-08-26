export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  achievements: string[];
  imageUrl?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  iconName: string; // Lucide icon name
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string[];
  tech: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  details: string;
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
  twitter?: string;
  resumeUrl?: string;
  formspreeId?: string;
}

export const portfolioData: {
  profile: Profile;
  projects: Project[];
  skillCategories: SkillCategory[];
  experience: Experience[];
  education: Education[];
} = {
  profile: {
    name: "Oluwatise Kehinde",
    title: "Mobile App & Software Developer",
    tagline: "Building modern, user-focused mobile applications and digital solutions.",
    bio: "I’m a Computer Science student at the University of Ilorin (UNILORIN) and a passionate Mobile App Developer with experience building modern, user-focused applications using Flutter and Dart. I currently work as a Mobile Application Developer at Macrotech Business Solutions Limited, where I contribute to the development and improvement of mobile applications, POS solutions, payment systems, healthcare applications, and other digital products. I enjoy transforming ideas and requirements into functional, scalable, and intuitive applications.",
    email: "kehindeoluwatise7@gmail.com",
    github: "https://github.com/KehindeOluwatise",
    linkedin: "https://linkedin.com/in/oluwatise-kehinde",
    twitter: "https://twitter.com/tizzy_dev",
    resumeUrl: "/Oluwatise_Kehinde_CV.pdf",
    formspreeId: "mrpzvewp"
  },
  projects: [
    {
      id: "project-magodo",
      title: "Magodo Estate App",
      subtitle: "Resident Utility & Access Control App",
      description: "A comprehensive community management and resident services mobile application designed for the Magodo Residents Association (MRA) South West Zone. Integrates visitor pass generation, emergency security alerts, utility billing (electricity, water, dues), and community executive portals.",
      role: "Mobile App Developer",
      tech: ["Flutter", "Dart", "REST APIs", "Bloc/Cubit", "State Management", "Git"],
      featured: true,
      achievements: [
        "Engineered secure QR-code visitor token generation and instant validation workflows for gate security.",
        "Developed emergency alarm systems ('Security Alert' and 'Ambulance' dispatch triggers) linking residents with estate security guards and admins.",
        "Integrated estate utilities module allowing residents to purchase electricity tokens, pay dues, buy airtime/data, and view real-time transaction activity."
      ],
      imageUrl: "/projects/magodo_mobile_home.jpg"
    },
    {
      id: "project-1",
      title: "LUTH Patient POS & Health Care App",
      subtitle: "Hospital Patient Portal & Booking App",
      description: "A specialized Flutter mobile application and POS solution built for Lagos University Teaching Hospital (LUTH). Integrates secure patient verification, appointment scheduling, treatment plans, and POS payment workflows.",
      role: "Mobile App Developer",
      tech: ["Flutter", "Dart", "REST APIs", "Bloc/Cubit", "State Management", "Git"],
      featured: true,
      achievements: [
        "Implemented responsive UI layouts and screen flows for patient registration, medical appointment scheduling, and emergency contacts.",
        "Integrated RESTful APIs to retrieve and manage patient records and hospital billing transactions in real-time.",
        "Leveraged Flutter Bloc/Cubit for highly responsive state management and clean application architecture."
      ]
    },
    {
      id: "project-2",
      title: "Macro Estate POS",
      subtitle: "Estate Access Control & Utility POS",
      description: "A payment and access control solution deployed on POS terminals for residential estate management. Facilitates instant visitor clearance pass verification and utility bills collections.",
      role: "Mobile App Developer",
      tech: ["Flutter", "Dart", "SQLite", "POS SDK", "Local Auth"],
      featured: true,
      achievements: [
        "Designed and optimized local transactional caching using SQLite database for offline POS terminal capabilities.",
        "Integrated POS hardware SDKs for seamless payment processing and receipt printing."
      ]
    },
    {
      id: "project-3",
      title: "Benue State IGR POS",
      subtitle: "Government Revenue Collection App",
      description: "A custom POS payment collection solution developed to streamline internally generated revenue (IGR) payments for Benue State, featuring secure logins and payment tracking.",
      role: "Mobile App Developer",
      tech: ["Flutter", "Dart", "REST APIs", "Authentication", "POS SDK"],
      featured: false,
      achievements: [
        "Developed secure account creation, payment workflows, and QR-code scanning features for field agents.",
        "Collaborated on debugging and testing the payment integration flow with government treasury gateways."
      ]
    },
    {
      id: "project-4",
      title: "Student Record Management System",
      subtitle: "CRUD-Based Academic Database Portal",
      description: "A secure database-driven portal built to manage student courses, profiles, and academic records with structured database design.",
      role: "Backend Developer",
      tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      featured: false,
      achievements: [
        "Designed normalized MySQL database tables with structured foreign keys and indexes to optimize query performance.",
        "Implemented secure session-based authentication and CRUD operations for managing student database records."
      ]
    },
    {
      id: "project-5",
      title: "SWZ Admin Dashboard",
      subtitle: "Administrative Management Portal",
      description: "A responsive web administration dashboard designed for system monitoring and user management, featuring role-based access, data visualization, and log reporting.",
      role: "Frontend Developer",
      tech: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
      featured: false,
      achievements: [
        "Developed a responsive, interactive management dashboard with analytical charts, search filters, and user permission controls.",
        "Integrated RESTful API endpoints for administrative actions, log monitoring, and real-time statistics updates."
      ],
      imageUrl: "/projects/swz_admin_overview.jpg"
    }
  ],
  skillCategories: [
    {
      title: "Mobile Development",
      skills: [
        { name: "Flutter", level: 90, iconName: "Smartphone" },
        { name: "Dart", level: 90, iconName: "Terminal" },
        { name: "Mobile App Development", level: 88, iconName: "Smartphone" },
        { name: "Android Development", level: 80, iconName: "Smartphone" },
        { name: "Cross-Platform Dev", level: 85, iconName: "Layers" },
        { name: "Mobile UI Design", level: 85, iconName: "Palette" }
      ]
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "HTML5 & CSS3 / SCSS", level: 90, iconName: "Layers" },
        { name: "JavaScript", level: 85, iconName: "Code" },
        { name: "React.js / Next.js", level: 80, iconName: "Code" },
        { name: "Responsive Design", level: 90, iconName: "Monitor" },
        { name: "Bootstrap", level: 80, iconName: "Palette" }
      ]
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "Node.js / Express.js", level: 85, iconName: "Server" },
        { name: "PHP", level: 80, iconName: "FileCode" },
        { name: "RESTful APIs", level: 90, iconName: "Cpu" },
        { name: "MySQL / SQL", level: 85, iconName: "Database" },
        { name: "Authentication", level: 85, iconName: "Lock" }
      ]
    },
    {
      title: "Tools & Workflows",
      skills: [
        { name: "Git & GitHub", level: 90, iconName: "GitBranch" },
        { name: "Postman", level: 85, iconName: "Terminal" },
        { name: "VS Code / Android Studio", level: 85, iconName: "Edit3" },
        { name: "Figma", level: 80, iconName: "Palette" },
        { name: "ClickUp", level: 80, iconName: "CheckSquare" }
      ]
    },
    {
      title: "Software Engineering",
      skills: [
        { name: "Debugging & Testing", level: 85, iconName: "CheckCircle" },
        { name: "State Management (Bloc/Cubit)", level: 90, iconName: "Network" },
        { name: "UI/UX Implementation", level: 85, iconName: "Layout" },
        { name: "Software Architecture", level: 85, iconName: "Shield" },
        { name: "Version Control", level: 90, iconName: "GitBranch" }
      ]
    }
  ],
  experience: [
    {
      id: "exp-1",
      company: "Macrotech Business Solutions Limited",
      role: "Mobile Application Developer",
      duration: "March 2026 - Present",
      description: [
        "Developed and enhanced cross-platform mobile applications using Flutter and Dart.",
        "Designed and implemented responsive and user-friendly interfaces based on project requirements and Figma designs.",
        "Integrated RESTful APIs and worked with backend services to retrieve, submit, and manage application data.",
        "Worked on POS and payment-related applications, implementing features such as payment workflows, account creation, QR-code scanning, and transaction processes.",
        "Contributed to healthcare-related applications and digital solutions for hospital environments (LUTH patient POS, Benue State IGR POS, Macro Hospital POS, Macro Estate POS).",
        "Implemented state management and application architecture using Flutter Bloc/Cubit.",
        "Debugged application issues, optimized existing features, and used Git for version control and collaborative development workflows."
      ],
      tech: ["Flutter", "Dart", "REST APIs", "Bloc/Cubit", "SQLite", "Git", "Figma"]
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "University of Ilorin (UNILORIN)",
      degree: "Bachelor of Science in Computer Science",
      duration: "2023 - 2027 (Expected)",
      details: "Field of Study: Computer Science. Currently studying Computer Science with a strong interest in software development, mobile application development, backend engineering, databases, and emerging technologies."
    },
    {
      id: "edu-2",
      institution: "Klemweb Institute",
      degree: "Diploma in Web Development",
      duration: "2023 - 2024",
      details: "Completed intensive training in web development. Gained a solid foundation in frontend and backend technologies including HTML5, CSS3, JavaScript, PHP, MySQL, and database-driven CRUD applications."
    }
  ]
};
