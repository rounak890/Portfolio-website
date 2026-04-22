import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  nextjs,
  vuejs,
  sharpener,
  handsInTechnology,
  project1,
  project2,
  project3,
  project4,
  project5,
  project6,
  threejs,
} from '../assets';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'work',
    title: 'Work',
  },
  {
    id: 'projects',
    title: 'Projects',
  },
  {
    id: 'research',
    title: 'Research',
  },

  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  {
    title: 'AI Engineer',
    icon: web,
  },
  {
    title: 'ML Developer',
    icon: mobile,
  },
  {
    title: 'Backend Developer',
    icon: backend,
  },
  {
    title: 'Web Developer',
    icon: creator,
  },
];

const technologies = [
  {
    name: 'HTML 5',
    icon: html,
  },
  {
    name: 'CSS 3',
    icon: css,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'TypeScript',
    icon: typescript,
  },
  {
    name: 'React JS',
    icon: reactjs,
  },
  {
    name: 'Redux Toolkit',
    icon: redux,
  },
  {
    name: 'Tailwind CSS',
    icon: tailwind,
  },
  {
    name: 'Node JS',
    icon: nodejs,
  },
  {
    name: 'MongoDB',
    icon: mongodb,
  },
  {
    name: 'Three JS',
    icon: threejs,
  },
  {
    name: 'git',
    icon: git,
  },
  {
    name: 'Next JS',
    icon: nextjs,
  },
  {
    name: 'Vue JS',
    icon: vuejs,
  },
];

// const experiences = [
//   {
//     title: 'Node.js Developer',
//     company_name: 'xyz',
//     icon: sharpener,
//     iconBg: '#383E56',
//     date: 'Sept 2018 - April 2022',
//     points: [
//       'Developed and maintained robust, high-performance web applications using Node.js and related technologies.',
//       'Designed RESTful APIs and integrated third-party services to enhance application functionality.',
//       'Utilized Express.js for creating server-side logic and handling HTTP requests and responses.',
//       'Implemented real-time features using WebSocket and Socket.IO, enhancing user interaction and experience.',
//       'Used MongoDB and other NoSQL databases for efficient data storage and retrieval.',
//       'Deployed applications using cloud platforms such as AWS, Google Cloud, and Azure.',
//       'Participated in code reviews and provided constructive feedback to improve code quality and maintain best practices.',
//     ],
//   },
//   {
//     title: 'Full Stack Web Developer',
//     company_name: 'abcd',
//     icon: handsInTechnology,
//     iconBg: '#E6DEDD',
//     date: 'May 2022 - jan 2026',
//     points: [
//       'Designed and developed responsive, user-friendly web applications using HTML, CSS, and JavaScript.',
//       'Implemented client-side scripting and server-side programming to create dynamic, interactive web pages.',
//       'Utilized modern JavaScript frameworks and libraries such as React, Next, and Vue.js to build scalable front-end solutions.',
//       'Developed and maintained back-end services using Node.js, Express.js, and other server-side technologies.',
//       'Collaborated with UX/UI designers to translate design prototypes into functional, visually appealing web pages.',
//       'Managed databases using MySQL, PostgreSQL, and MongoDB for efficient data storage and retrieval.',
//       'Employed version control systems like Git for code collaboration and management.',
//       'Conducted code reviews and implemented best practices to maintain code quality and consistency.',
//       'Troubleshooted and resolved front-end and back-end issues to ensure smooth operation of web applications.',
//     ],
//   },
  
// ];
const experiences = [
  {
    title: 'IT Intern',
    company_name: 'Canam Consultants',
    icon: sharpener,
    iconBg: '#383E56',
    date: 'June 2025 - Aug 2025',
    points: [
      'Developed an AI-based IELTS mock interview platform covering all 4 sections, used by 200+ users.',
      'Achieved 90% accuracy in score prediction using machine learning models.',
      'Implemented consistency checks to flag visa rejection risks with 80% precision.',
      'Worked on integrating AI models into a scalable web-based system for real-time interaction.',
      'Collaborated with the team to improve system performance and user experience.',
    ],
  },
  {
    title: 'Campus Ambassador',
    company_name: 'BuildFastWithAI',
    icon: handsInTechnology,
    iconBg: '#E6DEDD',
    date: 'Nov 2024 - Feb 2025',
    points: [
      'Promoted AI-driven tools to 500+ students and professionals through targeted outreach.',
      'Organized 3+ webinars with 500+ participants to increase awareness and engagement.',
      'Boosted adoption of AI solutions by 25% using real-world demonstrations and feedback strategies.',
      'Developed strong communication, marketing, and community-building skills.',
    ],
  },
  {
    title: 'Freelance Deep Learning Specialist',
    company_name: 'Self-Employed',
    icon: sharpener,
    iconBg: '#383E56',
    date: 'Sep 2023 - Feb 2024',
    points: [
      'Optimized deep learning models, reducing inference time by up to 40% using pruning and quantization.',
      'Decreased model size by 20% through compression techniques for efficient edge deployment.',
      'Deployed models using ONNX runtime for faster and scalable inference.',
      'Worked on real-world AI solutions focusing on performance and efficiency improvements.',
    ],
  },
];

