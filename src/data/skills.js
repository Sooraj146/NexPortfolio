import {
  SiReact, SiHtml5, SiTailwindcss, SiJavascript,
  SiNodedotjs, SiPython, SiC,
  SiAndroid, SiPhp, SiMysql, SiPostgresql,
  SiMongodb, SiGit, SiPostman, SiDocker, SiGnubash,
  SiThreedotjs, SiExpress, SiRender, SiFramer
} from 'react-icons/si';
import { FaBook, FaJava } from 'react-icons/fa';
import { TbBrandVscode, TbApi } from 'react-icons/tb';

export const skillCategories = [
  {
    title: 'Frontend & UI',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Framer Motion', icon: SiFramer, color: '#0055FF' },
      { name: 'Three.js', icon: SiThreedotjs, color: '#FFFFFF' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    ],
  },
  {
    title: 'Backend & Databases',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#FFFFFF' },
      { name: 'REST API', icon: TbApi, color: '#4285F4' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
  },
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Java', icon: FaJava, color: '#ED8B00' }, 
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
      { name: 'Bash', icon: SiGnubash, color: '#4EAA25' },
      { name: 'C', icon: SiC, color: '#A8B9CC' },
      { name: 'Android', icon: SiAndroid, color: '#3DDC84' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Render', icon: SiRender, color: '#FFFFFF' },
      { name: 'VS Code', icon: TbBrandVscode, color: '#007ACC' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'NotebookLM', icon: FaBook, color: '#4285F4' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
    ],
  },
];

