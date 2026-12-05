export interface NavItem {
  id: string;
  label: string;
  href: string;
  featureId?: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  category: string;
  iconName: 'brain' | 'mic' | 'code' | 'compass' | 'checkSquare' | 'trendingUp';
  highlights: string[];
  samplePrompt: string;
  sampleOutput: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  detail: string;
  outcome: string;
}

export interface CourseProgress {
  id: string;
  title: string;
  track: string;
  progress: number;
  lessonsCompleted: number;
  totalLessons: number;
  nextLesson: string;
}

export interface DailyGoal {
  id: string;
  label: string;
  target: string;
  completed: boolean;
}

export interface UpcomingQuiz {
  id: string;
  title: string;
  subject: string;
  dueLabel: string;
  questionCount: number;
  durationMinutes: number;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  metricContext: string;
}

export type InfoModalTopic = 'about' | 'contact' | 'privacy' | 'terms';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'ai-study-tutor', label: 'AI Study Tutor', href: '#features', featureId: 'ai-study-tutor' },
  { id: 'skill-development', label: 'Skill Development', href: '#features', featureId: 'skill-development' },
  { id: 'career-roadmap', label: 'Career Roadmap', href: '#how-it-works', featureId: 'career-roadmap' },
  { id: 'resources', label: 'Resources', href: '#dashboard-preview' },
];

export const HERO_COVERAGE = [
  { label: 'Core Academic Subjects', value: 'Physics · Chemistry · Math · CS' },
  { label: 'Learning Modes', value: 'Text · Voice · Multilingual' },
  { label: 'Technical Tracks', value: 'Python · Java · C · Web · AI/ML' },
  { label: 'Guided Progression', value: 'Assessment · Practice · Roadmaps' },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'ai-study-tutor',
    title: 'AI Study Tutor',
    description:
      'Learn Physics, Chemistry, Mathematics and Programming with personalized AI explanations.',
    category: 'Academic Foundations',
    iconName: 'brain',
    highlights: [
      'Step-by-step derivations tailored to your current understanding',
      'Visual concept breakdowns for equations, circuits, and algorithms',
      'Adaptive follow-up questions to verify comprehension before moving on',
    ],
    samplePrompt: 'Explain why electromagnetic induction depends on the rate of change of magnetic flux.',
    sampleOutput:
      'Faraday’s law states that induced voltage equals the negative rate of change of magnetic flux (E = -dΦ/dt). Moving a magnet faster changes the field lines passing through the coil in less time, creating a stronger electric potential.',
  },
  {
    id: 'voice-learning',
    title: 'Voice Learning & Translation',
    description:
      'Listen to explanations, ask questions using voice and learn in your preferred language.',
    category: 'Multilingual Access',
    iconName: 'mic',
    highlights: [
      'Natural spoken explanations for auditory review on desktop or mobile',
      'Ask conceptual doubts aloud without typing complex formulas',
      'Switch explanations seamlessly across regional and global languages',
    ],
    samplePrompt: 'Voice query (Hindi / English): "Explain recursion with a simple everyday example."',
    sampleOutput:
      'Audio transcript ready · Concept: A function calling a smaller version of itself until it reaches a clear stopping rule, like opening nested folders until you find the target file.',
  },
  {
    id: 'skill-development',
    title: 'Skill Development',
    description:
      'Learn Python, Java, C, Web Development, AI/ML and communication skills.',
    category: 'Practical Mastery',
    iconName: 'code',
    highlights: [
      'Structured programming tracks from syntax basics to project architecture',
      'Balanced technical depth alongside clear written and verbal communication',
      'Hands-on exercises that bridge classroom theory and real engineering workflows',
    ],
    samplePrompt: 'Current module: Python Functions & Clean API Thinking',
    sampleOutput:
      'Track milestone: Build a modular data parser with type hints, unit checks, and concise documentation before advancing to Web APIs.',
  },
  {
    id: 'career-roadmap',
    title: 'Career Roadmap',
    description:
      'Discover career paths, build skills and prepare for internships and jobs.',
    category: 'Structured Direction',
    iconName: 'compass',
    highlights: [
      'Role-mapped skill trees for Software, Data, Cloud, and Product roles',
      'Clear milestone checklists showing what to learn next and why',
      'Portfolio project prompts and structured interview readiness practice',
    ],
    samplePrompt: 'Target path: Backend & AI Systems Intern Preparation',
    sampleOutput:
      'Stage 2 of 4: Strengthen SQL indexing, REST error handling, and core Python data structures before building your capstone service.',
  },
  {
    id: 'practice-assessment',
    title: 'Practice & Assessment',
    description:
      'Take quizzes, solve coding challenges and track your progress.',
    category: 'Skill Verification',
    iconName: 'checkSquare',
    highlights: [
      'Topic-focused conceptual quizzes with clear explanations for every answer',
      'Interactive coding drills that test edge cases and algorithmic clarity',
      'Longitudinal mastery logs highlighting strengths and weak spots',
    ],
    samplePrompt: 'Checkpoint: Calculus Derivatives & Time Complexity Drill',
    sampleOutput:
      'Recent benchmark: 88% accuracy across 16 problems · Recommended review: Chain rule with trigonometric compositions.',
  },
  {
    id: 'industry-updates',
    title: 'Industry Skill Updates',
    description:
      'Discover trending technologies, emerging skills and current industry requirements.',
    category: 'Market Awareness',
    iconName: 'trendingUp',
    highlights: [
      'Curated briefings on evolving frameworks, AI tooling, and engineering standards',
      'Clear distinction between lasting fundamentals and short-term hype',
      'Skill gap insights aligned with current internship and entry-level expectations',
    ],
    samplePrompt: 'Monthly Brief: Modern Web & Applied AI Engineering Skills',
    sampleOutput:
      'Rising focus areas: TypeScript strictness, structured LLM tool-calling patterns, SQL query profiling, and automated testing habits.',
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Create Your Profile',
    description:
      'Set your academic background, preferred learning language, and target subjects or technical goals in under two minutes.',
    detail:
      'Whether you are starting high-school science, entering university computer science, or transitioning into software development, your profile establishes a clean baseline.',
    outcome: 'Personalized language, pace, and focus preferences saved',
  },
  {
    number: '02',
    title: 'Discover Your Learning Level',
    description:
      'Complete a brief, low-stress diagnostic across core concepts so EDUPATH AI knows what you already grasp and where to start.',
    detail:
      'Skip repetitive material you have already mastered and reinforce foundational gaps before tackling advanced modules.',
    outcome: 'Clear mastery map across subjects and practical skills',
  },
  {
    number: '03',
    title: 'Follow Your Personalized Roadmap',
    description:
      'Study daily with adaptive AI tutoring, voice-enabled multilingual lessons, coding exercises, and targeted checkpoints.',
    detail:
      'Your roadmap adjusts dynamically based on quiz performance, time available each day, and evolving skill interests.',
    outcome: 'Structured weekly milestones with measurable progress',
  },
  {
    number: '04',
    title: 'Become Career Ready',
    description:
      'Combine solid domain fundamentals, real-world technical projects, and communication practice to approach internships and roles with confidence.',
    detail:
      'Build demonstrable skills and portfolio artifacts supported by continuous practice and up-to-date industry context.',
    outcome: 'Verified skill portfolio and structured interview readiness',
  },
];

