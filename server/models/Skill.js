import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Skill category is required'],
      enum: ['Frontend', 'Backend', 'Database', 'Tools'],
    },
    proficiency: {
      type: Number,
      required: [true, 'Proficiency level (0-100) is required'],
      min: [0, 'Proficiency must be at least 0'],
      max: [100, 'Proficiency cannot exceed 100'],
      default: 85,
    },
    icon: {
      type: String,
      default: 'SiCode',
    },
    order: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Skill = mongoose.model('Skill', skillSchema);
export default Skill;
