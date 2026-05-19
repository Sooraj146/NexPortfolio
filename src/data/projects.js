import codeclashImg from '../assets/projects/codeclash.png';
import mcatestImg from '../assets/projects/mcatest.png';
import fraudlensImg from '../assets/projects/fraudlens.png';
import nexportfolioImg from '../assets/projects/nexportfolio.png';
import phishalertImg from '../assets/projects/phishalert.png';
import milmahelperImg from '../assets/projects/milmahelper.png';
import codesageImg from '../assets/projects/codesage.png';

export const projects = [
  {
    id: 1,
    title: 'CodeClash',
    subtitle: 'Real-Time Multiplayer Platform',
    description: 'A competitive coding platform where players race to solve algorithmic challenges in real-time. Features live code execution, leaderboards, and room-based matchmaking.',
    image: codeclashImg,
    tech: ['React','Tailwind CSS', 'Socket.io', 'Node.js','Express.js','MongoDB'],
    githubUrl: 'https://github.com/Sooraj146/CodeClash',
    liveUrl: '#',
    screenshots: [
      '/screenshots/p1-1.png',
      '/screenshots/p1-2.png',
      '/screenshots/p1-3.png',
      '/screenshots/p1-4.png'
    ]
  },
  {
    id: 2,
    title: 'MCATest',
    subtitle: 'Aptitude Assessment Platform',
    description: 'A production-grade MCA examination system with deterministic seeded shuffling, real-time proctoring flags, dynamic PDF generation, and admin analytics dashboard.',
    image: mcatestImg,
    tech: ['Node.js', 'Tailwind CSS', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/Sooraj146/MCATest',
    liveUrl: '#',
    screenshots: [
      '/screenshots/p2-1.png',
      '/screenshots/p2-2.png',
      '/screenshots/p2-3.png',
      '/screenshots/p2-4.png'
    ]
  },
  {
    id: 3,
    title: 'FraudLens',
    subtitle: 'Explainable AI Fraud Detection',
    description: 'An explainable GNN-based fraud detection that uses GNNExplainer for interpretable model output with a FastAPI + Streamlit interface.',
    image: fraudlensImg,
    tech: ['Python', 'PyTorch', 'FastAPI', 'Streamlit'],
    githubUrl: 'https://github.com/Sooraj146/FraudLens',
    liveUrl: '#',
    screenshots: [
      '/screenshots/p3-1.png',
      '/screenshots/p3-2.png',
      '/screenshots/p3-3.png',
      '/screenshots/p3-4.png'
    ]
  },
  {
    id: 4,
    title: 'NexPortfolio',
    subtitle: 'Interactive Developer Portfolio',
    description: 'This very portfolio — a HUD-themed, physics-driven developer showcase with 3D morphing shapes, interactive blueprint overlays, and scroll-synced animations built in React + Three.js.',
    image: nexportfolioImg,
    tech: ['React', 'Three.js', 'Framer Motion', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Sooraj146/NexPortfolio',
    liveUrl: '#',
    screenshots: [
      '/screenshots/p4-1.png',
      '/screenshots/p4-2.png',
      '/screenshots/p4-3.png',
      '/screenshots/p4-4.png'
    ]
  },
  {
    id: 5,
    title: 'PhishAlert',
    subtitle: 'Real-Time Phishing Detection',
    description: 'A real-time phishing detection chrome extension utilises URL features and machine learning for classification, with instant user alerts and redirection to prevent data theft.',
    image: phishalertImg,
    tech: ['Flask', 'Streamlit', 'Javascript','Numpy'],
    githubUrl: 'https://github.com/Sooraj146/PhishAlert',
    liveUrl: '#',
    screenshots: [
      '/screenshots/p5-1.png',
      '/screenshots/p5-2.png',
      '/screenshots/p5-3.png',
      '/screenshots/p5-4.png'
    ]
  },
  {
    id: 6,
    title: 'MilmaSocietyHelper',
    subtitle: 'Web Application for Milk Collection Center',
    description: 'A web-based application designed to streamline the operations of a milk collection center. It automates farmer registration, daily milk intake recording, quality-based pricing, and financial reporting.',
    image: milmahelperImg,
    tech: ['Flask', 'Tailwind CSS', 'MongoDB'],
    githubUrl: 'https://github.com/Sooraj146/MilmaSociety',
    liveUrl: '#',
    screenshots: [
      '/screenshots/p6-1.png',
      '/screenshots/p6-2.png',
      '/screenshots/p6-3.png',
      '/screenshots/p6-4.png'
    ]
  },
  {
    id: 7,
    title: 'CodeSage AI',
    subtitle: 'AI-Powered Coding Interview Platform',
    description: 'A platform that allows developers to practice coding problems, run their code against test cases in a secure environment, and receive detailed feedback and scoring from an AI engine.',
    image: codesageImg,
    tech: ['React', 'Express.js', 'Node.js', 'FastAPI', 'MongoDB', 'Docker'],
    githubUrl: 'https://github.com/Sooraj146/CodeSage-AI',
    liveUrl: '#',
    screenshots: [
      '/screenshots/p7-1.png',
      '/screenshots/p7-2.png',
      '/screenshots/p7-3.png',
      '/screenshots/p7-4.png'
    ]
  }
];
