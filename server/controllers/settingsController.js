import SiteSettings from '../models/SiteSettings.js';

// @desc    Get site settings
// @route   GET /api/settings
// @access  Public
export const getSettings = async (req, res) => {
  let settings = await SiteSettings.findOne();

  if (!settings) {
    settings = await SiteSettings.create({
      siteTitle: 'Manish Singh Kushwah | Full Stack Developer & MERN Specialist',
      siteDescription: 'Portfolio of Manish Singh Kushwah. MERN Stack Developer building modern, performant web applications.',
    });
  }

  res.status(200).json({
    success: true,
    data: settings,
  });
};

// @desc    Update site settings
// @route   PUT /api/settings
// @access  Private
export const updateSettings = async (req, res) => {
  let settings = await SiteSettings.findOne();

  if (!settings) {
    settings = new SiteSettings();
  }

  if (typeof req.body.metaKeywords === 'string') {
    try {
      req.body.metaKeywords = JSON.parse(req.body.metaKeywords);
    } catch (e) {
      req.body.metaKeywords = req.body.metaKeywords.split(',').map((k) => k.trim()).filter(Boolean);
    }
  }

  if (typeof req.body.socialLinks === 'string') {
    try {
      req.body.socialLinks = JSON.parse(req.body.socialLinks);
    } catch (e) {
      // Keep as is
    }
  }

  Object.assign(settings, req.body);
  const updatedSettings = await settings.save();

  res.status(200).json({
    success: true,
    message: 'Settings updated successfully',
    data: updatedSettings,
  });
};
