export type AppRoute =
  | '/'
  | '/login'
  | '/register'
  | '/onboarding'
  | '/dashboard'
  | '/dashboard/courses'
  | '/dashboard/roadmap'
  | '/dashboard/planner'
  | '/dashboard/recommendations'
  | '/dashboard/quizzes'
  | '/dashboard/career'
  | '/dashboard/lesson'
  | '/dashboard/library'
  | '/dashboard/communication'
  | '/dashboard/profile';

export type LearningLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CareerGoalId =
  | 'ai-ml-engineer'
  | 'software-developer'
  | 'data-analyst'
  | 'web-developer'
  | 'cybersecurity-professional'
  | 'cloud-engineer';

export type CourseCategory =
  | 'PROGRAMMING'
  | 'ARTIFICIAL INTELLIGENCE'
  | 'ACADEMIC SUBJECTS'
  | 'PROFESSIONAL SKILLS';

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  educationLevel: string;
  institution: string;
  department: string;
  yearOfStudy: string;
  preferredLanguage: string;
  careerInterest: CareerGoalId;
  isDemoUser: boolean;
  onboardingCompleted: boolean;
}

export interface OnboardingAnswers {
  subjectsToLearn: string[];
  knowledgeLevel: LearningLevel;
  knownLanguages: string[];
  skillsToDevelop: string[];
  dreamCareer: CareerGoalId;
  dailyStudyTime: string;
  preferredLanguage: string;
}

export interface CourseItem {
  id: string;
  flag?: string;
  title: string;
  category: CourseCategory;
  description: string;
  difficulty: LearningLevel;
  estimatedDuration: string;
  topics: string[];
  defaultProgress: number;
  totalLessons: number;
  careerTags: CareerGoalId[];
  relatedSubjectKey: string;
}

export type RoadmapStepStatus = 'completed' | 'current' | 'upcoming';

export interface RoadmapLevel {
  level: number;
  title: string;
  summary: string;
  estimatedMinutes: number;
  topics: string[];
  sampleLessonNote: string;
}

export interface LearningRoadmap {
  id: string;
  courseId: string;
  title: string;
  levelLabel: LearningLevel;
  description: string;
  levels: RoadmapLevel[];
}

export interface StudyTask {
  id: string;
  title: string;
  category: string;
  scheduledDay: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  timeSlot: string;
  durationMinutes: number;
  completed: boolean;
}

export interface SubjectPerformance {
  subject: string;
  assessmentsCompleted: number;
  accuracyPercent: number;
  status: 'Strong' | 'Steady' | 'Needs Review';
  revisionTopic: string;
  recommendedCourseId: string;
}

export interface QuizQuestionItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InteractiveQuiz {
  id: string;
  title: string;
  subject: string;
  difficulty: LearningLevel;
  durationMinutes: number;
  questions: QuizQuestionItem[];
}

export interface QuizAttemptRecord {
  id: string;
  quizId: string;
  quizTitle: string;
  subject: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  completedAtLabel: string;
}

export interface CareerBlueprint {
  id: CareerGoalId;
  title: string;
  summary: string;
  coreSkills: string[];
  recommendedCourseIds: string[];
  readinessMilestones: string[];
}

export interface CourseRecommendation {
  course: CourseItem;
  matchScore: number;
  reasons: string[];
}

export type TutorLanguage = 'English' | 'Tamil' | 'Tanglish' | 'Bilingual';

export interface YouTubeVideoResource {
  videoId: string;
  title: string;
  channelName: string;
  duration: string;
  thumbnailUrl: string;
  level?: LearningLevel;
  topicTag?: string;
  isCustom?: boolean;
  verifiedTranscript?: string;
}

export interface LessonModule {
  id: string;
  courseId: string;
  subject: string;
  title: string;
  level: LearningLevel;
  summary: string;
  videos: YouTubeVideoResource[];
}

export interface NoteSection {
  heading: string;
  explanation: string;
  keyPoints: string[];
  examples: string[];
}

export interface NoteDefinition {
  term: string;
  meaning: string;
}

export interface NoteFormula {
  formula: string;
  explanation: string;
  variables: string;
}

export interface NoteQA {
  question: string;
  answer: string;
}

export interface GeneratedStudyNotes {
  title: string;
  overview: string;
  sections: NoteSection[];
  definitions: NoteDefinition[];
  formulas: NoteFormula[];
  importantQA: NoteQA[];
  revisionSummary: string[];
}

export interface SavedStudyNote {
  id: string;
  studentId: string;
  lessonId: string;
  subject: string;
  lessonTitle: string;
  videoId: string;
  videoTitle: string;
  channelName: string;
  savedAtLabel: string;
  notes: GeneratedStudyNotes;
}

export interface TutorChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  followUpQuestions?: string[];
  isTeachMode?: boolean;
  timestampLabel: string;
}

export interface CommunicationLevelPlan {
  objective: string;
  keyRules: string[];
  examples: {
    label: string;
    sample: string;
    note: string;
  }[];
  listenPhrase: string;
  exercisePrompt: string;
  quickCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface CommunicationTopicModule {
  id: string;
  title: string;
  category:
    | 'Speaking & Fluency'
    | 'Career & Public Speaking'
    | 'Language Foundations'
    | 'Writing & Clarity';
  summary: string;
  levels: Record<LearningLevel, CommunicationLevelPlan>;
}

export interface CommunicationEvaluationResult {
  scoreLabel: string;
  strengths: string[];
  improvements: string[];
  polishedExample: string;
  pronunciationOrToneTip: string;
  followUpChallenge: string;
}

export interface AiQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  subtopic?: string;
}

