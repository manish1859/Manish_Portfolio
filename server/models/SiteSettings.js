import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema(
  {
    siteTitle: {
      type: String,
      default: 'Manish Singh Kushwah | Full Stack Developer & MERN Specialist',
    },
    siteDescription: {
      type: String,
      default: 'Official personal portfolio of Manish Singh Kushwah. Production-grade MERN stack applications, robust REST APIs, modern UI/UX design, and scalable web architectures.',
    },
    metaKeywords: [
      {
        type: String,
      },
    ],
    contactEmail: {
      type: String,
      default: 'manishsinghkushwah@example.com',
    },
    availabilityStatus: {
      type: String,
      default: 'Available for full-time roles & high-impact projects',
    },
    resumeUrl: {
      type: String,
      default: '/uploads/Manish_Singh_Kushwah_Resume.pdf',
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
    },
  },
  {
    timestamps: true,
  }
);

const SiteSettings = mongoose.model('SiteSettings', siteSettingsSchema);
export default SiteSettings;
