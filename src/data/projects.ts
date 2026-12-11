export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  problem: string;
  engineering: string;
  limitation?: string;
  techStack: string[];
  highlight: string;
  highlightType: 'Reported metric' | 'Implemented capability';
  images: string[];
  links: {
    github?: string;
    demo?: string;
  };
}

import mara1 from '../assets/projects/mara-1.webp';
import mara2 from '../assets/projects/mara-2.webp';
import mara3 from '../assets/projects/mara-3.webp';
import ragLaw1 from '../assets/projects/rag-law-1.webp';
import ragLaw2 from '../assets/projects/rag-law-2.webp';
import ragLaw3 from '../assets/projects/rag-law-3.webp';
import infraMon1 from '../assets/projects/infra-mon-1.webp';
import infraMon2 from '../assets/projects/infra-mon-2.webp';
import infraMon3 from '../assets/projects/infra-mon-3.webp';
import shish1 from '../assets/projects/shish-1.webp';
import shish2 from '../assets/projects/shish-2.webp';
import shish3 from '../assets/projects/shish-3.webp';
import raga1 from '../assets/projects/raga-1.webp';
import raga2 from '../assets/projects/raga-2.webp';
import raga3 from '../assets/projects/raga-3.webp';
import flood1 from '../assets/projects/flood-1.webp';
import flood2 from '../assets/projects/flood-2.webp';
import nobi1 from '../assets/projects/nobi-1.webp';
import nobi2 from '../assets/projects/nobi-2.webp';
import nobi3 from '../assets/projects/nobi-3.webp';
import middy1 from '../assets/projects/middy-1.webp';
import middy2 from '../assets/projects/middy-2.webp';
import middy3 from '../assets/projects/middy-3.webp';
import dottie1 from '../assets/projects/dottie-1.webp';
import dottie2 from '../assets/projects/dottie-2.webp';
import dottie3 from '../assets/projects/dottie-3.webp';

