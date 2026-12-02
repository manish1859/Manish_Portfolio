import Profile from '../models/Profile.js';
import { fileToDataUrl } from '../middleware/uploadMiddleware.js';

// @desc    Get profile details
// @route   GET /api/profile
// @access  Public
export const getProfile = async (req, res) => {
  let profile = await Profile.findOne();

  // If no profile exists yet, create default
  if (!profile) {
    profile = await Profile.create({
      fullName: 'Manish Singh Kushwah',
      title: 'Full Stack Developer | MERN Stack Developer',
      bio: 'Innovative Full Stack Developer with expertise in building responsive, scalable, and secure web applications using the MERN stack.',
    });
  }

  res.status(200).json({
    success: true,
    data: profile,
  });
};

// @desc    Update profile
// @route   PUT /api/profile
// @access  Private
export const updateProfile = async (req, res) => {
  let profile = await Profile.findOne();

  if (!profile) {
    profile = new Profile();
  }

  // Handle uploaded files (store as persistent Base64 Data URLs in MongoDB)
  if (req.files) {
    if (req.files.avatar && req.files.avatar[0]) {
      req.body.avatar = fileToDataUrl(req.files.avatar[0]);
    }
    if (req.files.resume && req.files.resume[0]) {
      req.body.resumeUrl = fileToDataUrl(req.files.resume[0]);
    }
  } else if (req.file) {
    req.body.avatar = fileToDataUrl(req.file);
  }

  // Parse nested objects if sent as JSON strings via FormData
  if (typeof req.body.socialLinks === 'string') {
    try {
      req.body.socialLinks = JSON.parse(req.body.socialLinks);
    } catch (e) {
      // Keep as is
    }
  }

  if (typeof req.body.stats === 'string') {
    try {
      req.body.stats = JSON.parse(req.body.stats);
    } catch (e) {
      // Keep as is
    }
  }

  Object.assign(profile, req.body);
  const updatedProfile = await profile.save();

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: updatedProfile,
  });
};
