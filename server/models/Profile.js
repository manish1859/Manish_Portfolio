import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      default: 'Manish Singh Kushwah',
    },
    title: {
      type: String,
      required: [true, 'Professional title is required'],
      default: 'Full Stack Developer | MERN Stack Developer',
    },
    tagline: {
      type: String,
      default: 'Passionate about crafting scalable, modern, high-performance web applications and intuitive digital experiences.',
    },
    bio: {
      type: String,
      default: 'Self-driven and innovative Full Stack Developer with deep expertise in MongoDB, Express.js, React.js, and Node.js. Dedicated to clean architecture, component design, and building robust end-to-end applications.',
    },
    aboutMe: {
      type: String,
      default: 'Hello! I am Manish Singh Kushwah, a passionate Full Stack Developer with hands-on expertise building production-ready applications with the MERN stack. I specialize in developing intuitive frontend interfaces using React, Bootstrap, and modern CSS, paired with secure, performant RESTful APIs and MongoDB databases. I love turning complex problems into elegant, maintainable code.',
    },
    educationAndGoals: {
      type: String,
      default: 'Holding a strong technical academic foundation in Computer Applications, my goal is to deliver impactful software solutions, continuously master modern architectures, and collaborate with forward-thinking teams across the globe.',
    },
    avatar: {
      type: String,
      default: '/images/profile.jpg',
    },
    resumeUrl: {
      type: String,
      default: '/uploads/Manish_Singh_Kushwah_Resume.pdf',
    },
    email: {
      type: String,
      default: 'manishsinghkushwah@example.com',
    },
    phone: {
      type: String,
      default: '+91 98765 43210',
    },
    location: {
      type: String,
      default: 'India',
    },
    isAvailableForHire: {
      type: Boolean,
      default: true,
    },
    availabilityStatus: {
      type: String,
      default: 'Available for Full-time Roles & Freelance',
    },
    socialLinks: {
      github: {
        type: String,
        default: 'https://github.com/manishsinghkushwah',
      },
      linkedin: {
        type: String,
        default: 'https://linkedin.com/in/manishsinghkushwah',
      },
      twitter: {
        type: String,
        default: 'https://twitter.com/manish_dev',
      },
      leetcode: {
        type: String,
        default: 'https://leetcode.com',
      },
    },
    stats: {
      yearsExperience: { type: Number, default: 2 },
      projectsCompleted: { type: Number, default: 15 },
      happyClients: { type: Number, default: 12 },
      codeCommits: { type: Number, default: 650 },
    },
  },
  {
    timestamps: true,
  }
);

const Profile = mongoose.model('Profile', profileSchema);
export default Profile;
