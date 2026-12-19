import type { SkillGroup } from '../types/portfolio';

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    skills: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Kotlin', 'Solidity'],
  },
  {
    id: 'ai-ml',
    label: 'AI / ML & Data',
    skills: [
      'Machine Learning',
      'LSTM',
      'YOLOv8',
      'Computer Vision',
      'RAG',
      'LangGraph',
      'LLM Integration',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'Data Analytics',
    ],
  },
  {
    id: 'web-backend',
    label: 'Web, Backend & Mobile',
    skills: [
      'HTML',
      'CSS',
      'React',
      'Tailwind CSS',
      'Vite',
      'FastAPI',
      'Flask',
      'Express',
      'REST APIs',
      'Android WebView',
    ],
  },
  {
    id: 'tools-platforms',
    label: 'Tools & Platforms',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Vercel',
      'Supabase',
      'PostgreSQL',
      'pgvector',
      'Prisma',
      'Hardhat',
      'Docker',
    ],
  },
];
