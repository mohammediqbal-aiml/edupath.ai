import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  COURSE_LIBRARY,
  DEMO_ONBOARDING_ANSWERS,
  DEMO_STUDENT_PROFILE,
  INITIAL_PLANNER_TASKS,
  INITIAL_QUIZ_ATTEMPTS,
  LEARNING_ROADMAPS,
  SUBJECT_PERFORMANCE_DATA,
} from '../data/dashboardData';
import { COURSE_TO_LESSON_MAP, VIDEO_LESSONS } from '../data/videoLessonsData';
import { COMMUNICATION_MODULES } from '../data/communicationData';
import { AI_QUIZ_SUBJECTS } from '../data/quizCatalogData';
import {
  AppRoute,
  CareerGoalId,
  GeneratedStudyNotes,
  LearningLevel,
  OnboardingAnswers,
  QuizAttemptRecord,
  SavedStudyNote,
  StudentProfile,
  StudyTask,
  SubjectPerformance,
  TutorChatMessage,
} from '../types/eduPath';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/login',
  '/register',
  '/onboarding',
  '/dashboard',
  '/dashboard/courses',
  '/dashboard/roadmap',
  '/dashboard/planner',
  '/dashboard/recommendations',
  '/dashboard/quizzes',
  '/dashboard/career',
  '/dashboard/lesson',
  '/dashboard/library',
  '/dashboard/communication',
  '/dashboard/profile',
];

function normalizeRoute(pathname: string): AppRoute {
  if (VALID_ROUTES.includes(pathname as AppRoute)) {
    return pathname as AppRoute;
  }
  return '/';
}

interface EduPathContextValue {
  currentRoute: AppRoute;
  navigate: (route: AppRoute, options?: { hash?: string }) => void;
  student: StudentProfile | null;
  isDemoMode: boolean;
  onboarding: OnboardingAnswers;
  courseProgress: Record<string, number>;
  roadmapCompletedLevels: Record<string, number>;
  activeRoadmapId: string;
  plannerTasks: StudyTask[];
  dailyGoalMinutes: number;
  weeklyGoalHours: number;
  quizAttempts: QuizAttemptRecord[];
  subjectPerformance: SubjectPerformance[];
  studyStreakDays: number;
  loginWithProfile: (profile: StudentProfile, redirectTo?: AppRoute) => void;
  enterDemoWorkspace: (targetRoute?: AppRoute) => void;
  logout: () => void;
  saveOnboarding: (answers: OnboardingAnswers, redirectToDashboard?: boolean) => void;
  updateCourseProgress: (courseId: string, progress: number) => void;
  startOrOpenCourseRoadmap: (courseId: string) => void;
  setActiveRoadmapId: (roadmapId: string) => void;
  completeRoadmapLevel: (roadmapId: string, levelNumber: number) => void;
  addPlannerTask: (task: Omit<StudyTask, 'id' | 'completed'>) => void;
  togglePlannerTask: (taskId: string) => void;
  deletePlannerTask: (taskId: string) => void;
  updateStudyGoals: (dailyMinutes: number, weeklyHours: number) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttemptRecord, 'id' | 'completedAtLabel'>) => void;
  selectCareerGoal: (careerId: CareerGoalId) => void;
  selectedLessonId: string;
  setSelectedLessonId: (lessonId: string) => void;
  openCourseVideoLesson: (courseOrLessonId: string) => void;
  generatedNotesByVideo: Record<string, GeneratedStudyNotes>;
  setNotesForVideo: (videoId: string, notes: GeneratedStudyNotes) => void;
  savedNotes: SavedStudyNote[];
  saveNoteToLibrary: (note: Omit<SavedStudyNote, 'id' | 'studentId' | 'savedAtLabel'>) => SavedStudyNote;
  deleteSavedNote: (noteId: string) => void;
  openSavedNoteInLesson: (saved: SavedStudyNote) => void;
  getTutorMessages: (lessonId: string) => TutorChatMessage[];
  appendTutorMessages: (lessonId: string, messages: TutorChatMessage[]) => void;
  clearTutorMessages: (lessonId: string) => void;
  completedCommModules: Record<string, boolean>;
  toggleCommModuleComplete: (moduleId: string, level: LearningLevel) => void;
}

