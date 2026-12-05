export type EducationLevel =
  | 'High School'
  | 'Undergraduate'
  | 'Postgraduate'
  | 'Diploma / Technical'
  | 'Self-Directed Learner';

export type KnowledgeLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CareerGoalId =
  | 'ai-ml-engineer'
  | 'software-developer'
  | 'data-analyst'
  | 'web-developer'
  | 'cybersecurity-professional'
  | 'cloud-engineer';

export type CourseCategory =
  | 'Programming'
  | 'Artificial Intelligence'
  | 'Academic Subjects'
  | 'Professional Skills';

export interface StudentProfileRecord {
  id: string;
  fullName: string;
  email: string;
  educationLevel: EducationLevel;
  institution: string;
  department: string;
  yearOfStudy: string;
  preferredLanguage: string;
  careerInterest: CareerGoalId;
  onboardingCompleted: boolean;
  createdAt: string;
  isDemoAccount?: boolean;
}

export interface OnboardingPreferencesRecord {
  studentId: string;
  subjectsToLearn: string[];
  knowledgeLevel: KnowledgeLevel;
  knownLanguages: string[];
  skillsToDevelop: string[];
  dreamCareer: CareerGoalId;
  dailyStudyMinutes: number;
  preferredLanguage: string;
  updatedAt: string;
}

export interface CourseRecord {
  id: string;
  title: string;
  category: CourseCategory;
  description: string;
  difficulty: KnowledgeLevel;
  estimatedHours: number;
  topics: string[];
  careerAlignment: CareerGoalId[];
  relatedSubjects: string[];
}

export interface CourseEnrollmentRecord {
  courseId: string;
  progressPercent: number;
  completedTopicIndices: number[];
  startedAt: string;
  lastAccessedAt: string;
}

export interface RoadmapLevel {
  level: number;
  title: string;
  summary: string;
  estimatedMinutes: number;
  keyConcepts: string[];
}

export interface LearningRoadmap {
  id: string;
  courseId: string;
  title: string;
  difficulty: KnowledgeLevel;
  levels: RoadmapLevel[];
}

export interface StudyTaskRecord {
  id: string;
  title: string;
  category: CourseCategory | 'Revision';
  scheduledBlock: 'Morning' | 'Afternoon' | 'Evening';
  scheduledTime: string;
  durationMinutes: number;
  completed: boolean;
  dateLabel: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export interface QuizModule {
  id: string;
  title: string;
  subject: string;
  difficulty: KnowledgeLevel;
  estimatedMinutes: number;
  questions: QuizQuestion[];
}

export interface QuizAttemptRecord {
  id: string;
  quizId: string;
  title: string;
  subject: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  completedAt: string;
  weakTopics: string[];
}

export interface CareerGoalDefinition {
  id: CareerGoalId;
  title: string;
  overview: string;
  coreSkills: string[];
  recommendedCourseIds: string[];
  preparationMilestones: string[];
}

export interface CourseRecommendation {
  course: CourseRecord;
  matchScore: number;
  reasons: string[];
}
