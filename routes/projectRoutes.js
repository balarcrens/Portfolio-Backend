const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { protect } = require('../middleware/authMiddleware');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
router.get('/', async (req, res) => {
    try {
        const projects = await Project.find({}).sort({ id: 1 }); // Sort by project id ('01', '02', etc.)
        res.status(200).json({ success: true, count: projects.length, data: projects });
    } catch (error) {
        console.error(`[PROJECT ROUTE ERROR] Fetch error: ${error.message}`);
        res.status(500).json({ success: false, message: 'Server error while fetching projects' });
    }
});

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const projectData = req.body;

        // Auto-assign project ID string if not provided (e.g., finding the highest current ID and incrementing it)
        if (!projectData.id) {
            const lastProject = await Project.findOne({}).sort({ id: -1 });
            let nextId = 1;
            if (lastProject && !isNaN(parseInt(lastProject.id))) {
                nextId = parseInt(lastProject.id) + 1;
            }
            projectData.id = nextId.toString().padStart(2, '0');
        }

        const project = await Project.create(projectData);
        res.status(201).json({ success: true, data: project });
    } catch (error) {
        console.error(`[PROJECT ROUTE ERROR] Creation error: ${error.message}`);
        res.status(400).json({ success: false, message: error.message || 'Validation error while creating project' });
    }
});

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        let project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(444).json({ success: false, message: 'Project not found' });
        }

        project = await Project.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: project });
    } catch (error) {
        console.error(`[PROJECT ROUTE ERROR] Update error: ${error.message}`);
        res.status(400).json({ success: false, message: error.message || 'Error updating project' });
    }
});

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        await Project.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Project deleted successfully' });
    } catch (error) {
        console.error(`[PROJECT ROUTE ERROR] Deletion error: ${error.message}`);
        res.status(400).json({ success: false, message: 'Error deleting project' });
    }
});

module.exports = router;
