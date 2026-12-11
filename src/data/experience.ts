export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  companyDescription: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    id: 'neuram',
    company: 'Neuram',
    role: 'AI Engineer',
    period: 'Mar 2026 - Present',
    location: 'Jakarta, Indonesia · On-site',
    companyDescription:
      'Work across conversational AI, backend integrations, and the environments that support them.',
    achievements: [
      'Connect voice agents to backend APIs and third-party services so callers can trigger automated tasks during live conversations.',
      'Develop, integrate, and maintain real-time voice pipelines that bring speech recognition, conversation logic, and phone calls together.',
      'Configure and maintain staging and production environments so frontend, backend, AI, and third-party services can be tested together before release.',
    ],
  },
  {
    id: 'kuasar',
    company: 'Kuasar',
    role: 'Backend & AI Engineer Intern',
    period: 'May 2025 - Aug 2025',
    location: 'Jakarta, Indonesia · Remote',
    companyDescription:
      'Worked on the chatbot and backend components of an underwriting platform.',
    achievements: [
      'Implemented a LangGraph workflow that retrieves relevant material before the underwriting chatbot answers a question.',
      'Designed FastAPI endpoints and implemented PostgreSQL storage for underwriting workflows.',
      'Supported backend workflows across staging and production environments.',
    ],
  },
];
