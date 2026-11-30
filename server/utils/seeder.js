import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Admin from '../models/Admin.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Message from '../models/Message.js';
import SiteSettings from '../models/SiteSettings.js';

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('Clearing existing portfolio records...');

    await Promise.all([
      Admin.deleteMany(),
      Profile.deleteMany(),
      Project.deleteMany(),
      Skill.deleteMany(),
      Experience.deleteMany(),
      Message.deleteMany(),
      SiteSettings.deleteMany(),
    ]);

    // 1. Seed Admin
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@manishportfolio.dev';
    const adminPassword = process.env.ADMIN_PASSWORD || 'AdminPassword@2026';
    const adminName = process.env.ADMIN_NAME || 'Manish Singh Kushwah';

    const admin = await Admin.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    });
    console.log(`Admin account created: ${admin.email} (Password: ${adminPassword})`);

    // 2. Seed Profile
    const profile = await Profile.create({
      fullName: 'Manish Singh Kushwah',
      title: 'Full Stack Developer | MERN Stack Developer',
      tagline: 'Engineering scalable, performant web applications with clean architecture and modern UX.',
      bio: 'Energetic and detail-oriented Full Stack Developer with solid expertise across the MERN ecosystem (MongoDB, Express.js, React.js, Node.js). Passionate about crafting high-conversion web experiences, RESTful microservices, and maintainable systems.',
      aboutMe: 'I am a dedicated MERN Stack Developer focused on building dynamic, high-performance web applications that bridge intuitive user interfaces with resilient backends. With a strong foundation in modern JavaScript/TypeScript, React state management, Express REST architectures, and MongoDB schema design, I transform requirements into clean, scalable, production-grade solutions. Whether optimizing query performance or building pixel-perfect responsive layouts, I love solving real-world challenges with modern software engineering.',
      educationAndGoals: 'Armed with strong computer science principles and hands-on full-stack development experience, my mission is to deliver world-class digital products, contribute to open-source systems, and collaborate with high-performing engineering teams.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      resumeUrl: '/uploads/Manish_Singh_Kushwah_Resume.pdf',
      email: 'manishsinghkushwah@example.com',
      phone: '+91 98765 43210',
      location: 'India',
      isAvailableForHire: true,
      availabilityStatus: 'Available for full-time roles & freelance opportunities',
      socialLinks: {
        github: 'https://github.com/manishsinghkushwah',
        linkedin: 'https://linkedin.com/in/manishsinghkushwah',
        twitter: 'https://twitter.com/manish_dev',
        leetcode: 'https://leetcode.com',
      },
      stats: {
        yearsExperience: 2,
        projectsCompleted: 16,
        happyClients: 12,
        codeCommits: 750,
      },
    });
    console.log('Profile created');

    // 3. Seed Skills
    const skillsData = [
      // Frontend
      { name: 'HTML5 / Modern Semantics', category: 'Frontend', proficiency: 95, icon: 'SiHtml5', order: 1 },
      { name: 'CSS3 / Modern Layouts (Flex & Grid)', category: 'Frontend', proficiency: 92, icon: 'SiCss3', order: 2 },
      { name: 'JavaScript (ES6+)', category: 'Frontend', proficiency: 90, icon: 'SiJavascript', order: 3 },
      { name: 'React.js', category: 'Frontend', proficiency: 92, icon: 'SiReact', order: 4 },
      { name: 'Next.js', category: 'Frontend', proficiency: 85, icon: 'SiNextdotjs', order: 5 },
      { name: 'Bootstrap 5 & React-Bootstrap', category: 'Frontend', proficiency: 92, icon: 'SiBootstrap', order: 6 },
      { name: 'Tailwind CSS', category: 'Frontend', proficiency: 88, icon: 'SiTailwindcss', order: 7 },

      // Backend
      { name: 'Node.js', category: 'Backend', proficiency: 90, icon: 'SiNodedotjs', order: 1 },
      { name: 'Express.js', category: 'Backend', proficiency: 92, icon: 'SiExpress', order: 2 },
      { name: 'RESTful API Architecture', category: 'Backend', proficiency: 94, icon: 'SiPostman', order: 3 },
      { name: 'JWT & Cookie Authentication', category: 'Backend', proficiency: 90, icon: 'SiJsonwebtokens', order: 4 },
      { name: 'Microservices & Webhooks', category: 'Backend', proficiency: 82, icon: 'SiServerless', order: 5 },

      // Database
      { name: 'MongoDB & Atlas', category: 'Database', proficiency: 92, icon: 'SiMongodb', order: 1 },
      { name: 'Mongoose ODM', category: 'Database', proficiency: 94, icon: 'SiMongodb', order: 2 },
      { name: 'Data Modeling & Indexing', category: 'Database', proficiency: 88, icon: 'SiPostgresql', order: 3 },

      // Tools
      { name: 'Git & Version Control', category: 'Tools', proficiency: 90, icon: 'SiGit', order: 1 },
      { name: 'GitHub & CI/CD Workflows', category: 'Tools', proficiency: 88, icon: 'SiGithub', order: 2 },
      { name: 'Postman & API Testing', category: 'Tools', proficiency: 92, icon: 'SiPostman', order: 3 },
      { name: 'VS Code & Dev Ecosystem', category: 'Tools', proficiency: 95, icon: 'SiVisualstudiocode', order: 4 },
      { name: 'Vite & Webpack', category: 'Tools', proficiency: 86, icon: 'SiVite', order: 5 },
    ];

    await Skill.insertMany(skillsData);
    console.log(`Seeded ${skillsData.length} skills`);

    // 4. Seed Projects
    const projectsData = [
      {
        title: 'DevCollab Pro - Realtime Team Workspace',
        slug: 'devcollab-pro-realtime-team-workspace',
        tagline: 'Collaborative project management and realtime discussion board for software engineers.',
        description: 'A full-stack collaborative platform featuring role-based team management, Kanban project boards, live sprint analytics, and real-time updates via WebSockets.',
        fullDescription: 'DevCollab Pro was engineered to provide software teams with a frictionless sprint management experience. It features comprehensive project boards with drag-and-drop workflow lanes, JWT authentication in HTTP-only cookies, granular team permissions, activity logs, and a clean Stripe-inspired interface. Built from the ground up using React, Express, MongoDB, and Tailwind/Bootstrap styling.',
        features: [
          'Interactive Kanban sprint board with real-time status syncing',
          'Secure JWT authentication with role-based access control',
          'Document attachments and rich Markdown editor for issue specs',
          'Automated email notifications via Nodemailer',
          'Comprehensive metrics dashboard with sprint velocity charts'
        ],
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Bootstrap 5', 'Socket.io'],
        category: 'Full Stack',
        thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
        ],
        liveDemo: 'https://devcollab-demo.vercel.app',
        githubRepo: 'https://github.com/manishsinghkushwah/devcollab-pro',
        isFeatured: true,
        isPublished: true,
        order: 1,
      },
      {
        title: 'ShopSphere - High Performance E-Commerce API & Storefront',
        slug: 'shopsphere-ecommerce-storefront',
        tagline: 'Enterprise-grade MERN eCommerce platform with stripe payments and inventory tracking.',
        description: 'Complete e-commerce ecosystem with automated stock deduction, product filtering by specs, order lifecycle tracking, customer reviews, and admin dashboard.',
        fullDescription: 'ShopSphere provides a fast shopping experience with instant search, multi-criteria filtering, coupon code management, and an administrative CMS for catalog tracking. Features transactional integrity with MongoDB, secure payment processing, and responsive layout optimized for mobile conversion.',
        features: [
          'Dynamic faceted search and filtering by price, brand, and rating',
          'Shopping cart persistence with guest and authenticated sync',
          'Admin inventory manager with image upload via Multer',
          'Order invoice generation and shipment status tracking'
        ],
        technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Redux Toolkit', 'Bootstrap 5'],
        category: 'Full Stack',
        thumbnail: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80'
        ],
        liveDemo: 'https://shopsphere-store.vercel.app',
        githubRepo: 'https://github.com/manishsinghkushwah/shopsphere-ecommerce',
        isFeatured: true,
        isPublished: true,
        order: 2,
      },
      {
        title: 'PulseAnalytics - SaaS Performance Monitoring',
        slug: 'pulseanalytics-saas-monitoring',
        tagline: 'Developer metrics and server uptime monitoring application.',
        description: 'Clean metrics dashboard tracking API response latencies, server health heartbeats, incident alerts, and SLA availability reports.',
        fullDescription: 'PulseAnalytics gives engineering teams immediate visibility into their microservices. Configurable ping intervals, email alerts when latency spikes exceed thresholds, and historical uptime trends presented through clean charts.',
        features: [
          'Automated periodic uptime checks with latency aggregation',
          'Custom webhook alerting integration',
          'Interactive time-series charts with data zooming',
          'Team invitation and organization management'
        ],
        technologies: ['React.js', 'Express.js', 'Node.js', 'MongoDB', 'Chart.js', 'Bootstrap 5'],
        category: 'Full Stack',
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
        ],
        liveDemo: 'https://pulseanalytics-app.vercel.app',
        githubRepo: 'https://github.com/manishsinghkushwah/pulse-analytics',
        isFeatured: true,
        isPublished: true,
        order: 3,
      },
      {
        title: 'TaskFlow - Minimalist Agile Board',
        slug: 'taskflow-minimalist-agile-board',
        tagline: 'Distraction-free personal task management with keyboard shortcuts.',
        description: 'Fast, keyboard-driven productivity app with tags, priorities, deadline calendar, and exportable weekly productivity summaries.',
        fullDescription: 'Designed for professionals who need to capture tasks rapidly without cognitive overhead. Powered by lightweight REST endpoints and optimized React state updates.',
        features: [
          'Sub-second task creation with inline tagging (#work, #dev)',
          'Filter by due date, priority, and completion status',
          'Weekly productivity streak tracking and analytics',
          'Dark and light mode responsive themes'
        ],
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'React-Bootstrap'],
        category: 'Frontend',
        thumbnail: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=80'
        ],
        liveDemo: 'https://taskflow-clean.vercel.app',
        githubRepo: 'https://github.com/manishsinghkushwah/taskflow-board',
        isFeatured: false,
        isPublished: true,
        order: 4,
      },
    ];

    await Project.insertMany(projectsData);
    console.log(`Seeded ${projectsData.length} projects`);

    // 5. Seed Experience & Education
    const experienceData = [
      {
        title: 'Full Stack MERN Developer',
        organization: 'Independent Tech Solutions',
        type: 'Experience',
        location: 'Remote / Hybrid',
        startDate: 'July 2024',
        endDate: 'Present',
        isCurrent: true,
        description: 'Architecting and developing full-stack web applications for commercial clients using the MERN stack. Building RESTful APIs, implementing robust authentication flows, and designing responsive UI interfaces.',
        highlights: [
          'Designed and deployed responsive web apps increasing client engagement by 35%',
          'Built secure JWT authentication with HTTP-only cookies and bcrypt password hashing',
          'Optimized MongoDB queries with proper compound indexing, reducing latency by 40%',
          'Integrated third-party payment gateways and transactional email services'
        ],
        technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap 5', 'Git'],
        order: 1,
        isVisible: true,
      },
      {
        title: 'MERN Stack Web Development Intern',
        organization: 'Digital Software Labs',
        type: 'Internship',
        location: 'India',
        startDate: 'August 2023',
        endDate: 'March 2024',
        isCurrent: false,
        description: 'Contributed to front-end and back-end modules of enterprise web portals. Assisted in designing reusable React components, REST endpoints, and automated tests.',
        highlights: [
          'Developed 20+ responsive UI components with React and Bootstrap 5',
          'Implemented CRUD endpoints in Express with input validation and error handling',
          'Collaborated in agile team sprints using Git version control and code reviews'
        ],
        technologies: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'Postman'],
        order: 2,
        isVisible: true,
      },
      {
        title: 'Bachelor of Computer Applications (BCA)',
        organization: 'University Department of Computer Science',
        type: 'Education',
        location: 'India',
        startDate: 'August 2021',
        endDate: 'June 2024',
        isCurrent: false,
        description: 'Completed comprehensive degree curriculum covering Data Structures, Algorithms, Database Management Systems (DBMS), Object-Oriented Programming, and Web Engineering.',
        highlights: [
          'Graduated with First Class Honors',
          'Completed capstone MERN project awarded Best Project in technical showcase',
          'Active participant in coding hackathons and technical symposiums'
        ],
        technologies: ['C++', 'Java', 'Data Structures', 'DBMS', 'Web Development'],
        order: 3,
        isVisible: true,
      },
    ];

    await Experience.insertMany(experienceData);
    console.log(`Seeded ${experienceData.length} experience/education entries`);

    // 6. Seed SiteSettings
    await SiteSettings.create({
      siteTitle: 'Manish Singh Kushwah | Full Stack Developer & MERN Specialist',
      siteDescription: 'Official portfolio of Manish Singh Kushwah. MERN Stack Developer building high-performance web applications, scalable backends, and responsive UIs.',
      metaKeywords: ['MERN Stack', 'Full Stack Developer', 'React Developer', 'Node.js Developer', 'Manish Singh Kushwah'],
      contactEmail: 'manishsinghkushwah@example.com',
      availabilityStatus: 'Available for full-time roles & freelance contracts',
      resumeUrl: '/uploads/Manish_Singh_Kushwah_Resume.pdf',
      socialLinks: {
        github: 'https://github.com/manishsinghkushwah',
        linkedin: 'https://linkedin.com/in/manishsinghkushwah',
        twitter: 'https://twitter.com/manish_dev',
      },
    });
    console.log('SiteSettings created');

    // 7. Seed Sample Message
    await Message.create({
      name: 'Sarah Jenkins',
      email: 'sarah.jenkins@techrecruiter.com',
      subject: 'Senior Full Stack Role Opportunity',
      message: 'Hello Manish, I came across your impressive portfolio and recent MERN stack projects. We have an exciting full stack developer position that matches your skill set perfectly. Would you be open for a brief introductory call this week?',
      isRead: false,
      replied: false,
    });
    console.log('Sample contact message created');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
