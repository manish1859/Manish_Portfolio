import Project from '../models/Project.js';
import { fileToDataUrl } from '../middleware/uploadMiddleware.js';

// @desc    Get all projects (public gets published only, admin gets all)
// @route   GET /api/projects
// @access  Public / Private
export const getProjects = async (req, res) => {
  const { category, featured, all, search } = req.query;

  const query = {};

  // If not explicitly requesting all (e.g. from admin)
  if (all !== 'true') {
    query.isPublished = true;
  }

  if (category && category !== 'All') {
    query.category = category;
  }

  if (featured === 'true') {
    query.isFeatured = true;
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { technologies: { $in: [new RegExp(search, 'i')] } },
    ];
  }

  const projects = await Project.find(query).sort({ order: 1, createdAt: -1 });

  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects,
  });
};

// @desc    Get project by ID or slug
// @route   GET /api/projects/:id
// @access  Public
export const getProjectById = async (req, res) => {
  const { id } = req.params;

  let project;
  // If valid mongo ObjectId
  if (id.match(/^[0-9a-fA-F]{24}$/)) {
    project = await Project.findById(id);
  } else {
    project = await Project.findOne({ slug: id });
  }

  if (!project) {
    return res.status(404).json({
      success: false,
      message: 'Project not found with the provided identifier.',
    });
  }

  res.status(200).json({
    success: true,
    data: project,
  });
};

// @desc    Create project
// @route   POST /api/projects
// @access  Private
export const createProject = async (req, res) => {
  const projectData = { ...req.body };

  // Handle uploaded thumbnail (persistent Base64 Data URL in MongoDB)
  if (req.file) {
    projectData.thumbnail = fileToDataUrl(req.file);
  }

  // Parse arrays if passed as JSON string or comma-separated
  if (typeof projectData.technologies === 'string') {
    try {
      projectData.technologies = JSON.parse(projectData.technologies);
    } catch (e) {
      projectData.technologies = projectData.technologies.split(',').map((t) => t.trim()).filter(Boolean);
    }
  }

  if (typeof projectData.features === 'string') {
    try {
      projectData.features = JSON.parse(projectData.features);
    } catch (e) {
      projectData.features = projectData.features.split('\n').map((f) => f.trim()).filter(Boolean);
    }
  }

  const project = await Project.create(projectData);

  res.status(201).json({
    success: true,
    message: 'Project created successfully',
    data: project,
  });
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
export const updateProject = async (req, res) => {
  let project = await Project.findById(req.params.id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: 'Project not found',
    });
  }

  const updateData = { ...req.body };

  // Handle uploaded thumbnail (persistent Base64 Data URL in MongoDB)
  if (req.file) {
    updateData.thumbnail = fileToDataUrl(req.file);
  }

  if (typeof updateData.technologies === 'string') {
    try {
      updateData.technologies = JSON.parse(updateData.technologies);
    } catch (e) {
      updateData.technologies = updateData.technologies.split(',').map((t) => t.trim()).filter(Boolean);
    }
  }

  if (typeof updateData.features === 'string') {
    try {
      updateData.features = JSON.parse(updateData.features);
    } catch (e) {
      updateData.features = updateData.features.split('\n').map((f) => f.trim()).filter(Boolean);
    }
  }

  project = await Project.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Project updated successfully',
    data: project,
  });
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
export const deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: 'Project not found',
    });
  }

  await project.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Project deleted successfully',
  });
};
