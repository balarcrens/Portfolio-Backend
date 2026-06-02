const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: [true, 'Please provide a project name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide a project description']
    },
    tech: {
        type: [String],
        default: []
    },
    image: {
        type: String,
        default: ''
    },
    link: {
        type: String,
        default: ''
    },
    type: {
        type: String,
        default: 'Web Application'
    },
    blend: {
        type: String,
        default: 'mix-blend-screen opacity-70'
    }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
