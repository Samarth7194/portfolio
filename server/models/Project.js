import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Full Stack', 'AI/ML', 'Computer Vision', 'GenAI', 'SaaS', 'CMS', 'API', 'Real-time']
    },
    technologies: [{
        type: String
    }],
    liveLink: {
        type: String,
        default: '#'
    },
    githubLink: {
        type: String,
        default: '#'
    },
    gradient: {
        type: String,
        enum: ['gradient-1', 'gradient-2', 'gradient-3', 'gradient-4'],
        default: 'gradient-1'
    },
    featured: {
        type: Boolean,
        default: true
    },
    order: {
        type: Number,
        default: 0
    }
}, { 
    timestamps: true 
});

export default mongoose.model('Project', projectSchema);
