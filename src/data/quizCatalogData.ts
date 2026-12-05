export interface QuizSubjectConfig {
  subject: string;
  relatedCourseId: string;
  topics: string[];
}

export const AI_QUIZ_SUBJECTS: QuizSubjectConfig[] = [
  {
    subject: 'English',
    relatedCourseId: 'english-speaking',
    topics: [
      'Grammar & Tenses',
      'Vocabulary & Collocations',
      'Sentence Correction & Clarity',
      'Idioms & Phrasal Verbs',
      'Reading Comprehension',
    ],
  },
  {
    subject: 'Communication Skills',
    relatedCourseId: 'communication-skills',
    topics: [
      'Interview Preparation (STAR)',
      'Email & Professional Writing',
      'Group Discussion & Debate',
      'Public Speaking & Presentation',
      'Active Listening & Workplace Clarity',
    ],
  },
  {
    subject: 'Python',
    relatedCourseId: 'python',
    topics: [
      'Variables, Types & Operators',
      'Conditionals & Loops',
      'Functions & Scope',
      'Lists, Tuples & Dictionaries',
      'Object-Oriented Programming',
    ],
  },
  {
    subject: 'C',
    relatedCourseId: 'c-programming',
    topics: [
      'Variables, Data Types & I/O',
      'Pointers & Memory Addresses',
      'Arrays & Strings',
      'Functions & Recursion',
      'Structs & File Handling',
    ],
  },
  {
    subject: 'Java',
    relatedCourseId: 'java',
    topics: [
      'OOP, Classes & Inheritance',
      'Interfaces & Polymorphism',
      'Collections Framework',
      'Exception Handling',
      'JVM & Core Syntax',
    ],
  },
  {
    subject: 'Programming',
    relatedCourseId: 'computer-science',
    topics: [
      'Data Structures & Complexity',
      'Sorting & Searching Algorithms',
      'Problem Decomposition & Debugging',
      'Databases & SQL Logic',
      'Web & API Fundamentals',
    ],
  },
  {
    subject: 'Artificial Intelligence',
    relatedCourseId: 'ai-basics',
    topics: [
      'Intelligent Agents & Search',
      'Neural Networks & Deep Learning',
      'Generative AI & Transformers',
      'Embeddings & RAG',
      'AI Ethics & Safety',
    ],
  },
  {
    subject: 'Machine Learning',
    relatedCourseId: 'machine-learning',
    topics: [
      'Supervised vs Unsupervised Learning',
      'Linear & Logistic Regression',
      'Decision Trees & Ensembles',
      'Model Evaluation & Metrics',
      'Overfitting & Bias-Variance Tradeoff',
    ],
  },
  {
    subject: 'Mathematics',
    relatedCourseId: 'mathematics',
    topics: [
      'Algebra & Functions',
      'Differential Calculus',
      'Integral Calculus',
      'Linear Algebra & Matrices',
      'Probability & Statistics',
    ],
  },
  {
    subject: 'Science',
    relatedCourseId: 'physics',
    topics: [
      'Physics: Kinematics & Newton’s Laws',
      'Physics: Work, Energy & Electromagnetism',
      'Chemistry: Atomic Structure & Bonding',
      'Chemistry: Equilibrium & Reactions',
      'Scientific Method & Measurement',
    ],
  },
  {
    subject: '🇯🇵 Japanese Language',
    relatedCourseId: 'japanese-language',
    topics: [
      'Hiragana & Katakana',
      'Kanji & Radicals',
      'Japanese Grammar & Particles',
      'Vocabulary & Daily Conversations',
      'JLPT N5–N1 Preparation',
    ],
  },
  {
    subject: '🇩🇪 German Language',
    relatedCourseId: 'german-language',
    topics: [
      'German Alphabet & Pronunciation',
      'Articles (der, die, das)',
      'Grammar & Cases',
      'Sentence Formation (V2 & Nebensatz)',
      'CEFR A1–C2 Preparation',
    ],
  },
];
