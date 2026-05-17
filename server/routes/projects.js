import express from 'express';
import Project from '../models/Project.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all projects (public)
router.get('/', async (req, res) => {
    try {
        const projects = await Project.find({ featured: true })
            .sort({ order: 1, createdAt: -1 });
        res.json({ 
            success: true,
            data: projects 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
});

// Get single project (public)
router.get('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ 
                success: false,
                message: 'Project not found' 
            });
        }
        res.json({ 
            success: true,
            data: project 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
});

// Create project (protected)
router.post('/', authenticateToken, async (req, res) => {
    try {
        const project = new Project(req.body);
        await project.save();
        res.status(201).json({ 
            success: true,
            data: project 
        });
    } catch (error) {
        res.status(400).json({ 
            success: false,
            message: error.message 
        });
    }
});

// Update project (protected)
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!project) {
            return res.status(404).json({ 
                success: false,
                message: 'Project not found' 
            });
        }
        res.json({ 
            success: true,
            data: project 
        });
    } catch (error) {
        res.status(400).json({ 
            success: false,
            message: error.message 
        });
    }
});

// Delete project (protected)
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);
        if (!project) {
            return res.status(404).json({ 
                success: false,
                message: 'Project not found' 
            });
        }
        res.json({ 
            success: true,
            message: 'Project deleted successfully' 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
});

export default router;