export const SAMPLE_COURSES: CourseProgress[] = [
  {
    id: 'physics-em',
    title: 'Physics: Waves & Electromagnetism',
    track: 'Core Science',
    progress: 78,
    lessonsCompleted: 14,
    totalLessons: 18,
    nextLesson: 'Faraday’s Law & Induced Current',
  },
  {
    id: 'python-ds',
    title: 'Python & Data Structures',
    track: 'Skill Development',
    progress: 65,
    lessonsCompleted: 13,
    totalLessons: 20,
    nextLesson: 'Hash Maps & Time Complexity',
  },
  {
    id: 'web-ts',
    title: 'Modern Web Development Foundations',
    track: 'Skill Development',
    progress: 52,
    lessonsCompleted: 11,
    totalLessons: 21,
    nextLesson: 'Responsive Grid & State Architecture',
  },
  {
    id: 'tech-comm',
    title: 'Technical Communication & Clarity',
    track: 'Career Readiness',
    progress: 85,
    lessonsCompleted: 6,
    totalLessons: 7,
    nextLesson: 'Structuring Project Walkthroughs',
  },
];

export const INITIAL_DAILY_GOALS: DailyGoal[] = [
  {
    id: 'goal-1',
    label: 'Complete 1 AI Tutor concept review (Electromagnetism)',
    target: '20 min',
    completed: true,
  },
  {
    id: 'goal-2',
    label: 'Solve 2 Python recursion & list challenges',
    target: '25 min',
    completed: true,
  },
  {
    id: 'goal-3',
    label: 'Listen to Bilingual Summary in preferred language',
    target: '10 min',
    completed: false,
  },
  {
    id: 'goal-4',
    label: 'Review Industry Brief: SQL & API Fundamentals',
    target: '10 min',
    completed: false,
  },
];

export const RECOMMENDED_SKILLS = [
  { name: 'SQL Query Optimization', level: 'Intermediate', reason: 'Pairs with your Python track' },
  { name: 'Git & Collaborative Workflows', level: 'Essential', reason: 'Required for team internships' },
  { name: 'Linear Algebra for ML', level: 'Foundational', reason: 'Supports AI/ML readiness' },
  { name: 'Structured Problem Explanation', level: 'Communication', reason: 'Strengthens technical interviews' },
];

