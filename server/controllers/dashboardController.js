import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Message from '../models/Message.js';
import Profile from '../models/Profile.js';

// @desc    Get aggregated dashboard stats for admin
// @route   GET /api/dashboard/stats
// @access  Private
export const getDashboardStats = async (req, res) => {
  const [
    totalProjects,
    featuredProjects,
    publishedProjects,
    totalSkills,
    totalExperience,
    totalMessages,
    unreadMessages,
    recentMessages,
    recentProjects,
    profile,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ isFeatured: true }),
    Project.countDocuments({ isPublished: true }),
    Skill.countDocuments(),
    Experience.countDocuments(),
    Message.countDocuments(),
    Message.countDocuments({ isRead: false }),
    Message.find().sort({ createdAt: -1 }).limit(5),
    Project.find().sort({ updatedAt: -1 }).limit(5),
    Profile.findOne(),
  ]);

  res.status(200).json({
    success: true,
    data: {
      stats: {
        totalProjects,
        featuredProjects,
        publishedProjects,
        totalSkills,
        totalExperience,
        totalMessages,
        unreadMessages,
      },
      recentMessages,
      recentProjects,
      profile,
    },
  });
};
