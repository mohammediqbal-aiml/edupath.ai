import {
  CareerGoalDefinition,
  CourseEnrollmentRecord,
  CourseRecord,
  LearningRoadmap,
  QuizAttemptRecord,
  QuizModule,
  StudyTaskRecord,
} from '../types/database';

export const EDUCATION_LEVELS = [
  'High School',
  'Undergraduate',
  'Postgraduate',
  'Diploma / Technical',
  'Self-Directed Learner',
] as const;

export const YEAR_OF_STUDY_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Final Year / Graduate',
  'Pre-University / High School',
];

export const LANGUAGE_OPTIONS = [
  'English',
  'Hindi',
  'Tamil',
  'Telugu',
  'Kannada',
  'Bengali',
  'Spanish',
  'French',
  'German',
];

export const ONBOARDING_SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Computer Science',
  'Programming',
  'Artificial Intelligence',
  'Communication & English',
];

export const KNOWN_PROGRAMMING_OPTIONS = [
  'None yet (Complete Beginner)',
  'C',
  'Python',
  'Java',
  'JavaScript',
  'HTML/CSS',
  'SQL',
];

export const SKILLS_TO_DEVELOP_OPTIONS = [
  'Problem Solving',
  'Web Development',
  'Machine Learning',
  'Data Science',
  'Communication Skills',
  'English Speaking',
  'Logical Reasoning',
  'Presentation Skills',
];

export const DAILY_TIME_OPTIONS = [
  { label: '30 minutes / day', minutes: 30 },
  { label: '1 hour / day', minutes: 60 },
  { label: '2 hours / day', minutes: 120 },
  { label: '3+ hours / day', minutes: 180 },
];

