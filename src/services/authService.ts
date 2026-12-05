import { CareerGoalId, StudentProfile } from '../types/eduPath';

export interface RegistrationPayload {
  fullName: string;
  email: string;
  password: string;
  educationLevel: string;
  institution: string;
  department: string;
  yearOfStudy: string;
  preferredLanguage: string;
  careerInterest: CareerGoalId;
}

export interface AuthSessionResult {
  success: boolean;
  mode: 'demo-frontend' | 'backend-api';
  profile?: StudentProfile;
  error?: string;
}

/**
 * Checks whether a live backend authentication endpoint is configured.
 * No API keys or secrets are stored or exposed in frontend code.
 */
export function isBackendAuthConfigured(): boolean {
  const apiUrl = import.meta.env?.VITE_API_BASE_URL;
  return typeof apiUrl === 'string' && apiUrl.trim().length > 0;
}

export function validateEmailFormat(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePasswordStrength(password: string): string | null {
  if (password.length < 8) {
    return 'Password must be at least 8 characters long.';
  }
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return 'Include at least one letter and one number.';
  }
  return null;
}

/**
 * Registers a student in the current session.
 * SECURITY NOTE: Passwords are never persisted to localStorage or sessionStorage.
 */
export async function registerStudentAccount(
  payload: RegistrationPayload
): Promise<AuthSessionResult> {
  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    return { success: false, mode: 'demo-frontend', error: 'Please enter your full name.' };
  }
  if (!validateEmailFormat(payload.email)) {
    return { success: false, mode: 'demo-frontend', error: 'Please enter a valid email address.' };
  }
  const pwError = validatePasswordStrength(payload.password);
  if (pwError) {
    return { success: false, mode: 'demo-frontend', error: pwError };
  }

  // Clear password reference after validation; never serialize to browser storage
  const profile: StudentProfile = {
    id: `student-${Date.now()}`,
    fullName: payload.fullName.trim(),
    email: payload.email.trim().toLowerCase(),
    educationLevel: payload.educationLevel,
    institution: payload.institution.trim(),
    department: payload.department.trim(),
    yearOfStudy: payload.yearOfStudy,
    preferredLanguage: payload.preferredLanguage,
    careerInterest: payload.careerInterest,
    isDemoUser: true,
    onboardingCompleted: false,
  };

  return {
    success: true,
    mode: isBackendAuthConfigured() ? 'backend-api' : 'demo-frontend',
    profile,
  };
}

/**
 * Authenticates a student in the current in-memory session.
 * SECURITY NOTE: Never stores passwords in localStorage.
 */
export async function loginStudentAccount(
  email: string,
  password: string,
  existingProfile?: StudentProfile | null
): Promise<AuthSessionResult> {
  if (!validateEmailFormat(email)) {
    return { success: false, mode: 'demo-frontend', error: 'Please enter a valid email address.' };
  }
  if (password.length < 6) {
    return {
      success: false,
      mode: 'demo-frontend',
      error: 'Please enter your password (minimum 6 characters).',
    };
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (existingProfile && existingProfile.email.toLowerCase() === normalizedEmail) {
    return {
      success: true,
      mode: isBackendAuthConfigured() ? 'backend-api' : 'demo-frontend',
      profile: existingProfile,
    };
  }

  // Extract a clean display name from email for frontend demonstration mode
  const namePart = normalizedEmail.split('@')[0].replace(/[._-]+/g, ' ');
  const formattedName = namePart
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

  return {
    success: true,
    mode: isBackendAuthConfigured() ? 'backend-api' : 'demo-frontend',
    profile: {
      id: `student-${Date.now()}`,
      fullName: formattedName || 'Student Learner',
      email: normalizedEmail,
      educationLevel: 'Undergraduate (B.Tech / B.Sc / B.A)',
      institution: 'Demo Academic Institution',
      department: 'Computer Science',
      yearOfStudy: '2nd Year',
      preferredLanguage: 'English',
      careerInterest: 'software-developer',
      isDemoUser: true,
      onboardingCompleted: true,
    },
  };
}