const testimonials = [
  {
    testimonial:
      'I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.',
    name: 'Sara Lee',
    designation: 'CFO',
    company: 'Acme Co',
    image: 'https://randomuser.me/api/portraits/women/4.jpg',
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: 'Chris Brown',
    designation: 'COO',
    company: 'DEF Corp',
    image: 'https://randomuser.me/api/portraits/men/5.jpg',
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: 'Lisa Wang',
    designation: 'CTO',
    company: '456 Enterprises',
    image: 'https://randomuser.me/api/portraits/women/6.jpg',
  },
];

// const projects = [
//   {
//     name: 'Gaming League',
//     description:
//       'It is a ompetitive e-sports platform that connects tournament organizers, players, and spectators. Founded by a team of gamers who believe in providing Indian players with a stage to launch their gaming careers, IGL offers tournaments across various games and platforms.',
//     tags: [
//       {
//         name: 'React.js',
//         color: 'blue-text-gradient',
//       },
//       {
//         name: 'Typescript',
//         color: 'green-text-gradient',
//       },
//       {
//         name: 'TailwindCSS',
//         color: 'pink-text-gradient',
//       },
//     ],
//     image: project1,
//     view: '',
//   },

//   {
//     name: 'GameGods',
//     description:
//       'GameGods is a Web3-based social networking platform dedicated to gamers and the gaming community. Developed by Avalon Tech Inc., a U.S.-based tech startup, GameGods aims to create a global social network for gamers through its application and website. Game Gods is merely a gaming and technology platform, and you are solely and entirely responsible for the legal and tax compliance of all transactions.',
//     tags: [
//       {
//         name: 'React.js',
//         color: 'blue-text-gradient',
//       },
//       {
//         name: 'Typescript',
//         color: 'green-text-gradient',
//       },
//       {
//         name: 'TailwindCSS',
//         color: 'pink-text-gradient',
//       },
//     ],
//     image: project2,
//     view: '',
//   },
//   {
//     name: 'Amity University',
//     description:
//       "ISBM University's modern and vibrant campus is designed to facilitate an engaging learning environment. The institution also emphasizes global exposure through international partnerships, aiming to provide students with diverse perspectives and a broader educational experience. Our university offers a variety of courses to meet the needs of every student. From Business to Biology, and from Psychology to Politics.",
//     tags: [
//       {
//         name: 'React.js',
//         color: 'blue-text-gradient',
//       },
//       {
//         name: 'Typescript',
//         color: 'green-text-gradient',
//       },
//       {
//         name: 'TailwindCSS',
//         color: 'pink-text-gradient',
//       },
//     ],
//     image: project3,
//     view: '',
//   },

//   {
//     name: "B2B platform",
//     description:
//       "Platform is designed to reduce operational costs, enhance market reach, and provide real-time business analytics, empowering businesses to make informed decisions and foster growth within the ICT industry.",
//     tags: [
//       {
//         name: 'React.js',
//         color: 'blue-text-gradient',
//       },
//       {
//         name: 'Typescript',
//         color: 'green-text-gradient',
//       },
//       {
//         name: 'TailwindCSS',
//         color: 'pink-text-gradient',
//       },
//     ],
//     image: project4,
//     view: '',
//   },
//   {
//     name: 'Online Insurance Portal Dubai',
//     description:
//       'The website is an online insurance portal based in Dubai, offering a range of insurance services to its users. The platform provides various types of insurance, including motor and yacht insurance, allowing users to obtain coverage for their vehicles and vessels.',
//     tags: [
//       {
//         name: 'React.js',
//         color: 'blue-text-gradient',
//       },
//       {
//         name: 'Typescript',
//         color: 'green-text-gradient',
//       },
//       {
//         name: 'TailwindCSS',
//         color: 'pink-text-gradient',
//       },
//     ],
//     image: project5,
//     view: '',
//   },
//   {
//     name: 'E-Commerce',
//     description:
//       'It leverages modern web technologies Next.js and Tailwind CSS to deliver a seamless shopping experience. The site is optimized for speed, SEO, and dynamic content rendering, making it an excellent choice for online stores. It also supports integrations with various commerce providers, offering flexibility and scalability for businesses.',
//     tags: [
//       {
//         name: 'Next.js',
//         color: 'blue-text-gradient',
//       },
//       {
//         name: 'Stripe',
//         color: 'green-text-gradient',
//       },
//       {
//         name: 'TailwindCSS',
//         color: 'pink-text-gradient',
//       },
//     ],
//     image: project6,
//     view: '',
//   },
// ];


