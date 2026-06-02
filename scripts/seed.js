const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('../models/Admin');
const Project = require('../models/Project');

// Load environment variables
dotenv.config();

const SEED_PROJECTS = [
    {
        id: '01',
        name: 'CartivoShop',
        description: 'A full-stack e-commerce platform featuring secure authentication, product management, shopping cart functionality, order processing, and an intuitive shopping experience across all devices.',
        tech: ['React JS', 'Node JS', 'Express JS', 'PostgreSQL', 'Tailwind CSS'],
        image: 'imgCartivoshop',
        link: 'https://cartivoshop.vercel.app',
        type: 'Full-Stack E-Commerce',
        blend: 'mix-blend-screen opacity-70'
    },
    {
        id: '02',
        name: 'iFlexPDF',
        description: 'A web-based PDF toolkit that allows users to merge, split, compress, convert, lock, unlock, and organize PDF documents through a secure and user-friendly interface.',
        tech: ['React JS', 'PDF Processing', 'Tailwind CSS', 'Local Storage'],
        image: 'imgIflexpdf',
        link: 'https://iflexpdf.online',
        type: 'Web Utility Toolkit',
        blend: 'mix-blend-screen opacity-70'
    },
    {
        id: '03',
        name: 'NexoraNews',
        description: 'A modern news platform delivering categorized content, responsive layouts, optimized performance, and an engaging reading experience for users across devices.',
        tech: ['React JS', 'Node JS', 'Express JS', 'MongoDB', 'REST API'],
        image: 'imgNexoranews',
        link: 'https://nexoranews.netlify.app',
        type: 'Modern News Portal',
        blend: 'mix-blend-screen opacity-70'
    },
    {
        id: '04',
        name: 'Helpyzo',
        description: 'A home services marketplace that connects customers with verified service professionals, including plumbers, electricians, technicians, and other local service providers.',
        tech: ['React JS', 'Node JS', 'Express JS', 'MongoDB', 'Geo-Filtering'],
        image: 'imgHelpyzo',
        link: 'https://helpyzo.netlify.app',
        type: 'Services Marketplace',
        blend: 'mix-blend-screen opacity-70'
    },
    {
        id: '05',
        name: 'Restaurant POS',
        description: 'A restaurant management and point-of-sale system designed to streamline order processing, billing, menu management, and operational workflows.',
        tech: ['React JS', 'Node JS', 'Express JS', 'PostgreSQL', 'Dashboard'],
        image: 'imgRestaurantPos',
        link: 'https://restaurant-pos-crens.vercel.app',
        type: 'Restaurant Management & POS',
        blend: 'mix-blend-screen opacity-70'
    },
    {
        id: '06',
        name: 'ShreeExpress',
        description: 'A courier and logistics management platform providing shipment tracking, delivery management, customer records, and operational monitoring tools.',
        tech: ['React JS', 'Node JS', 'Express JS', 'MongoDB', 'Audit Logging'],
        image: 'imgShreeexpress',
        link: 'https://shreexpresscourier.netlify.app',
        type: 'Courier & Logistics Tracker',
        blend: 'mix-blend-screen opacity-70'
    },
    {
        id: '07',
        name: 'Moviela',
        description: 'A movie discovery platform that enables users to explore movie information, ratings, categories, trending content, and detailed entertainment insights.',
        tech: ['React JS', 'Tailwind CSS', 'Vite', 'Dynamic Search'],
        image: 'imgMoviela',
        link: 'https://moviela.vercel.app',
        type: 'Movie Discovery Interface',
        blend: 'mix-blend-screen opacity-70'
    },
    {
        id: '08',
        name: 'Final Destination Tour',
        description: 'A tour and travel booking platform that allows users to explore destinations, browse tour packages, view travel details, and submit booking inquiries through a responsive and user-friendly interface.',
        tech: ['React JS', 'PHP', 'MySQL', 'Travel Booking'],
        image: 'imgFinalDestination',
        link: 'https://finaldestinationtour.vercel.app/',
        type: 'Travel Tour Booking Platform',
        blend: 'mix-blend-screen opacity-70'
    }
];

const seedDB = async () => {
    try {
        console.log('[SEEDER] Connecting to database...');
        await mongoose.connect(process.env.MONGO_URI);
        console.log('[SEEDER] Connected to MongoDB.');

        // 1. Clear Admin Collection
        console.log('[SEEDER] Cleaning Admin collection...');
        await Admin.deleteMany({});

        // 2. Create Default Admin User & New Requested Admin User
        console.log('[SEEDER] Seeding admin accounts...');

        // Default Backup Admin
        const defaultAdmin = new Admin({
            username: 'admin',
            password: 'admin123'
        });
        await defaultAdmin.save();
        console.log(`[SEEDER] Default backup admin seeded!`);

        // Requested Admin Account
        const requestedAdmin = new Admin({
            username: 'balarcrens',
            password: 'crens446'
        });
        await requestedAdmin.save();
        console.log(`[SEEDER] Requested new admin seeded successfully!`);
        console.log(` -> Username: balarcrens`);
        console.log(` -> Password: crens446`);

        // 3. Clear Projects Collection
        console.log('[SEEDER] Cleaning Projects collection...');
        await Project.deleteMany({});

        // 4. Seed Projects
        console.log('[SEEDER] Seeding projects...');
        await Project.insertMany(SEED_PROJECTS);
        console.log(`[SEEDER] ${SEED_PROJECTS.length} projects seeded successfully with core fields!`);

        console.log('[SEEDER] Database seeding completed successfully.');
        process.exit(0);
    } catch (error) {
        console.error(`[SEEDER ERROR] Seeding aborted: ${error.message}`);
        process.exit(1);
    }
};

seedDB();
