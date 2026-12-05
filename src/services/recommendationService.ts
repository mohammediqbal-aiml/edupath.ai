import {
  CAREER_BLUEPRINTS,
  COURSE_LIBRARY,
  SUBJECT_PERFORMANCE_DATA,
} from '../data/dashboardData';
import {
  CourseRecommendation,
  OnboardingAnswers,
  StudentProfile,
} from '../types/eduPath';

export function computeCourseRecommendations(
  profile: StudentProfile,
  onboarding: OnboardingAnswers,
  courseProgressMap: Record<string, number>,
  performanceData = SUBJECT_PERFORMANCE_DATA
): CourseRecommendation[] {
  const careerBlueprint = CAREER_BLUEPRINTS.find((c) => c.id === onboarding.dreamCareer);

  const scored: CourseRecommendation[] = COURSE_LIBRARY.map((course) => {
    let score = 50;
    const reasons: string[] = [];
    const currentProgress = courseProgressMap[course.id] ?? course.defaultProgress;

    // 1. Career Goal Alignment
    if (
      course.careerTags.includes(onboarding.dreamCareer) ||
      careerBlueprint?.recommendedCourseIds.includes(course.id)
    ) {
      score += 24;
      reasons.push(`Directly supports your ${careerBlueprint?.title ?? 'career'} goal`);
    }

    // 2. Onboarding Subject & Skill Interests
    const matchesSubject = onboarding.subjectsToLearn.some((subj) => {
      const cleanSubj = subj
        .replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '')
        .trim()
        .toLowerCase();
      return (
        course.title.toLowerCase().includes(cleanSubj) ||
        cleanSubj.includes(course.title.toLowerCase()) ||
        course.relatedSubjectKey.toLowerCase().includes(cleanSubj) ||
        cleanSubj.includes(course.relatedSubjectKey.toLowerCase()) ||
        course.category.toLowerCase().includes(cleanSubj)
      );
    });
    if (matchesSubject) {
      score += 14;
      reasons.push('Matches subjects you selected during onboarding');
    }

    const matchesSkill = onboarding.skillsToDevelop.some((skill) => {
      const token = skill.toLowerCase().split(' ')[0];
      return (
        course.title.toLowerCase().includes(token) ||
        course.description.toLowerCase().includes(token)
      );
    });
    if (matchesSkill) {
      score += 10;
      reasons.push('Builds a target skill from your profile preferences');
    }

    // 3. Skill Level Fit
    if (course.difficulty === onboarding.knowledgeLevel) {
      score += 10;
      reasons.push(`Tailored for your ${onboarding.knowledgeLevel} learning level`);
    } else if (
      onboarding.knowledgeLevel === 'Beginner' &&
      course.difficulty === 'Advanced'
    ) {
      score -= 18;
    }

    // 4. Previously Completed / In-Progress Momentum
    const pythonDone = (courseProgressMap['python'] ?? 60) >= 50;
    if (
      pythonDone &&
      (course.id === 'machine-learning' || course.id === 'data-science')
    ) {
      score += 12;
      reasons.push('Natural next step building on your Python progress');
    }

    const htmlDone = (courseProgressMap['html-css'] ?? 90) >= 70;
    if (htmlDone && course.id === 'javascript') {
      score += 14;
      reasons.push('Follows up on your strong HTML and CSS foundation');
    }

    // 5. Quiz Performance & Needs Review Boosting
    const weakSubject = performanceData.find(
      (p) =>
        p.status === 'Needs Review' &&
        (p.recommendedCourseId === course.id ||
          course.title.toLowerCase().includes(p.subject.toLowerCase()))
    );
    if (weakSubject) {
      score += 16;
      reasons.push(
        `Recommended to raise your ${weakSubject.accuracyPercent}% ${weakSubject.subject} quiz accuracy`
      );
    }

    // Slight down-rank if already almost finished (>85%)
    if (currentProgress >= 85) {
      score -= 15;
    }

    if (reasons.length === 0) {
      reasons.push(
        `Well-rounded foundation for ${profile.department || 'your academic track'}`
      );
    }

    return {
      course,
      matchScore: Math.max(45, Math.min(99, score)),
      reasons: reasons.slice(0, 3),
    };
  });

  return scored.sort((a, b) => b.matchScore - a.matchScore);
}