export const projects: Project[] = [
  {
    id: 'agentic-ai-voice-helpline',
    name: 'Agentic AI Voice Helpline',
    category: 'Voice AI / Agentic Systems',
    description:
      'An Indonesian-language voice support platform combining real-time AI conversations, optional SIP calling, and source-verified knowledge retrieval, with an admin dashboard for managing its knowledge base.',
    problem: 'Explore voice-first access to Indonesian emotional-support information, with responses grounded in reviewed sources and clear limits around AI assistance.',
    engineering: 'The platform supports real-time Indonesian voice conversations through a browser interface and optional SIP calling. A Pipecat pipeline connects speech recognition, conversational AI, and speech synthesis. Jev routes conversations based on intent, while independent phrase-based safety checks guide how sensitive situations are handled. Responses draw on a source-verified knowledge base using hybrid search and reranking. An authenticated dashboard manages document uploads, OCR, source validation, and indexing.',
    limitation: 'Not a substitute for professional mental health care or an emergency response service.',
    techStack: ['React', 'TypeScript', 'FastAPI', 'Pipecat', 'Asterisk / SIP', 'PostgreSQL', 'Qdrant', 'Docker Compose'],
    highlight: 'Real-Time Voice • Hybrid RAG • Independent Safety Controls',
    highlightType: 'Implemented capability',
    images: [mara1, mara2, mara3],
    links: {
      github: 'https://github.com/fadawkas/agentic-ai-helpline',
    },
  },
  {
    id: 'rag-criminal-law',
    name: 'RAG-Based Criminal Law Consultation',
    category: 'AI / RAG',
    description:
      'A legal research assistant that uses retrieved Indonesian criminal-law documents to answer questions, with consultation history and RAG evaluation.',
    problem: 'Help users find relevant Indonesian criminal-law documents without needing to know which one to search first.',
    engineering: 'The application combines a React and TypeScript interface, FastAPI backend, FAISS vector index, and PostgreSQL for user accounts and consultation history. Retrieved legal passages are supplied as language-model context; RAGAS evaluation and model-comparison experiments are included.',
    techStack: ['FastAPI', 'React', 'TypeScript', 'FAISS', 'PostgreSQL', 'Docker'],
    highlight: 'Answer Relevancy: 0.801 • Context Precision: 1.00',
    highlightType: 'Reported metric',
    images: [ragLaw1, ragLaw2, ragLaw3],
    links: {
      github: 'https://github.com/fadawkas/themisai',
    },
  },
  {
    id: 'nobi-interview-training',
    name: 'AI Interview Training Platform',
    category: 'AI / Full-Stack',
    description:
      'An interview practice platform with contextual questions, recorded-answer transcription, facial-expression analysis, and background feedback processing.',
    problem: 'Help users practice interview answers and review feedback after a session.',
    engineering: 'The React and TypeScript frontend connects to an Express API and a separate FastAPI analysis service. A background service transcribes recorded answers with Whisper, analyzes facial expressions in the video, and returns the results alongside structured feedback.',
    techStack: ['React', 'TypeScript', 'Express.js', 'FastAPI', 'MongoDB', 'OpenAI Whisper', 'Docker'],
    highlight: 'Recorded-Answer Transcription • Background Analysis',
    highlightType: 'Implemented capability',
    images: [nobi2, nobi1, nobi3],
    links: {
      github: 'https://github.com/fadawkas/nobi-interview-training',
    },
  },
  {
    id: 'real-time-monitoring',
    name: 'Real-Time Infrastructure Monitoring',
    category: 'Monitoring / DevOps',
    description:
      'An infrastructure monitoring console with telemetry collection, configurable alert rules, live dashboard updates, and incident lifecycle management.',
    problem: 'Bring infrastructure telemetry, alert evaluation, and incident management into one application.',
    engineering: 'A containerized Go agent sends telemetry to a Go backend. The backend stores data in PostgreSQL and evaluates configurable thresholds, time windows, minimum sample counts, and cooldowns. Server-Sent Events update the React dashboard; incidents move through open, acknowledged, and resolved states.',
    techStack: ['Go', 'React', 'PostgreSQL', 'SSE', 'Docker Compose'],
    highlight: 'Real-Time Monitoring • Alert Engine',
    highlightType: 'Implemented capability',
    images: [infraMon1, infraMon2, infraMon3],
    links: {
      github: 'https://github.com/fadawkas/heimops',
    },
  },
  {
    id: 'middy',
    name: 'Meeting Point Algorithm Website',
    category: 'Geospatial / Route Optimization',
    description:
      'A meetup planner for Jabodetabek that suggests where to meet based on how far each person would travel by car or motorcycle.',
    problem: 'A midpoint on the map can still leave someone with a much longer trip by road.',
    engineering: 'A SvelteKit app uses Leaflet for the interactive map and Photon for address search. The server samples candidate meeting points, snaps them to roads, and uses Valhalla distance matrices to shortlist them. It verifies the leading candidates with actual routes and ranks them by either minimizing the farthest person’s trip or narrowing the gap between the shortest and longest trips.',
    limitation: 'Middy recommends the best spot among the candidates it checks. It compares road distance, not travel time, traffic, or toll costs.',
    techStack: ['SvelteKit', 'TypeScript', 'Leaflet', 'Valhalla', 'OpenStreetMap', 'Photon'],
    highlight: 'Minimize the Longest Trip • Balance Travel Distances',
    highlightType: 'Implemented capability',
    images: [middy1, middy2, middy3],
    links: {
      github: 'https://github.com/fadawkas/middy-meeting-algorithm',
    },
  },
  {
    id: 'phishing-detection',
    name: 'ML-Based Phishing Detection',
    category: 'Security / Machine Learning',
    description:
      'A Chrome extension that analyzes URL features with a machine-learning classifier and displays phishing predictions through a Flask-backed browser interface.',
    problem: 'Explore machine-learning classification as a way to identify potentially suspicious website URLs.',
    engineering: 'URL feature extraction and an XGBoost classifier connect to a Flask inference API and React-based Chrome extension. The repository includes datasets and notebooks for feature extraction and model development.',
    techStack: ['Flask', 'React', 'XGBoost', 'Chrome Extension'],
    highlight: '85% Detection Accuracy',
    highlightType: 'Reported metric',
    images: [shish1, shish2, shish3],
    links: {
      github: 'https://github.com/fadawkas/ShiShi_Project',
    },
  },
  {
    id: 'fitness-nlp',
    name: 'NLP Fitness Recommendation System',
    category: 'AI Chatbot',
    description:
      'A fitness chatbot that uses NLP and a neural-network intent classifier to provide predefined workout recommendations and motivational responses.',
    problem: 'Make fitness information and workout recommendations accessible through a conversational interface.',
    engineering: 'A neural-network intent classifier maps user messages to predefined responses. The application combines a React interface, Flask backend, and MySQL for application data.',
    techStack: ['React', 'Flask', 'MySQL', 'NLP', 'Neural Network'],
    highlight: '100% Intent Recognition Accuracy',
    highlightType: 'Reported metric',
    images: [raga1, raga2, raga3],
    links: {
      github: 'https://github.com/fadawkas/Raga-Chatbot',
    },
  },
  {
    id: 'flood-prediction',
    name: 'ML-Based Flood Prediction',
    category: 'Research / Machine Learning',
    description:
      'A research project comparing SVM and KNN for rainfall classification and flood-risk assessment in Jakarta, evaluated using stratified cross-validation.',
    problem: 'Compare SVM and KNN for rainfall classification and flood-risk assessment in Jakarta.',
    engineering: 'The research workflow covers data preparation, model training, parameter experiments, and evaluation using stratified k-fold cross-validation. The dataset and experiment notebooks are included in the repository.',
    techStack: ['Python', 'Scikit-learn', 'SVM', 'KNN', 'Machine Learning'],
    highlight: 'SVM 90.19% • KNN 88.32% Accuracy',
    highlightType: 'Reported metric',
    images: [flood1, flood2],
    links: {
      github: 'https://github.com/fadawkas/Senamika_DataScience',
    },
  },
  {
    id: 'dottie-cycle-tracker',
    name: 'Cycle Tracker Website',
    category: 'Health & Wellness / Full-Stack',
    description: 'A private, mobile-first menstrual cycle journal for logging periods and daily symptoms, reviewing patterns, and seeing an estimated date range for the next period.',
    problem: 'Make daily tracking quick while keeping a clear distinction between what someone logged and what the app estimates.',
    engineering: 'The React interface brings together Today, Calendar, Insights, and Settings. A Fastify API uses Better Auth sessions to scope PostgreSQL records to the signed-in account. Period dates are stored separately from daily check-ins, so symptom and mood entries do not feed into the next-period estimate.',
    limitation: 'Forecasts are estimates, not confirmation of ovulation or guidance for contraception. Variable or incomplete history can suppress an estimate.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Fastify', 'Better Auth', 'PostgreSQL', 'Docker Compose'],
    highlight: 'The calendar separates recorded periods from estimated cycle windows. Users can export or delete their tracking data.',
    highlightType: 'Implemented capability',
    images: [dottie1, dottie2, dottie3],
    links: {
      github: 'https://github.com/fadawkas/dottie-cycle-tracker',
    },
  },
];
