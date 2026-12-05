/**
 * Backend-Ready Database Schema Blueprint for EDUPATH AI
 *
 * Prepared for future API + PostgreSQL/Firestore integration.
 * No live database connection is active in the current frontend demonstration build.
 */

export interface DbUserRecord {
  id: string;
  email: string;
  password_hash: string; // Stored strictly server-side using scrypt/argon2id
  created_at: string;
  updated_at: string;
}

export interface DbStudentProfileRecord {
  user_id: string;
  full_name: string;
  education_level: string;
  institution_name: string;
  department: string;
  current_year: string;
  preferred_language: string;
  career_interest_id: string;
  onboarding_completed: boolean;
}

export interface DbOnboardingRecord {
  user_id: string;
  subjects_to_learn: string[];
  knowledge_level: 'Beginner' | 'Intermediate' | 'Advanced';
  known_programming_languages: string[];
  skills_to_develop: string[];
  dream_career_id: string;
  daily_study_minutes: number;
  preferred_language: string;
  updated_at: string;
}

export interface DbCourseEnrollmentRecord {
  id: string;
  user_id: string;
  course_id: string;
  progress_percent: number;
  lessons_completed: number;
  last_completed_level: number;
  enrolled_at: string;
  last_accessed_at: string;
}

export interface DbStudyTaskRecord {
  id: string;
  user_id: string;
  title: string;
  category: string;
  scheduled_day: string;
  time_slot: string;
  duration_minutes: number;
  is_completed: boolean;
  created_at: string;
}

export interface DbQuizAttemptRecord {
  id: string;
  user_id: string;
  quiz_id: string;
  subject: string;
  correct_count: number;
  total_questions: number;
  accuracy_percent: number;
  submitted_at: string;
}