// const projects = [
//   {
//     name: 'CA Buddy – Smart Assistant for Chartered Accountants',
//     description:
//       'Developed an AI-powered assistant to automate daily tasks for Chartered Accountants. Integrated OCR-based invoice scanning, TDS bulk calculator, and compliance reminders to improve workflow efficiency and accuracy.',
//     tags: [
//       { name: 'Python', color: 'blue-text-gradient' },
//       { name: 'Django', color: 'green-text-gradient' },
//       { name: 'React', color: 'pink-text-gradient' },
//       { name: 'Tesseract OCR', color: 'orange-text-gradient' },
//       { name: 'Gemini API', color: 'purple-text-gradient' },
//       { name: 'FAISS', color: 'yellow-text-gradient' },
//     ],
//     image: project1,
//     view: '',
//   },

//   {
//     name: 'AI-NEWS – Personalized AI News Aggregator',
//     description:
//       'Built a system that fetches, ranks, and summarizes daily AI news from multiple sources. Used Gemini API to generate personalized summaries tailored to user preferences.',
//     tags: [
//       { name: 'Python', color: 'blue-text-gradient' },
//       { name: 'FastAPI', color: 'green-text-gradient' },
//       { name: 'React', color: 'pink-text-gradient' },
//       { name: 'TypeScript', color: 'orange-text-gradient' },
//       { name: 'Gemini API', color: 'purple-text-gradient' },
//       { name: 'Vercel', color: 'yellow-text-gradient' },
//     ],
//     image: project2,
//     view: '',
//   },

//   {
//     name: 'LearnAllAI – Personalized AI Learning Platform',
//     description:
//       'Created a platform that adapts learning content based on user knowledge level. Generates explanations, notes, and quizzes dynamically using AI to enhance personalized education.',
//     tags: [
//       { name: 'Python', color: 'blue-text-gradient' },
//       { name: 'Django', color: 'green-text-gradient' },
//       { name: 'JavaScript', color: 'pink-text-gradient' },
//       { name: 'Gemini API', color: 'purple-text-gradient' },
//       { name: 'HTML/CSS', color: 'orange-text-gradient' },
//     ],
//     image: project3,
//     view: '',
//   },

//   {
//     name: 'Multi-Scale Ensemble for Diabetic Retinopathy',
//     description:
//       'Proposed a multi-scale ensemble deep learning model integrating Test-Time Augmentation (TTA) and Global Weighted Average Pooling (GWAP), achieving ~20% improvement in precision, recall, and F1-score.',
//     tags: [
//       { name: 'PyTorch', color: 'blue-text-gradient' },
//       { name: 'Computer Vision', color: 'green-text-gradient' },
//       { name: 'Deep Learning', color: 'pink-text-gradient' },
//       { name: 'TTA', color: 'orange-text-gradient' },
//     ],
//     image: project4,
//     view: '',
//   },

//   {
//     name: 'Ensemble Image Inpainting Model',
//     description:
//       'Developed an ensemble and transfer learning-based image inpainting approach that outperformed state-of-the-art models by ~15% across evaluation metrics.',
//     tags: [
//       { name: 'PyTorch', color: 'blue-text-gradient' },
//       { name: 'Computer Vision', color: 'green-text-gradient' },
//       { name: 'Transfer Learning', color: 'pink-text-gradient' },
//       { name: 'Image Processing', color: 'orange-text-gradient' },
//     ],
//     image: project5,
//     view: '',
//   },

//   {
//     name: 'AI-Based IELTS Mock Interview System',
//     description:
//       'Built an AI system simulating IELTS interviews across all sections with automated scoring. Achieved 90% accuracy in score prediction and enhanced evaluation using consistency checks.',
//     tags: [
//       { name: 'Python', color: 'blue-text-gradient' },
//       { name: 'NLP', color: 'green-text-gradient' },
//       { name: 'Machine Learning', color: 'pink-text-gradient' },
//       { name: 'AI Systems', color: 'orange-text-gradient' },
//     ],
//     image: project6,
//     view: '',
//   },
// ];

