import express from 'express';
import Skill from '../models/Skill.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all skills (public)
router.get('/', async (req, res) => {
    try {
        const skills = await Skill.find().sort({ order: 1 });
        res.json({ 
            success: true,
            data: skills 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
});

// Create skill (protected)
router.post('/', authenticateToken, async (req, res) => {
    try {
        const skill = new Skill(req.body);
        await skill.save();
        res.status(201).json({ 
            success: true,
            data: skill 
        });
    } catch (error) {
        res.status(400).json({ 
            success: false,
            message: error.message 
        });
    }
});

// Update skill (protected)
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const skill = await Skill.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!skill) {
            return res.status(404).json({ 
                success: false,
                message: 'Skill not found' 
            });
        }
        res.json({ 
            success: true,
            data: skill 
        });
    } catch (error) {
        res.status(400).json({ 
            success: false,
            message: error.message 
        });
    }
});

// Delete skill (protected)
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const skill = await Skill.findByIdAndDelete(req.params.id);
        if (!skill) {
            return res.status(404).json({ 
                success: false,
                message: 'Skill not found' 
            });
        }
        res.json({ 
            success: true,
            message: 'Skill deleted successfully' 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            message: error.message 
        });
    }
});

export default router;
