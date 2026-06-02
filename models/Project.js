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
    role: {
        type: String,
        default: 'Developer'
    },
    timeline: {
        type: String,
        default: ''
    },
    challenge: {
        type: String,
        default: ''
    },
    solution: {
        type: String,
        default: ''
    },
    features: {
        type: [String],
        default: []
    },
    stackFront: {
        type: [String],
        default: []
    },
    stackBack: {
        type: [String],
        default: []
    },
    stackDb: {
        type: [String],
        default: []
    },
    stackDevOps: {
        type: [String],
        default: []
    },
    metricPerf: {
        type: String,
        default: ''
    },
    metricResp: {
        type: String,
        default: ''
    },
    metricArch: {
        type: String,
        default: ''
    },
    blend: {
        type: String,
        default: 'mix-blend-screen opacity-70'
    }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
