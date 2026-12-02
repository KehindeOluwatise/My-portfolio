export interface ProjectScreenshot {
  src: string;
  caption: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  whatItDoes: string;
  role: string;
  category: 'mobile' | 'pos' | 'web';
  platform: 'mobile' | 'web';
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  achievements: string[];
  screenshots?: ProjectScreenshot[];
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
      id: "project-sproutly",
      title: "Sproutly",
      subtitle: "Daily Habit, Mood & Wellness Tracker",
      description: "A polished, local-first Flutter habit and mood companion built with a custom dark glassmorphic Material 3 interface, celebrating daily consistency through streaks, XP levels, and mindful reflection.",
      whatItDoes: "Helps users build lasting daily routines and understand their emotional well-being—allowing them to check off custom emoji habits, log their mood in one tap, write daily journal notes, take guided breathing breaks, and stay motivated with streaks, confetti celebrations, XP levels (Seedling to Legend), achievement badges, and 30-day progress insights.",
      role: "Mobile App Developer (Creator)",
      category: "mobile",
      platform: "mobile",
      tech: ["Flutter", "Dart", "SharedPreferences", "Local Notifications", "Custom Animations", "Material 3"],
      featured: true,
      achievements: [
        "Built a custom dark glassmorphic Material 3 UI with a floating navigation shell, animated confetti bursts on 100% days, and a guided breathing exercise timer.",
        "Implemented local-first persistence via SharedPreferences tracking daily habits, 5-level mood logs, journal entries, current/best streaks, XP progression, and 8 unlockable achievements.",
        "Integrated timezone-aware daily reminders with flutter_local_notifications and flutter_timezone alongside 7-day and 30-day mood and completion analytics."
      ],
      screenshots: [
        {
          src: "projects/sproutly_today.jpg",
          caption: "Today Dashboard — daily completion ring, 5-level mood check-in, journal, breathing shortcut, and active habits",
          alt: "Sproutly Today screen showing daily habit completion ring, mood check-in emojis, journal card, breathing exercise, and habit checklist"
        },
        {
          src: "projects/sproutly_insights.jpg",
          caption: "Insights & Analytics — current/best streaks, 30-day completion rate, average mood score, and 7-day trend chart",
          alt: "Sproutly Insights screen displaying streak metrics, 30-day completion rate, 7-day mood bar chart, and mood breakdown"
        },
        {
          src: "projects/sproutly_breathe.jpg",
          caption: "Guided Breathing — animated inhale/exhale mindfulness circle to reset between tasks",
          alt: "Sproutly guided breathing screen with glowing gradient breathing circle"
        },
        {
          src: "projects/sproutly_achievements.jpg",
          caption: "Achievements — milestone badges unlocked through streaks, perfect days, mood check-ins, and reflection",
          alt: "Sproutly Achievements screen showing unlocked milestone badges such as First Step, On Fire, Week Warrior, and Perfect Day"
        }
      ]
    },
    {
      id: "project-magodo",
      title: "Magodo Estate App",
      subtitle: "Resident Utility & Access Control App",
      description: "A comprehensive community management and resident services mobile application designed for the Magodo Residents Association (MRA) South West Zone.",
      whatItDoes: "Gives estate residents a single mobile hub to generate visitor entry passes (including 7-day frequent visitor tokens), trigger one-tap Security Alert or Ambulance emergency dispatches, register certified estate artisans, read estate announcements, and manage airtime, data, and utility payments.",
      role: "Mobile App Developer",
      category: "mobile",
      platform: "mobile",
      tech: ["Flutter", "Dart", "REST APIs", "Bloc/Cubit", "GoRouter", "GetIt"],
      featured: true,
      achievements: [
        "Engineered visitor token generation and real-time recent activity tracking workflows synced with gate security.",
        "Developed emergency alarm triggers ('Security Alert' and 'Ambulance' dispatch) connecting residents directly with estate guards and admins.",
        "Built certified artisan registration, announcement feeds, and resident utility modules using Flutter Bloc/Cubit and GoRouter."
      ],
      screenshots: [
        {
          src: "projects/magodo_mobile_home.jpg",
          caption: "Resident Home Dashboard — South West Zone metrics, Security Alert & Ambulance triggers, quick actions, and recent visitors",
          alt: "Magodo Estate App home screen showing South West Zone overview, emergency buttons, quick actions, and recent activities"
        },
        {
          src: "projects/magodo_visitor_token.jpg",
          caption: "New Visitor Token — form for scheduling single visits or 7-day frequent visitor access passes",
          alt: "Magodo Estate App New Visitor Token form screen"
        },
        {
          src: "projects/magodo_artisan_registration.jpg",
          caption: "Artisan Registration — certified estate artisan onboarding with trade, work location, and ID verification",
          alt: "Magodo Estate App Register Artisan form screen"
        },
        {
          src: "projects/magodo_mobile_login.jpg",
          caption: "Resident Sign-In — MRA South West Zone account authentication screen",
          alt: "Magodo Estate App sign-in screen"
        }
      ]
    },
    {
      id: "project-1",
      title: "LUTH Patient POS & Health Care App",
      subtitle: "Hospital Patient Portal & Cashier POS Suite",
      description: "A dual Flutter healthcare suite built for Lagos University Teaching Hospital (LUTH), pairing a patient-facing mobile portal with a dedicated cashier POS payment application.",
      whatItDoes: "Enables LUTH patients to sign up or log in with their hospital UHID, review outstanding clinical invoices, settle hospital bills, and reach SERVICOM support/telemedicine, while hospital cashiers process QR card and terminal payments at paypoints.",
      role: "Mobile App Developer",
      category: "pos",
      platform: "mobile",
      tech: ["Flutter", "Dart", "REST APIs", "Bloc/Cubit", "POS SDK", "Socket.IO"],
      featured: true,
      achievements: [
        "Built UHID patient onboarding, PIN authentication, invoice lookup, outstanding balance tracking, and SERVICOM guide flows in the LUTH Patient App.",
        "Implemented the LUTH POS cashier app with QR card payment workflows, webhook confirmation, and native POS SDK bridge integration.",
        "Integrated RESTful APIs and real-time payment updates using Flutter Bloc/Cubit and GetIt dependency injection."
      ],
      screenshots: [
        {
          src: "projects/luth_patient_welcome.jpg",
          caption: "LUTH Patient App — welcome portal with UHID registration and encrypted patient login",
          alt: "LUTH Patient App welcome screen with Lagos University Teaching Hospital branding and UHID sign-up buttons"
        },
        {
          src: "projects/luth_pos_home.jpg",
          caption: "LUTH POS Terminal — hospital cashier screen for QR card payments and PCI DSS secured terminal status",
          alt: "LUTH POS home screen showing QR Card Payment and Direct Card Payment options"
        }
      ]
    },
    {
      id: "project-2",
      title: "Macro Estate POS",
      subtitle: "Estate Access Control & Utility Vending Suite",
      description: "A companion suite of Flutter access-control and utility-vending apps built for residential estate security gates and service paypoints.",
      whatItDoes: "Equips estate security officers to verify resident-generated visitor tokens and review check-in logs at the gate, while enabling utility and POS operators to vend private estate electricity, airtime, mobile data, cable TV subscriptions, and estate dues.",
      role: "Mobile App Developer",
      category: "pos",
      platform: "mobile",
      tech: ["Flutter", "Dart", "Bloc/Cubit", "REST APIs", "Local Storage", "POS SDK"],
      featured: true,
      achievements: [
        "Built the Security Access Control officer app with instant visitor token lookup, verification sheets, and persistent check-in history logs.",
        "Developed the Macro Estate Utilities service grid supporting private estate electricity, public power, airtime, data, cable TV, and estate dues collection.",
        "Designed fast, low-friction workflows tailored for gate security personnel and estate POS operators."
      ],
      screenshots: [
        {
          src: "projects/macro_estate_access.jpg",
          caption: "Security Access Control — gate officer dashboard for visitor token lookup and recent check-in logs",
          alt: "Macro Estate Security Access Control screen showing visitor token lookup and check-in logs"
        },
        {
          src: "projects/macro_estate_utilities.jpg",
          caption: "Macro Estate Utilities — multi-service vending grid for electricity, airtime, data, TV cable, and estate dues",
          alt: "Macro Estate Utilities service grid screen"
        }
      ]
    },
    {
      id: "project-3",
      title: "Benue State IGR POS",
      subtitle: "Government Revenue Collection App",
      description: "A custom Flutter POS collection terminal application developed to streamline internally generated revenue (IGR) payments across Benue State.",
      whatItDoes: "Empowers field revenue agents to log in securely on Android POS terminals, issue government revenue invoices, collect manual/MIFARE card payments, reconcile failed webhooks, and print or inspect terminal end-of-day (EOD) settlement reports.",
      role: "Mobile App Developer",
      category: "pos",
      platform: "mobile",
      tech: ["Flutter", "Dart", "Bloc/Cubit", "REST APIs", "NFC/MIFARE", "POS SDK"],
      featured: false,
      achievements: [
        "Built field-agent workflows for invoice creation, manual payment entry, MIFARE card registration, and merchant aggregate summaries.",
        "Implemented terminal end-of-day (EOD) reporting and failed-webhook reconciliation screens for reliable treasury settlement."
      ]
    },
    {
      id: "project-5",
      title: "SWZ Admin Dashboard",
      subtitle: "Estate Operations & Financial Management Portal",
      description: "A responsive React web administration portal built for the Magodo South West Zone estate management team to oversee operations, security, and utility financials.",
      whatItDoes: "Gives estate administrators a centralized web console to monitor active visitors and open incidents, verify artisans and construction sites, broadcast zone-wide emergency alerts, bulk-upload residents via CSV/XLSX/JSON, and inspect utility revenue trends.",
      role: "Frontend Developer",
      category: "web",
      platform: "web",
      tech: ["React", "Tailwind CSS", "React Router", "REST APIs"],
      featured: false,
      achievements: [
        "Built multi-module monitoring views for visitor access, properties, construction sites, artisans, incidents, and estate notices.",
        "Implemented bulk user upload, zone-wide emergency alert broadcasting, and utility financial dashboards with revenue and distribution breakdowns."
      ],
      screenshots: [
        {
          src: "projects/swz_admin_overview.jpg",
          caption: "Estate Admin Overview — active visitor & incident KPIs, emergency alert broadcast, and bulk user upload",
          alt: "SWZ Admin Dashboard overview page showing visitor metrics, emergency alert banner, and bulk user upload"
        },
        {
          src: "projects/swz_admin_financials.jpg",
          caption: "Utility Financial Dashboard — total revenue, electricity and water token analytics, and revenue trend charts",
          alt: "SWZ Admin Utility Financial Dashboard showing revenue trends and utility distribution"
        }
      ]
    },
    {
      id: "project-4",
      title: "Student Record Management System",
      subtitle: "CRUD-Based Academic Database Portal",
      description: "A secure database-driven web portal built to manage student courses, profiles, and academic records with a normalized relational schema.",
      whatItDoes: "Allows school administrators to register students, assign courses, search academic profiles, and update or archive records reliably through a structured PHP and MySQL CRUD interface.",
      role: "Backend Developer",
      category: "web",
      platform: "web",
      tech: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      featured: false,
      achievements: [
        "Designed normalized MySQL database tables with structured foreign keys and indexes to optimize query performance.",
        "Implemented session-based authentication and full CRUD workflows for managing student database records."
      ]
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
