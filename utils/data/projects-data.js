import ayla from '/public/image/ayla.jpg';
import crefin from '/public/image/crefin.jpg';
import realEstate from '/public/image/real-estate.jpg';
import travel from '/public/image/travel.jpg';

export const projectsData = [
    {
        id: 1,
        name: 'PoolCarz',
        description: "PoolCarz is a dynamic ride-sharing platform built with Angular, designed to connect users traveling to similar destinations. It features secure authentication, route matching, and real-time ride updates, enabling students and professionals to reduce costs and promote eco-friendly travel.",
        tools: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
        role: 'Full Stack Developer',
        code: 'https://github.com/jayakrishnamarisetty', 
        demo: '',
        image: crefin,
    },
    {
        id: 2,
        name: 'Infrastructure Tracker',
        description: "A React and Angular-based application for tracking infrastructure details across college campuses. It allows administrators to monitor halls, classrooms, and equipment such as fans and lights. Data is stored in MongoDB and visualized with graphs for easy analysis, ensuring transparency and efficiency.",
        tools: ['React', 'Angular', 'MongoDB', 'Express', 'Node.js', 'Sass'],
        role: 'Full Stack Developer',
        code: 'https://github.com/jayakrishnamarisetty', 
        demo: '',
        image: realEstate,
    },
    {
        id: 3,
        name: 'AI Student Analysis & Placement Training (AI Wise)',
        description: "AI Wise is a student analysis and placement training platform that leverages AI/ML to help students practice interview questions, take mock interviews, and receive personalized analysis of their performance. Built with TensorFlow and PyTorch, it provides insights to boost placement readiness.",
        tools: ['TensorFlow', 'PyTorch', 'React', 'Node.js', 'Express', 'MongoDB'],
        role: 'AI/ML Developer',
        code: 'https://github.com/jayakrishnamarisetty/ai-wise',
        demo: 'https://project-final-version1.vercel.app/',
        image: travel,
    },
    
    {
        id: 5,
        name: 'Traffic Signal Recognition System',
        description: "An AI/ML project built to recognize traffic signals using deep learning models. Implemented with computer vision techniques, it helps in detecting and classifying traffic signs to support intelligent transportation systems.",
        tools: ['Python', 'TensorFlow', 'OpenCV', 'Keras'],
        role: 'AI/ML Developer',
        code: 'https://github.com/jayakrishnamarisetty/ai-project',
        demo: '',
        image: travel,
    },
];
