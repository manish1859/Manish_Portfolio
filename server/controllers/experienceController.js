import Experience from '../models/Experience.js';

// @desc    Get experience and education entries
// @route   GET /api/experience
// @access  Public
export const getExperience = async (req, res) => {
  const { all, type } = req.query;

  const query = {};
  if (all !== 'true') {
    query.isVisible = true;
  }
  if (type) {
    query.type = type;
  }

  const entries = await Experience.find(query).sort({ order: 1, createdAt: -1 });

  res.status(200).json({
    success: true,
    count: entries.length,
    data: entries,
  });
};

// @desc    Create experience or education entry
// @route   POST /api/experience
// @access  Private
export const createExperience = async (req, res) => {
  const data = { ...req.body };

  if (typeof data.highlights === 'string') {
    try {
      data.highlights = JSON.parse(data.highlights);
    } catch (e) {
      data.highlights = data.highlights.split('\n').map((h) => h.trim()).filter(Boolean);
    }
  }

  if (typeof data.technologies === 'string') {
    try {
      data.technologies = JSON.parse(data.technologies);
    } catch (e) {
      data.technologies = data.technologies.split(',').map((t) => t.trim()).filter(Boolean);
    }
  }

  const entry = await Experience.create(data);

  res.status(201).json({
    success: true,
    message: 'Entry created successfully',
    data: entry,
  });
};

// @desc    Update experience or education entry
// @route   PUT /api/experience/:id
// @access  Private
export const updateExperience = async (req, res) => {
  let entry = await Experience.findById(req.params.id);

  if (!entry) {
    return res.status(404).json({
      success: false,
      message: 'Entry not found',
    });
  }

  const data = { ...req.body };

  if (typeof data.highlights === 'string') {
    try {
      data.highlights = JSON.parse(data.highlights);
    } catch (e) {
      data.highlights = data.highlights.split('\n').map((h) => h.trim()).filter(Boolean);
    }
  }

  if (typeof data.technologies === 'string') {
    try {
      data.technologies = JSON.parse(data.technologies);
    } catch (e) {
      data.technologies = data.technologies.split(',').map((t) => t.trim()).filter(Boolean);
    }
  }

  entry = await Experience.findByIdAndUpdate(req.params.id, data, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Entry updated successfully',
    data: entry,
  });
};

// @desc    Delete experience or education entry
// @route   DELETE /api/experience/:id
// @access  Private
export const deleteExperience = async (req, res) => {
  const entry = await Experience.findById(req.params.id);

  if (!entry) {
    return res.status(404).json({
      success: false,
      message: 'Entry not found',
    });
  }

  await entry.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Entry deleted successfully',
  });
};