export const COURSE_CATALOG: CourseRecord[] = [
  // PROGRAMMING
  {
    id: 'c-programming',
    title: 'C Programming',
    category: 'Programming',
    description:
      'Build rock-solid memory and procedural logic foundations with pointers, arrays, structs, and file handling.',
    difficulty: 'Beginner',
    estimatedHours: 24,
    topics: ['Variables & Memory', 'Control Flow', 'Functions & Recursion', 'Pointers & Arrays', 'Structures & File I/O'],
    careerAlignment: ['software-developer', 'cybersecurity-professional'],
    relatedSubjects: ['Computer Science', 'Programming'],
  },
  {
    id: 'python',
    title: 'Python',
    category: 'Programming',
    description:
      'Start from zero and master Python syntax, data structures, object-oriented design, and practical scripting.',
    difficulty: 'Beginner',
    estimatedHours: 28,
    topics: ['Syntax & Data Types', 'Conditionals & Loops', 'Functions & Modules', 'Lists & Dictionaries', 'OOP & Mini Projects'],
    careerAlignment: ['ai-ml-engineer', 'data-analyst', 'software-developer', 'cybersecurity-professional', 'cloud-engineer'],
    relatedSubjects: ['Programming', 'Artificial Intelligence', 'Computer Science'],
  },
  {
    id: 'java',
    title: 'Java',
    category: 'Programming',
    description:
      'Learn strongly-typed object-oriented programming, collections, exception handling, and backend fundamentals.',
    difficulty: 'Intermediate',
    estimatedHours: 34,
    topics: ['JVM & Core Syntax', 'Classes & Inheritance', 'Interfaces & Generics', 'Collections Framework', 'Concurrency Basics'],
    careerAlignment: ['software-developer', 'cloud-engineer'],
    relatedSubjects: ['Programming', 'Computer Science'],
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    category: 'Programming',
    description:
      'Master modern ES6+ JavaScript, asynchronous programming, DOM interaction, and modular frontend logic.',
    difficulty: 'Beginner',
    estimatedHours: 26,
    topics: ['Functions & Scope', 'Arrays & Objects', 'DOM Events', 'Promises & Async/Await', 'Fetch API & Modules'],
    careerAlignment: ['web-developer', 'software-developer'],
    relatedSubjects: ['Programming', 'Computer Science'],
  },
  {
    id: 'html-css',
    title: 'HTML and CSS',
    category: 'Programming',
    description:
      'Craft semantic, accessible, responsive web layouts using modern Flexbox, CSS Grid, and clean typography.',
    difficulty: 'Beginner',
    estimatedHours: 16,
    topics: ['Semantic HTML5', 'Box Model & Typography', 'Flexbox Layouts', 'CSS Grid Systems', 'Responsive Design'],
    careerAlignment: ['web-developer'],
    relatedSubjects: ['Programming'],
  },

  // ARTIFICIAL INTELLIGENCE
  {
    id: 'ai-basics',
    title: 'Artificial Intelligence Basics',
    category: 'Artificial Intelligence',
    description:
      'Understand how intelligent systems reason, search, classify, and make predictions across real-world domains.',
    difficulty: 'Beginner',
    estimatedHours: 18,
    topics: ['History & Scope of AI', 'Search & Heuristics', 'Knowledge Representation', 'Intro to ML vs Rules', 'Responsible AI'],
    careerAlignment: ['ai-ml-engineer', 'data-analyst', 'software-developer'],
    relatedSubjects: ['Artificial Intelligence', 'Computer Science'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    category: 'Artificial Intelligence',
    description:
      'Train, evaluate, and interpret supervised and unsupervised models using clean mathematical intuition.',
    difficulty: 'Intermediate',
    estimatedHours: 36,
    topics: ['Linear & Logistic Regression', 'Decision Trees & Ensembles', 'Model Evaluation & Bias', 'Clustering & PCA', 'Feature Engineering'],
    careerAlignment: ['ai-ml-engineer', 'data-analyst'],
    relatedSubjects: ['Artificial Intelligence', 'Mathematics'],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    category: 'Artificial Intelligence',
    description:
      'Explore neural networks, backpropagation, CNNs for vision, and sequence architectures for modern AI.',
    difficulty: 'Advanced',
    estimatedHours: 40,
    topics: ['Perceptrons & Backprop', 'Optimization & Regularization', 'Convolutional Networks', 'Sequence Models & Attention', 'Training Diagnostics'],
    careerAlignment: ['ai-ml-engineer'],
    relatedSubjects: ['Artificial Intelligence', 'Mathematics'],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    category: 'Artificial Intelligence',
    description:
      'Learn how large language models, embeddings, retrieval workflows, and structured prompting work in production.',
    difficulty: 'Intermediate',
    estimatedHours: 22,
    topics: ['Transformers Intuition', 'Prompt Structuring', 'Embeddings & Retrieval', 'Tool Calling Patterns', 'Evaluation & Safety'],
    careerAlignment: ['ai-ml-engineer', 'software-developer', 'web-developer'],
    relatedSubjects: ['Artificial Intelligence', 'Programming'],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    category: 'Artificial Intelligence',
    description:
      'Clean datasets, perform exploratory statistical analysis, and communicate insights with clear visualizations.',
    difficulty: 'Beginner',
    estimatedHours: 30,
    topics: ['Data Cleaning & Wrangling', 'Exploratory Analysis', 'Probability Distributions', 'Hypothesis Testing', 'Storytelling with Charts'],
    careerAlignment: ['data-analyst', 'ai-ml-engineer'],
    relatedSubjects: ['Mathematics', 'Artificial Intelligence'],
  },

  // ACADEMIC SUBJECTS
  {
    id: 'mathematics',
    title: 'Mathematics',
    category: 'Academic Subjects',
    description:
      'Strengthen algebra, calculus, discrete math, and linear algebra for science, engineering, and AI readiness.',
    difficulty: 'Beginner',
    estimatedHours: 32,
    topics: ['Functions & Graphs', 'Differential Calculus', 'Matrices & Vectors', 'Probability & Combinatorics', 'Discrete Logic'],
    careerAlignment: ['ai-ml-engineer', 'data-analyst', 'cybersecurity-professional'],
    relatedSubjects: ['Mathematics', 'Physics', 'Computer Science'],
  },
  {
    id: 'physics',
    title: 'Physics',
    category: 'Academic Subjects',
    description:
      'Master mechanics, waves, electricity, magnetism, and optics through clear visual models and step-by-step derivations.',
    difficulty: 'Beginner',
    estimatedHours: 30,
    topics: ['Kinematics & Dynamics', 'Work, Energy & Momentum', 'Waves & Oscillations', 'Electrostatics & Circuits', 'Electromagnetic Induction'],
    careerAlignment: ['software-developer', 'cloud-engineer'],
    relatedSubjects: ['Physics', 'Mathematics'],
  },
  {
    id: 'chemistry',
    title: 'Chemistry',
    category: 'Academic Subjects',
    description:
      'Grasp atomic structure, chemical bonding, thermodynamics, and reaction kinetics without rote memorization.',
    difficulty: 'Beginner',
    estimatedHours: 26,
    topics: ['Atomic Structure & Periodicity', 'Chemical Bonding', 'Stoichiometry', 'Thermodynamics & Equilibrium', 'Organic Foundations'],
    careerAlignment: ['data-analyst'],
    relatedSubjects: ['Chemistry', 'Mathematics'],
  },
  {
    id: 'computer-science',
    title: 'Computer Science',
    category: 'Academic Subjects',
    description:
      'Understand algorithms, data structures, operating systems, computer networks, and database architecture.',
    difficulty: 'Intermediate',
    estimatedHours: 38,
    topics: ['Asymptotic Complexity', 'Trees & Graphs', 'Operating Systems', 'Computer Networks & HTTP', 'Relational Databases'],
    careerAlignment: ['software-developer', 'cybersecurity-professional', 'cloud-engineer', 'web-developer'],
    relatedSubjects: ['Computer Science', 'Programming', 'Mathematics'],
  },

  // PROFESSIONAL SKILLS
  {
    id: 'communication-skills',
    title: 'Communication Skills',
    category: 'Professional Skills',
    description:
      'Learn structured written and verbal communication for team collaboration, documentation, and technical interviews.',
    difficulty: 'Beginner',
    estimatedHours: 12,
    topics: ['Active Listening', 'Structured Writing', 'Explaining Technical Ideas', 'Team Feedback Habits', 'Interview Clarity'],
    careerAlignment: ['software-developer', 'ai-ml-engineer', 'data-analyst', 'web-developer', 'cybersecurity-professional', 'cloud-engineer'],
    relatedSubjects: ['Communication & English'],
  },
  {
    id: 'english-speaking',
    title: 'English Speaking',
    category: 'Professional Skills',
    description:
      'Build fluency, pronunciation clarity, and conversational confidence for academic and global workplace settings.',
    difficulty: 'Beginner',
    estimatedHours: 18,
    topics: ['Everyday Fluency', 'Pronunciation & Pacing', 'Academic Vocabulary', 'Group Discussion Practice', 'Q&A Confidence'],
    careerAlignment: ['software-developer', 'data-analyst', 'web-developer'],
    relatedSubjects: ['Communication & English'],
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    category: 'Professional Skills',
    description:
      'Break ambiguous problems into testable sub-steps using systematic frameworks and root-cause thinking.',
    difficulty: 'Beginner',
    estimatedHours: 14,
    topics: ['Problem Decomposition', 'Pattern Recognition', 'Edge Case Thinking', 'Debugging Methodologies', 'Trade-off Analysis'],
    careerAlignment: ['software-developer', 'ai-ml-engineer', 'cybersecurity-professional', 'cloud-engineer'],
    relatedSubjects: ['Computer Science', 'Mathematics', 'Programming'],
  },
  {
    id: 'logical-reasoning',
    title: 'Logical Reasoning',
    category: 'Professional Skills',
    description:
      'Sharpen deductive reasoning, quantitative puzzles, and analytical aptitude for technical assessments.',
    difficulty: 'Beginner',
    estimatedHours: 15,
    topics: ['Propositional Logic', 'Syllogisms & Sets', 'Sequence Patterns', 'Data Sufficiency', 'Analytical Puzzles'],
    careerAlignment: ['data-analyst', 'software-developer', 'cybersecurity-professional'],
    relatedSubjects: ['Mathematics', 'Computer Science'],
  },
  {
    id: 'presentation-skills',
    title: 'Presentation Skills',
    category: 'Professional Skills',
    description:
      'Design clear slide narratives, structure project demos, and present technical work persuasively.',
    difficulty: 'Intermediate',
    estimatedHours: 10,
    topics: ['Narrative Arcs', 'Visual Slide Clarity', 'Live Project Demos', 'Handling Questions', 'Executive Summaries'],
    careerAlignment: ['data-analyst', 'ai-ml-engineer', 'web-developer', 'cloud-engineer'],
    relatedSubjects: ['Communication & English'],
  },
];

export const LEARNING_ROADMAPS: LearningRoadmap[] = [
  {
    id: 'python-beginner',
    courseId: 'python',
    title: 'Python Beginner Roadmap',
    difficulty: 'Beginner',
    levels: [
      {
        level: 1,
        title: 'Introduction to Python',
        summary: 'Set up your coding environment, understand how Python executes code, and write your first interactive script.',
        estimatedMinutes: 35,
        keyConcepts: ['Interpreter vs Script', 'print() & input()', 'Code Comments'],
      },
      {
        level: 2,
        title: 'Variables and Data Types',
        summary: 'Store text, integers, decimals, and boolean truth values cleanly in memory.',
        estimatedMinutes: 40,
        keyConcepts: ['int, float, str, bool', 'Naming Rules', 'Type Conversion'],
      },
      {
        level: 3,
        title: 'Operators',
        summary: 'Perform arithmetic, comparisons, and logical checks to evaluate expressions accurately.',
        estimatedMinutes: 35,
        keyConcepts: ['Arithmetic Operators', 'Comparison Operators', 'and / or / not'],
      },
      {
        level: 4,
        title: 'Conditional Statements',
        summary: 'Make programs branch intelligently using if, elif, and else decision trees.',
        estimatedMinutes: 45,
        keyConcepts: ['if / elif / else', 'Indentation Rules', 'Nested Conditions'],
      },
      {
        level: 5,
        title: 'Loops',
        summary: 'Automate repetitive tasks with for loops, while loops, break, and continue.',
        estimatedMinutes: 50,
        keyConcepts: ['for & range()', 'while Loops', 'Loop Control'],
      },
      {
        level: 6,
        title: 'Functions',
        summary: 'Write reusable, modular blocks of code with parameters, return values, and clean scope.',
        estimatedMinutes: 55,
        keyConcepts: ['def & Parameters', 'return Statements', 'Local vs Global Scope'],
      },
      {
        level: 7,
        title: 'Lists and Dictionaries',
        summary: 'Organize collections of items and key-value records for real-world data handling.',
        estimatedMinutes: 60,
        keyConcepts: ['List Indexing & Slicing', 'Dict Keys & Values', 'Iteration Patterns'],
      },
      {
        level: 8,
        title: 'Object-Oriented Programming',
        summary: 'Model real-world entities using classes, objects, methods, and clean inheritance.',
        estimatedMinutes: 65,
        keyConcepts: ['Classes & __init__', 'Instance Methods', 'Inheritance Basics'],
      },
      {
        level: 9,
        title: 'Mini Projects',
        summary: 'Apply everything in two guided builds: a Student Grade Analyzer and a CLI Study Tracker.',
        estimatedMinutes: 90,
        keyConcepts: ['Modular Architecture', 'Input Validation', 'File Persistence'],
      },
      {
        level: 10,
        title: 'Final Assessment',
        summary: 'Complete a cumulative practical challenge and concept quiz to verify Python readiness.',
        estimatedMinutes: 45,
        keyConcepts: ['Code Tracing', 'Bug Fixing', 'Applied Problem Solving'],
      },
    ],
  },
  {
    id: 'web-dev-foundation',
    courseId: 'html-css',
    title: 'Web Development Foundation Roadmap',
    difficulty: 'Beginner',
    levels: [
      {
        level: 1,
        title: 'How the Web Works',
        summary: 'Understand browsers, HTTP requests, HTML documents, and URLs.',
        estimatedMinutes: 30,
        keyConcepts: ['Client-Server Model', 'HTTP Basics', 'DevTools'],
      },
      {
        level: 2,
        title: 'Semantic HTML Structure',
        summary: 'Structure pages accessibly using headings, landmarks, lists, and forms.',
        estimatedMinutes: 45,
        keyConcepts: ['Landmarks', 'Accessible Forms', 'Document Outline'],
      },
      {
        level: 3,
        title: 'CSS Selectors & Box Model',
        summary: 'Control spacing, borders, typography, and visual hierarchy cleanly.',
        estimatedMinutes: 50,
        keyConcepts: ['Margin vs Padding', 'Specificity', 'Color Contrast'],
      },
      {
        level: 4,
        title: 'Flexbox & CSS Grid',
        summary: 'Build responsive multi-column dashboards and navigation bars.',
        estimatedMinutes: 60,
        keyConcepts: ['Flex Alignment', 'Grid Tracks', 'Responsive Breakpoints'],
      },
      {
        level: 5,
        title: 'JavaScript DOM & Events',
        summary: 'Add real interactivity, form validation, and dynamic UI updates.',
        estimatedMinutes: 70,
        keyConcepts: ['querySelector', 'Event Listeners', 'State Updates'],
      },
      {
        level: 6,
        title: 'Capstone Portfolio Build',
        summary: 'Ship a responsive multi-section portfolio project with clean accessibility.',
        estimatedMinutes: 90,
        keyConcepts: ['Layout Polish', 'Keyboard Navigation', 'Deployment'],
      },
    ],
  },
  {
    id: 'ai-ml-starter',
    courseId: 'ai-basics',
    title: 'AI & Machine Learning Starter Roadmap',
    difficulty: 'Intermediate',
    levels: [
      {
        level: 1,
        title: 'Foundations of AI Systems',
        summary: 'Distinguish rule-based systems, machine learning, and deep learning.',
        estimatedMinutes: 40,
        keyConcepts: ['Search & Logic', 'Supervised vs Unsupervised', 'AI Ethics'],
      },
      {
        level: 2,
        title: 'Linear Algebra & Probability Refresh',
        summary: 'Build intuition for vectors, matrices, dot products, and distributions.',
        estimatedMinutes: 60,
        keyConcepts: ['Vectors & Matrices', 'Conditional Probability', 'Gradients'],
      },
      {
        level: 3,
        title: 'Data Preparation & Exploration',
        summary: 'Handle missing values, scaling, and train/validation splits properly.',
        estimatedMinutes: 55,
        keyConcepts: ['Data Leakage Prevention', 'Normalization', 'Feature Selection'],
      },
      {
        level: 4,
        title: 'Core Supervised Algorithms',
        summary: 'Implement regression, logistic classification, and decision trees.',
        estimatedMinutes: 75,
        keyConcepts: ['Loss Functions', 'Overfitting vs Underfitting', 'Cross-Validation'],
      },
      {
        level: 5,
        title: 'Neural Networks & Generative AI',
        summary: 'Explore multi-layer perceptrons, embeddings, and modern LLM prompting.',
        estimatedMinutes: 70,
        keyConcepts: ['Activation Functions', 'Backpropagation', 'Vector Embeddings'],
      },
    ],
  },
];

export const INITIAL_ENROLLMENTS: CourseEnrollmentRecord[] = [
  {
    courseId: 'python',
    progressPercent: 40,
    completedTopicIndices: [0, 1],
    startedAt: '2026-11-10T10:00:00.000Z',
    lastAccessedAt: '2026-11-27T18:30:00.000Z',
  },
  {
    courseId: 'mathematics',
    progressPercent: 60,
    completedTopicIndices: [0, 1, 2],
    startedAt: '2026-11-04T09:00:00.000Z',
    lastAccessedAt: '2026-11-26T16:15:00.000Z',
  },
  {
    courseId: 'ai-basics',
    progressPercent: 40,
    completedTopicIndices: [0, 1],
    startedAt: '2026-11-15T14:00:00.000Z',
    lastAccessedAt: '2026-11-27T11:20:00.000Z',
  },
  {
    courseId: 'communication-skills',
    progressPercent: 80,
    completedTopicIndices: [0, 1, 2, 3],
    startedAt: '2026-11-01T08:00:00.000Z',
    lastAccessedAt: '2026-11-25T17:45:00.000Z',
  },
];

export const INITIAL_ROADMAP_COMPLETED: Record<string, number[]> = {
  'python-beginner': [1, 2, 3], // Levels 1-3 completed, Level 4 (Conditional Statements) is current!
  'web-dev-foundation': [1, 2],
  'ai-ml-starter': [1],
};

export const INITIAL_STUDY_TASKS: StudyTaskRecord[] = [
  {
    id: 'task-1',
    title: 'Python Level 4: Conditional Statements practice',
    category: 'Programming',
    scheduledBlock: 'Morning',
    scheduledTime: '08:30 AM',
    durationMinutes: 35,
    completed: true,
    dateLabel: 'Today',
  },
  {
    id: 'task-2',
    title: 'Mathematics: Matrix multiplication problem set',
    category: 'Academic Subjects',
    scheduledBlock: 'Afternoon',
    scheduledTime: '02:00 PM',
    durationMinutes: 30,
    completed: false,
    dateLabel: 'Today',
  },
  {
    id: 'task-3',
    title: 'AI Basics: Review Search & Heuristics flashcards',
    category: 'Artificial Intelligence',
    scheduledBlock: 'Evening',
    scheduledTime: '06:30 PM',
    durationMinutes: 25,
    completed: false,
    dateLabel: 'Today',
  },
  {
    id: 'task-4',
    title: 'Communication: 10-minute project explanation outline',
    category: 'Professional Skills',
    scheduledBlock: 'Evening',
    scheduledTime: '08:00 PM',
    durationMinutes: 20,
    completed: false,
    dateLabel: 'Tomorrow',
  },
];

export const WEEKLY_STUDY_HOURS = [
  { day: 'Mon', hours: 1.5 },
  { day: 'Tue', hours: 2.0 },
  { day: 'Wed', hours: 1.2 },
  { day: 'Thu', hours: 2.4 },
  { day: 'Fri', hours: 1.8 },
  { day: 'Sat', hours: 2.6 },
  { day: 'Sun', hours: 1.4 },
];

export const SAMPLE_QUIZ_MODULES: QuizModule[] = [
  {
    id: 'quiz-python-basics',
    title: 'Python Fundamentals Checkpoint',
    subject: 'Python',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    questions: [
      {
        id: 'py-q1',
        prompt: 'What is the output type of the expression `5 / 2` in Python 3?',
        options: ['int (2)', 'float (2.5)', 'str ("2.5")', 'bool (True)'],
        correctIndex: 1,
        explanation: 'Single-slash division `/` always returns a floating-point number in Python 3, while `//` performs floor division.',
        topicTag: 'Operators',
      },
      {
        id: 'py-q2',
        prompt: 'Which keyword introduces a secondary condition after an `if` block?',
        options: ['elseif', 'else if', 'elif', 'when'],
        correctIndex: 2,
        explanation: 'Python uses `elif` (short for else-if) to chain mutually exclusive conditional branches.',
        topicTag: 'Conditional Statements',
      },
      {
        id: 'py-q3',
        prompt: 'Which built-in collection stores key-value pairs with fast O(1) average lookup?',
        options: ['Tuple', 'Set', 'Dictionary', 'Range'],
        correctIndex: 2,
        explanation: 'Dictionaries map unique hashable keys to values, enabling fast constant-time average lookups.',
        topicTag: 'Lists and Dictionaries',
      },
    ],
  },
  {
    id: 'quiz-math-foundations',
    title: 'Calculus & Linear Algebra Diagnostics',
    subject: 'Mathematics',
    difficulty: 'Beginner',
    estimatedMinutes: 6,
    questions: [
      {
        id: 'math-q1',
        prompt: 'What is the derivative of f(x) = 3x^2 + 4x with respect to x?',
        options: ['3x + 4', '6x + 4', '6x^2 + 4', 'x^3 + 2x^2'],
        correctIndex: 1,
        explanation: 'Applying the power rule gives d/dx(3x^2) = 6x and d/dx(4x) = 4.',
        topicTag: 'Differential Calculus',
      },
      {
        id: 'math-q2',
        prompt: 'What is the dot product of vectors [2, 3] and [4, -1]?',
        options: ['5', '11', '8', '-5'],
        correctIndex: 0,
        explanation: 'Dot product = (2 × 4) + (3 × -1) = 8 - 3 = 5.',
        topicTag: 'Matrices & Vectors',
      },
      {
        id: 'math-q3',
        prompt: 'If a fair six-sided die is rolled once, what is the probability of rolling an even number greater than 2?',
        options: ['1/6', '1/3', '1/2', '2/3'],
        correctIndex: 1,
        explanation: 'The favorable outcomes are {4, 6}, which is 2 out of 6 outcomes = 1/3.',
        topicTag: 'Probability & Combinatorics',
      },
    ],
  },
  {
    id: 'quiz-ai-basics',
    title: 'AI & Machine Learning Concepts',
    subject: 'Artificial Intelligence',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    questions: [
      {
        id: 'ai-q1',
        prompt: 'Why do we split a dataset into training and test sets before evaluating a model?',
        options: [
          'To increase training speed only',
          'To measure how well the model generalizes to unseen data',
          'To delete noisy columns automatically',
          'To convert text labels into integers',
        ],
        correctIndex: 1,
        explanation: 'Testing on unseen data ensures the model learned real patterns rather than memorizing training examples.',
        topicTag: 'Model Evaluation',
      },
      {
        id: 'ai-q2',
        prompt: 'Predicting house prices (a continuous dollar value) is an example of which task?',
        options: ['Clustering', 'Regression', 'Dimensionality Reduction', 'Tokenization'],
        correctIndex: 1,
        explanation: 'Supervised learning tasks with continuous numerical targets are regression problems.',
        topicTag: 'Supervised Learning',
      },
      {
        id: 'ai-q3',
        prompt: 'Which issue occurs when a model fits training noise too closely and performs poorly on new inputs?',
        options: ['Underfitting', 'Overfitting', 'Normalization', 'Convergence'],
        correctIndex: 1,
        explanation: 'Overfitting happens when model complexity captures random noise in the training set rather than generalizable structure.',
        topicTag: 'Bias & Variance',
      },
    ],
  },
];

export const INITIAL_QUIZ_ATTEMPTS: QuizAttemptRecord[] = [
  {
    id: 'attempt-1',
    quizId: 'quiz-python-basics',
    title: 'Python Variables & Operators Check',
    subject: 'Python',
    scorePercent: 86,
    correctCount: 6,
    totalQuestions: 7,
    completedAt: '2026-11-25',
    weakTopics: ['Operator Precedence'],
  },
  {
    id: 'attempt-2',
    quizId: 'quiz-math-foundations',
    title: 'Linear Algebra & Derivatives Check',
    subject: 'Mathematics',
    scorePercent: 68,
    correctCount: 7,
    totalQuestions: 10,
    completedAt: '2026-11-23',
    weakTopics: ['Chain Rule', 'Conditional Probability'],
  },
  {
    id: 'attempt-3',
    quizId: 'quiz-ai-basics',
    title: 'AI Search & Foundations Quiz',
    subject: 'Artificial Intelligence',
    scorePercent: 78,
    correctCount: 7,
    totalQuestions: 9,
    completedAt: '2026-11-20',
    weakTopics: ['Bias-Variance Tradeoff'],
  },
];

export const CAREER_GOALS: CareerGoalDefinition[] = [
  {
    id: 'ai-ml-engineer',
    title: 'AI/ML Engineer',
    overview:
      'Design, train, and evaluate machine learning and generative AI systems backed by solid mathematics and Python engineering.',
    coreSkills: [
      'Python & Clean Data Pipelines',
      'Linear Algebra, Calculus & Probability',
      'Supervised & Deep Learning Architectures',
      'Generative AI, Embeddings & Evaluation',
      'Technical Experiment Documentation',
    ],
    recommendedCourseIds: ['python', 'mathematics', 'ai-basics', 'machine-learning', 'deep-learning', 'generative-ai'],
    preparationMilestones: [
      'Complete Python fundamentals and build 2 clean data-processing mini projects',
      'Strengthen derivatives, vectors, and probability concepts through practice quizzes',
      'Train and evaluate baseline ML models before advancing to neural architectures',
    ],
  },
  {
    id: 'software-developer',
    title: 'Software Developer',
    overview:
      'Architect reliable applications, clean APIs, and maintainable algorithms using strong computer science fundamentals.',
    coreSkills: [
      'Python, Java, or C Programming Mastery',
      'Data Structures & Algorithmic Complexity',
      'Operating Systems & Networking Concepts',
      'Debugging & Automated Testing Habits',
      'Clear Code Reviews & Team Communication',
    ],
    recommendedCourseIds: ['c-programming', 'python', 'java', 'computer-science', 'problem-solving', 'communication-skills'],
    preparationMilestones: [
      'Master one primary language thoroughly and practice pointer/memory or OOP concepts',
      'Solve structured data structure and complexity drills weekly',
      'Document architecture decisions and practice explaining code clearly',
    ],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    overview:
      'Transform raw datasets into trustworthy metrics, statistical insights, and clear visual narratives for decision-making.',
    coreSkills: [
      'Python for Data Wrangling',
      'Exploratory Data Analysis & Statistics',
      'Logical & Quantitative Reasoning',
      'Hypothesis Testing & Metric Design',
      'Executive Presentation & Storytelling',
    ],
    recommendedCourseIds: ['data-science', 'python', 'mathematics', 'logical-reasoning', 'presentation-skills'],
    preparationMilestones: [
      'Practice cleaning messy tabular datasets and verifying summary statistics',
      'Build analytical case studies pairing charts with concise written takeaways',
      'Strengthen probability and logical reasoning accuracy via timed quizzes',
    ],
  },
  {
    id: 'web-developer',
    title: 'Web Developer',
    overview:
      'Create fast, accessible, responsive web applications with semantic markup, modern layouts, and clean JavaScript architecture.',
    coreSkills: [
      'Semantic HTML5 & Accessibility',
      'Responsive Flexbox & CSS Grid Systems',
      'Modern JavaScript & Async APIs',
      'Browser Networking & Performance Basics',
      'Clear UI Walkthroughs & Collaboration',
    ],
    recommendedCourseIds: ['html-css', 'javascript', 'computer-science', 'generative-ai', 'presentation-skills'],
    preparationMilestones: [
      'Build 3 responsive multi-section interfaces verified across mobile and desktop',
      'Master DOM events, async fetch patterns, and client-side form validation',
      'Learn HTTP fundamentals and structure a clean project portfolio',
    ],
  },
  {
    id: 'cybersecurity-professional',
    title: 'Cybersecurity Professional',
    overview:
      'Understand system internals, network protocols, and secure coding practices to identify and mitigate vulnerabilities.',
    coreSkills: [
      'C Programming & Memory Safety Concepts',
      'Computer Networks & Operating Systems',
      'Python Scripting for Automation',
      'Analytical & Threat-Model Reasoning',
      'Incident Reporting & Communication',
    ],
    recommendedCourseIds: ['computer-science', 'c-programming', 'python', 'problem-solving', 'logical-reasoning', 'communication-skills'],
    preparationMilestones: [
      'Understand how TCP/IP, DNS, HTTP, and OS permissions operate beneath the surface',
      'Study memory layout in C to understand common vulnerability classes',
      'Practice writing clear, factual technical summaries of system findings',
    ],
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    overview:
      'Build, automate, and monitor scalable infrastructure grounded in networking, Linux/OS concepts, and reliable scripting.',
    coreSkills: [
      'Operating Systems & Networking Foundations',
      'Python & Automation Scripting',
      'Java / Backend Service Fundamentals',
      'Systematic Root-Cause Debugging',
      'Cross-Team Infrastructure Documentation',
    ],
    recommendedCourseIds: ['computer-science', 'python', 'java', 'problem-solving', 'communication-skills'],
    preparationMilestones: [
      'Solidify networking, HTTP, and database fundamentals before cloud abstractions',
      'Automate repetitive system checks using clean Python scripts',
      'Practice structured troubleshooting and architecture presentation skills',
    ],
  },
];
