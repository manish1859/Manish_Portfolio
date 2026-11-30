import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
    },
    tagline: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Short description is required'],
    },
    fullDescription: {
      type: String,
    },
    features: [
      {
        type: String,
      },
    ],
    technologies: [
      {
        type: String,
        required: true,
      },
    ],
    category: {
      type: String,
      enum: ['Full Stack', 'Frontend', 'Backend', 'MERN Stack', 'API / Tools'],
      default: 'Full Stack',
    },
    thumbnail: {
      type: String,
      default: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    },
    images: [
      {
        type: String,
      },
    ],
    liveDemo: {
      type: String,
      trim: true,
    },
    githubRepo: {
      type: String,
      trim: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Auto-generate slug before saving
projectSchema.pre('save', function (next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

const Project = mongoose.model('Project', projectSchema);
export default Project;