const EduPathContext = createContext<EduPathContextValue | undefined>(undefined);

function buildInitialCourseProgress(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const course of COURSE_LIBRARY) {
    map[course.id] = course.defaultProgress;
  }
  return map;
}

export function EduPathProvider({ children }: { children: ReactNode }) {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [onboarding, setOnboarding] = useState<OnboardingAnswers>(DEMO_ONBOARDING_ANSWERS);
  const [courseProgress, setCourseProgress] = useState<Record<string, number>>(
    buildInitialCourseProgress
  );
  const [roadmapCompletedLevels, setRoadmapCompletedLevels] = useState<Record<string, number>>({
    'python-beginner-roadmap': 5, // Levels 1-5 completed, Level 6 Current
    'web-dev-roadmap': 2,
    'ai-ml-roadmap': 1,
  });
  const [activeRoadmapId, setActiveRoadmapId] = useState<string>('python-beginner-roadmap');
  const [plannerTasks, setPlannerTasks] = useState<StudyTask[]>(INITIAL_PLANNER_TASKS);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(60);
  const [weeklyGoalHours, setWeeklyGoalHours] = useState<number>(10);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptRecord[]>(INITIAL_QUIZ_ATTEMPTS);
  const [subjectPerformance, setSubjectPerformance] = useState<SubjectPerformance[]>(
    SUBJECT_PERFORMANCE_DATA
  );
  const [studyStreakDays] = useState<number>(9);
  const [selectedLessonId, setSelectedLessonId] = useState<string>('physics-motion');
  const [generatedNotesByVideo, setGeneratedNotesByVideo] = useState<
    Record<string, GeneratedStudyNotes>
  >({});
  const [savedNotesByStudent, setSavedNotesByStudent] = useState<
    Record<string, SavedStudyNote[]>
  >(() => {
    try {
      const raw = window.localStorage.getItem('edupath_study_library_v1');
      return raw ? (JSON.parse(raw) as Record<string, SavedStudyNote[]>) : {};
    } catch {
      return {};
    }
  });
  const [tutorChatsByStudent, setTutorChatsByStudent] = useState<
    Record<string, Record<string, TutorChatMessage[]>>
  >(() => {
    try {
      const raw = window.localStorage.getItem('edupath_tutor_chats_v1');
      return raw ? (JSON.parse(raw) as Record<string, Record<string, TutorChatMessage[]>>) : {};
    } catch {
      return {};
    }
  });
  const [commProgressByStudent, setCommProgressByStudent] = useState<
    Record<string, Record<string, boolean>>
  >(() => {
    try {
      const raw = window.localStorage.getItem('edupath_comm_progress_v1');
      return raw ? (JSON.parse(raw) as Record<string, Record<string, boolean>>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: AppRoute, options?: { hash?: string }) => {
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);

    if (options?.hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(options.hash!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const loginWithProfile = useCallback(
    (profile: StudentProfile, redirectTo?: AppRoute) => {
      setStudent(profile);
      setOnboarding((prev) => ({
        ...prev,
        dreamCareer: profile.careerInterest,
        preferredLanguage: profile.preferredLanguage,
      }));
      const destination =
        redirectTo ?? (profile.onboardingCompleted ? '/dashboard' : '/onboarding');
      navigate(destination);
    },
    [navigate]
  );

  const enterDemoWorkspace = useCallback(
    (targetRoute: AppRoute = '/dashboard') => {
      setStudent((prev) => prev ?? DEMO_STUDENT_PROFILE);
      navigate(targetRoute);
    },
    [navigate]
  );

  const logout = useCallback(() => {
    setStudent(null);
    navigate('/');
  }, [navigate]);

  const saveOnboarding = useCallback(
    (answers: OnboardingAnswers, redirectToDashboard = true) => {
      setOnboarding(answers);
      setStudent((prev) => {
        const base = prev ?? DEMO_STUDENT_PROFILE;
        return {
          ...base,
          careerInterest: answers.dreamCareer,
          preferredLanguage: answers.preferredLanguage,
          onboardingCompleted: true,
        };
      });
      if (redirectToDashboard) {
        navigate('/dashboard');
      }
    },
    [navigate]
  );

  const updateCourseProgress = useCallback((courseId: string, progress: number) => {
    setCourseProgress((prev) => ({
      ...prev,
      [courseId]: Math.max(0, Math.min(100, progress)),
    }));
  }, []);

  const startOrOpenCourseRoadmap = useCallback(
    (courseId: string) => {
      setCourseProgress((prev) => ({
        ...prev,
        [courseId]: prev[courseId] > 0 ? prev[courseId] : 10,
      }));
      const matchedRoadmap = LEARNING_ROADMAPS.find((r) => r.courseId === courseId);
      if (matchedRoadmap) {
        setActiveRoadmapId(matchedRoadmap.id);
      }
      navigate('/dashboard/roadmap');
    },
    [navigate]
  );

  const completeRoadmapLevel = useCallback((roadmapId: string, levelNumber: number) => {
    setRoadmapCompletedLevels((prev) => {
      const current = prev[roadmapId] ?? 0;
      const nextCompleted = Math.max(current, levelNumber);
      const roadmap = LEARNING_ROADMAPS.find((r) => r.id === roadmapId);
      if (roadmap) {
        const pct = Math.round((nextCompleted / roadmap.levels.length) * 100);
        setCourseProgress((cp) => ({
          ...cp,
          [roadmap.courseId]: Math.max(cp[roadmap.courseId] ?? 0, pct),
        }));
      }
      return {
        ...prev,
        [roadmapId]: nextCompleted,
      };
    });
  }, []);

  const addPlannerTask = useCallback((task: Omit<StudyTask, 'id' | 'completed'>) => {
    const newTask: StudyTask = {
      ...task,
      id: `task-${Date.now()}`,
      completed: false,
    };
    setPlannerTasks((prev) => [newTask, ...prev]);
  }, []);

  const togglePlannerTask = useCallback((taskId: string) => {
    setPlannerTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deletePlannerTask = useCallback((taskId: string) => {
    setPlannerTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  const updateStudyGoals = useCallback((dailyMinutes: number, weeklyHours: number) => {
    setDailyGoalMinutes(Math.max(15, Math.min(480, dailyMinutes)));
    setWeeklyGoalHours(Math.max(1, Math.min(60, weeklyHours)));
  }, []);

  const recordQuizAttempt = useCallback(
    (attempt: Omit<QuizAttemptRecord, 'id' | 'completedAtLabel'>) => {
      const fullAttempt: QuizAttemptRecord = {
        ...attempt,
        id: `att-${Date.now()}`,
        completedAtLabel: 'Just now',
      };
      setQuizAttempts((prev) => [fullAttempt, ...prev]);

      setSubjectPerformance((prev) => {
        const idx = prev.findIndex(
          (item) => item.subject.toLowerCase() === attempt.subject.toLowerCase()
        );
        if (idx >= 0) {
          return prev.map((item, i) => {
            if (i !== idx) return item;
            const totalBefore = item.assessmentsCompleted;
            const newAcc = Math.round(
              (item.accuracyPercent * totalBefore + attempt.scorePercent) / (totalBefore + 1)
            );
            return {
              ...item,
              assessmentsCompleted: totalBefore + 1,
              accuracyPercent: newAcc,
              status: newAcc >= 80 ? 'Strong' : newAcc >= 70 ? 'Steady' : 'Needs Review',
              revisionTopic:
                attempt.scorePercent < 70 && attempt.quizTitle
                  ? attempt.quizTitle
                  : item.revisionTopic,
            };
          });
        }

        const matchedCatalog = AI_QUIZ_SUBJECTS.find(
          (s) => s.subject.toLowerCase() === attempt.subject.toLowerCase()
        );
        const newEntry: SubjectPerformance = {
          subject: attempt.subject,
          assessmentsCompleted: 1,
          accuracyPercent: attempt.scorePercent,
          status:
            attempt.scorePercent >= 80
              ? 'Strong'
              : attempt.scorePercent >= 70
                ? 'Steady'
                : 'Needs Review',
          revisionTopic: attempt.quizTitle || `${attempt.subject} Core Practice`,
          recommendedCourseId: matchedCatalog?.relatedCourseId || 'communication-skills',
        };
        return [newEntry, ...prev];
      });
    },
    []
  );

  const selectCareerGoal = useCallback((careerId: CareerGoalId) => {
    setOnboarding((prev) => ({ ...prev, dreamCareer: careerId }));
    setStudent((prev) => (prev ? { ...prev, careerInterest: careerId } : prev));
  }, []);

  const activeStudent = student ?? (currentRoute.startsWith('/dashboard') ? DEMO_STUDENT_PROFILE : null);
  const isDemoMode = activeStudent?.isDemoUser ?? true;
  const studentKey = activeStudent?.id ?? DEMO_STUDENT_PROFILE.id;

  const openCourseVideoLesson = useCallback(
    (courseOrLessonId: string) => {
      const mappedId = COURSE_TO_LESSON_MAP[courseOrLessonId];
      const exactLesson = VIDEO_LESSONS.find(
        (l) => l.id === courseOrLessonId || l.id === mappedId
      );
      const byCourse = VIDEO_LESSONS.find((l) => l.courseId === courseOrLessonId);
      const target = exactLesson || byCourse || VIDEO_LESSONS[0];
      setSelectedLessonId(target.id);
      navigate('/dashboard/lesson');
    },
    [navigate]
  );

  const setNotesForVideo = useCallback((videoId: string, notes: GeneratedStudyNotes) => {
    setGeneratedNotesByVideo((prev) => ({
      ...prev,
      [videoId]: notes,
    }));
  }, []);

  const savedNotes = savedNotesByStudent[studentKey] ?? [];

  const saveNoteToLibrary = useCallback(
    (noteInput: Omit<SavedStudyNote, 'id' | 'studentId' | 'savedAtLabel'>) => {
      const newNote: SavedStudyNote = {
        ...noteInput,
        id: `note-${Date.now()}`,
        studentId: studentKey,
        savedAtLabel: new Date().toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };

      setSavedNotesByStudent((prev) => {
        const existing = prev[studentKey] ?? [];
        const deduped = existing.filter((n) => n.videoId !== noteInput.videoId);
        const updated = {
          ...prev,
          [studentKey]: [newNote, ...deduped],
        };
        try {
          window.localStorage.setItem('edupath_study_library_v1', JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors
        }
        return updated;
      });

      return newNote;
    },
    [studentKey]
  );

  const deleteSavedNote = useCallback(
    (noteId: string) => {
      setSavedNotesByStudent((prev) => {
        const existing = prev[studentKey] ?? [];
        const updated = {
          ...prev,
          [studentKey]: existing.filter((n) => n.id !== noteId),
        };
        try {
          window.localStorage.setItem('edupath_study_library_v1', JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors
        }
        return updated;
      });
    },
    [studentKey]
  );

  const openSavedNoteInLesson = useCallback(
    (saved: SavedStudyNote) => {
      setSelectedLessonId(saved.lessonId);
      setGeneratedNotesByVideo((prev) => ({
        ...prev,
        [saved.videoId]: saved.notes,
      }));
      navigate('/dashboard/lesson');
    },
    [navigate]
  );

  const getTutorMessages = useCallback(
    (lessonId: string) => {
      return tutorChatsByStudent[studentKey]?.[lessonId] ?? [];
    },
    [tutorChatsByStudent, studentKey]
  );

  const appendTutorMessages = useCallback(
    (lessonId: string, messages: TutorChatMessage[]) => {
      setTutorChatsByStudent((prev) => {
        const studentChats = prev[studentKey] ?? {};
        const currentMsgs = studentChats[lessonId] ?? [];
        const updated = {
          ...prev,
          [studentKey]: {
            ...studentChats,
            [lessonId]: [...currentMsgs, ...messages],
          },
        };
        try {
          window.localStorage.setItem('edupath_tutor_chats_v1', JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors
        }
        return updated;
      });
    },
    [studentKey]
  );

  const clearTutorMessages = useCallback(
    (lessonId: string) => {
      setTutorChatsByStudent((prev) => {
        const studentChats = prev[studentKey] ?? {};
        const updated = {
          ...prev,
          [studentKey]: {
            ...studentChats,
            [lessonId]: [],
          },
        };
        try {
          window.localStorage.setItem('edupath_tutor_chats_v1', JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors
        }
        return updated;
      });
    },
    [studentKey]
  );

  const completedCommModules = commProgressByStudent[studentKey] ?? {};

  const toggleCommModuleComplete = useCallback(
    (moduleId: string, level: LearningLevel) => {
      const key = `${moduleId}:${level}`;
      setCommProgressByStudent((prev) => {
        const studentMap = prev[studentKey] ?? {};
        const nextStudentMap = {
          ...studentMap,
          [key]: !studentMap[key],
        };
        const updated = {
          ...prev,
          [studentKey]: nextStudentMap,
        };
        try {
          window.localStorage.setItem('edupath_comm_progress_v1', JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors
        }

        const totalSlots = COMMUNICATION_MODULES.length * 3;
        const completedCount = Object.values(nextStudentMap).filter(Boolean).length;
        const computedPct = Math.min(100, Math.round((completedCount / Math.max(1, totalSlots)) * 100));
        setCourseProgress((cp) => ({
          ...cp,
          'communication-skills': Math.max(cp['communication-skills'] ?? 0, computedPct),
          'english-speaking': Math.max(cp['english-speaking'] ?? 0, computedPct),
        }));

        return updated;
      });
    },
    [studentKey]
  );

  const value = useMemo<EduPathContextValue>(
    () => ({
      currentRoute,
      navigate,
      student: activeStudent,
      isDemoMode,
      onboarding,
      courseProgress,
      roadmapCompletedLevels,
      activeRoadmapId,
      plannerTasks,
      dailyGoalMinutes,
      weeklyGoalHours,
      quizAttempts,
      subjectPerformance,
      studyStreakDays,
      loginWithProfile,
      enterDemoWorkspace,
      logout,
      saveOnboarding,
      updateCourseProgress,
      startOrOpenCourseRoadmap,
      setActiveRoadmapId,
      completeRoadmapLevel,
      addPlannerTask,
      togglePlannerTask,
      deletePlannerTask,
      updateStudyGoals,
      recordQuizAttempt,
      selectCareerGoal,
      selectedLessonId,
      setSelectedLessonId,
      openCourseVideoLesson,
      generatedNotesByVideo,
      setNotesForVideo,
      savedNotes,
      saveNoteToLibrary,
      deleteSavedNote,
      openSavedNoteInLesson,
      getTutorMessages,
      appendTutorMessages,
      clearTutorMessages,
      completedCommModules,
      toggleCommModuleComplete,
    }),
    [
      currentRoute,
      navigate,
      activeStudent,
      isDemoMode,
      onboarding,
      courseProgress,
      roadmapCompletedLevels,
      activeRoadmapId,
      plannerTasks,
      dailyGoalMinutes,
      weeklyGoalHours,
      quizAttempts,
      subjectPerformance,
      studyStreakDays,
      loginWithProfile,
      enterDemoWorkspace,
      logout,
      saveOnboarding,
      updateCourseProgress,
      startOrOpenCourseRoadmap,
      completeRoadmapLevel,
      addPlannerTask,
      togglePlannerTask,
      deletePlannerTask,
      updateStudyGoals,
      recordQuizAttempt,
      selectCareerGoal,
      selectedLessonId,
      openCourseVideoLesson,
      generatedNotesByVideo,
      setNotesForVideo,
      savedNotes,
      saveNoteToLibrary,
      deleteSavedNote,
      openSavedNoteInLesson,
      getTutorMessages,
      appendTutorMessages,
      clearTutorMessages,
      completedCommModules,
      toggleCommModuleComplete,
    ]
  );

  return <EduPathContext.Provider value={value}>{children}</EduPathContext.Provider>;
}

export function useEduPath() {
  const ctx = useContext(EduPathContext);
  if (!ctx) {
    throw new Error('useEduPath must be used inside EduPathProvider');
  }
  return ctx;
}
