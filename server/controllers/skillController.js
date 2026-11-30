import Skill from '../models/Skill.js';

// @desc    Get all skills
// @route   GET /api/skills
// @access  Public
export const getSkills = async (req, res) => {
  const skills = await Skill.find().sort({ order: 1, createdAt: 1 });

  // Also return grouped by category for frontend convenience
  const grouped = {
    Frontend: skills.filter((s) => s.category === 'Frontend'),
    Backend: skills.filter((s) => s.category === 'Backend'),
    Database: skills.filter((s) => s.category === 'Database'),
    Tools: skills.filter((s) => s.category === 'Tools'),
  };

  res.status(200).json({
    success: true,
    count: skills.length,
    data: skills,
    grouped,
  });
};

// @desc    Create skill
// @route   POST /api/skills
// @access  Private
export const createSkill = async (req, res) => {
  const { name, category, proficiency, icon, order, isFeatured } = req.body;

  const skill = await Skill.create({
    name,
    category,
    proficiency: Number(proficiency) || 80,
    icon: icon || 'SiCode',
    order: Number(order) || 0,
    isFeatured: isFeatured !== undefined ? isFeatured : true,
  });

  res.status(201).json({
    success: true,
    message: 'Skill added successfully',
    data: skill,
  });
};

// @desc    Update skill
// @route   PUT /api/skills/:id
// @access  Private
export const updateSkill = async (req, res) => {
  let skill = await Skill.findById(req.params.id);

  if (!skill) {
    return res.status(404).json({
      success: false,
      message: 'Skill not found',
    });
  }

  skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Skill updated successfully',
    data: skill,
  });
};

// @desc    Delete skill
// @route   DELETE /api/skills/:id
// @access  Private
export const deleteSkill = async (req, res) => {
  const skill = await Skill.findById(req.params.id);

  if (!skill) {
    return res.status(404).json({
      success: false,
      message: 'Skill not found',
    });
  }

  await skill.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Skill deleted successfully',
  });
};