const projects = [

  {
    name: 'CA Buddy – AI Assistant for Chartered Accountants',
    description:
      'Developed an AI assistant to automate CA workflows with OCR-based invoice scanning, TDS bulk calculator, and compliance reminders, improving efficiency and accuracy.',
    tags: [
      { name: 'Django', color: 'blue-text-gradient' },
      { name: 'React', color: 'green-text-gradient' },
      { name: 'Tesseract OCR', color: 'pink-text-gradient' },
      { name: 'Gemini API', color: 'orange-text-gradient' },
    ],
    image: project4,
    view: '',
  },

  {
    name: 'AI-NEWS – AI News Aggregator',
    description:
      'Built a system to fetch, rank, and summarize AI news from multiple sources using Gemini API, delivering personalized content to users.',
    tags: [
      { name: 'FastAPI', color: 'blue-text-gradient' },
      { name: 'React', color: 'green-text-gradient' },
      { name: 'TypeScript', color: 'pink-text-gradient' },
      { name: 'Gemini API', color: 'orange-text-gradient' },
    ],
    image: project5,
    view: '',
  },
  {
    name: 'LearnAllAI – Customized AI Learning Platform',
    description:
      'Built an AI-powered learning platform that provides personalized explanations, learning roadmaps, and quizzes based on user knowledge level. Designed to help students understand concepts and notes adaptively using AI.',
    tags: [
      { name: 'Python', color: 'blue-text-gradient' },
      { name: 'Django', color: 'green-text-gradient' },
      { name: 'Gemini API', color: 'pink-text-gradient' },
      { name: 'AI', color: 'orange-text-gradient' },
      { name: 'Render', color: 'purple-text-gradient' },
    ],
    image: project1,
    view: '',
  },

  {
    name: 'InstaRide – Travel Planning App',
    description:
      'Developed a full-stack travel web application with a React frontend and FastAPI backend. Features include trip planning, destination browsing, user authentication, and API-driven architecture for seamless user experience.',
    tags: [
      { name: 'React', color: 'blue-text-gradient' },
      { name: 'FastAPI', color: 'green-text-gradient' },
      { name: 'PostgreSQL', color: 'pink-text-gradient' },
      { name: 'JWT Auth', color: 'orange-text-gradient' },
      { name: 'Vercel', color: 'purple-text-gradient' },
    ],
    image: project6,
    view: 'https://ride-with-insta-nav.vercel.app/',
  },

  {
    name: 'PyTorch Utils – Loss Functions & Optimizers',
    description:
      'Created a lightweight PyTorch utility library with advanced loss functions and optimizers like Focal Loss, RAdam, and Lookahead. Designed for easy integration, improved training stability, and handling imbalanced datasets.',
    tags: [
      { name: 'PyTorch', color: 'blue-text-gradient' },
      { name: 'Deep Learning', color: 'green-text-gradient' },
      { name: 'Optimization', color: 'pink-text-gradient' },
      { name: 'Python', color: 'orange-text-gradient' },
    ],
    image: project3,
    view: '',
  },

];

const research = [
  {
    title: 'Multi-Scale Ensemble Model for Diabetic Retinopathy Detection',
    publication: 'IICTDS 2025',
    role: 'First Author',
    points: [
      'Improved precision, recall, and F1-score by ~20% using Test-Time Augmentation (TTA).',
      'Designed a multi-scale ensemble architecture integrating TTA and Global Weighted Average Pooling (GWAP).',
    ],
  },
  {
    title: 'Ensemble and Transfer Learning Based Image Inpainting',
    publication: 'Applied Intelligence',
    role: 'Second Author',
    points: [
      'Outperformed state-of-the-art image inpainting models by ~15% across evaluation metrics.',
      'Proposed an ensemble-based approach combined with transfer learning to reduce training time and improve performance.',
    ],
  },
  {
    title: 'Hybrid Step-Based Framework for Diabetic Retinopathy Detection',
    publication: 'Under Review',
    role: 'Second Author',
    points: [
      'Achieved 10% increase in accuracy and 50% improvement in F1-score.',
      'Developed a step-based detection pipeline with advanced pooling and ensemble learning techniques.',
    ],
  },
  {
    title: 'Attention & GWAP-Based Multi-Resolution Ensemble for Early Alzheimer’s Detection',
    publication: 'Under Review',
    role: 'First Author',
    points: [
      'Achieved 97.1% accuracy on the OASIS Alzheimer’s MRI dataset.',
      'Proposed a multi-resolution ensemble model integrating attention mechanisms and GWAP.',
    ],
  },
];


export { services, technologies, experiences, testimonials, projects , research};