export const UPCOMING_QUIZZES: UpcomingQuiz[] = [
  {
    id: 'quiz-1',
    title: 'Kinematics & Conservation Checkpoint',
    subject: 'Physics',
    dueLabel: 'Tomorrow · 10:00 AM',
    questionCount: 12,
    durationMinutes: 15,
  },
  {
    id: 'quiz-2',
    title: 'Python Dictionaries & Complexity Drill',
    subject: 'Programming',
    dueLabel: 'Thu · Flexible Window',
    questionCount: 10,
    durationMinutes: 20,
  },
  {
    id: 'quiz-3',
    title: 'Semantic HTML & CSS Layout Review',
    subject: 'Web Dev',
    dueLabel: 'Sat · Weekly Review',
    questionCount: 15,
    durationMinutes: 18,
  },
];

export const SAMPLE_QUIZ_QUESTION = {
  prompt: 'Which data structure provides O(1) average-case time complexity for key-based lookups in Python?',
  options: [
    'Singly Linked List',
    'Dictionary (Hash Table)',
    'Sorted Array via Linear Scan',
    'Binary Search Tree (Unbalanced)',
  ],
  correctIndex: 1,
  explanation:
    'Python dictionaries use hash tables under the hood, mapping keys directly to memory slots for O(1) average lookup time.',
};

export const WHY_CHOOSE_BENEFITS: BenefitItem[] = [
  {
    id: 'beginner-friendly',
    title: 'Beginner-friendly learning',
    description:
      'Every topic starts from clear intuition and everyday examples before introducing formal notation or complex syntax.',
    metricContext: 'Zero prior coding or advanced math assumed',
  },
  {
    id: 'personalized-tutor',
    title: 'Personalized AI tutor',
    description:
      'Explanations adapt to your pace, highlight the exact step you found confusing, and let you ask follow-up questions freely.',
    metricContext: 'Tailored explanations across subjects',
  },
  {
    id: 'multilingual',
    title: 'Multilingual explanations',
    description:
      'Understand technical concepts in the language you think in best, with voice playback for effortless listening and revision.',
    metricContext: 'Voice and text translation built in',
  },
  {
    id: 'practical-skills',
    title: 'Practical skill development',
    description:
      'Move beyond passive videos with structured coding exercises in Python, Java, C, Web Development, and AI/ML foundations.',
    metricContext: 'Hands-on exercises and communication practice',
  },
  {
    id: 'career-oriented',
    title: 'Career-oriented learning',
    description:
      'Connect everyday classroom study directly to structured career roadmaps, project habits, and internship preparation.',
    metricContext: 'Aligned with real industry skill expectations',
  },
  {
    id: 'progress-tracking',
    title: 'Continuous progress tracking',
    description:
      'Monitor completed lessons, daily study goals, quiz accuracy, and emerging skill readiness from one unified workspace.',
    metricContext: 'Clear milestones without guesswork',
  },
];

export const INFO_MODAL_CONTENT: Record<
  Exclude<InfoModalTopic, 'contact'>,
  { title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  about: {
    title: 'About EDUPATH AI',
    subtitle: 'Building structured, accessible education from foundational subjects to career readiness.',
    sections: [
      {
        heading: 'Our Mission',
        body: 'EDUPATH AI is designed to bridge the gap between classroom fundamentals and modern technical careers. We believe learners deserve patient, personalized explanations in their preferred language alongside clear roadmaps for real-world skills.',
      },
      {
        heading: 'Honest Guidance, Real Effort',
        body: 'Great outcomes come from consistent daily practice, strong conceptual clarity, and practical project building. EDUPATH AI focuses on giving every student structured tools to build genuine capability—without inflated promises.',
      },
      {
        heading: 'Platform Roadmap',
        body: 'We are rolling out the complete EDUPATH AI ecosystem in stages—starting with this unified home experience, followed by our six core interactive modules: AI Study Tutor, Voice Learning & Translation, Skill Development, Career Roadmap, Practice & Assessment, and Industry Skill Updates.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Effective Date: November 2026 · Built with learner data respect from day one.',
    sections: [
      {
        heading: 'Data We Collect',
        body: 'When you join our early-access preview or create a learner profile, we collect only the name, email address, and learning preferences you explicitly provide.',
      },
      {
        heading: 'How Information Is Used',
        body: 'Your preferences are used solely to tailor learning paths, language settings, and progress tracking. We never sell student learning data to third-party advertisers.',
      },
      {
        heading: 'Security & Control',
        body: 'All API credentials and AI orchestration remain strictly server-side in production deployments. Learners can request profile export or deletion at any time.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    subtitle: 'Clear guidelines for using the EDUPATH AI learning platform.',
    sections: [
      {
        heading: 'Educational Purpose',
        body: 'EDUPATH AI provides personalized study guidance, coding practice, and career planning tools. While we align roadmaps with current industry skill requirements, learning outcomes depend on individual dedication and practice.',
      },
      {
        heading: 'Acceptable Use',
        body: 'Learners agree to use AI tutoring and assessment tools to build genuine understanding and uphold academic integrity in institutional coursework.',
      },
      {
        heading: 'Preview Disclaimer',
        body: 'Dashboard metrics, course progress, and quiz schedules shown on this landing page represent sample demonstration data illustrating the upcoming student workspace.',
      },
    ],
  },
};
