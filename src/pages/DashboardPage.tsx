import { CareerGoalsView } from '../components/dashboard/CareerGoalsView';
import { CommunicationSkillsView } from '../components/dashboard/CommunicationSkillsView';
import { CourseLibraryView } from '../components/dashboard/CourseLibraryView';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { OverviewView } from '../components/dashboard/OverviewView';
import { PlannerView } from '../components/dashboard/PlannerView';
import { ProfileSettingsView } from '../components/dashboard/ProfileSettingsView';
import { QuizPerformanceView } from '../components/dashboard/QuizPerformanceView';
import { RecommendationsView } from '../components/dashboard/RecommendationsView';
import { RoadmapView } from '../components/dashboard/RoadmapView';
import { StudyLibraryView } from '../components/dashboard/StudyLibraryView';
import { VideoLessonWorkspaceView } from '../components/dashboard/VideoLessonWorkspaceView';
import { useEduPath } from '../context/EduPathContext';

export function DashboardPage() {
  const { currentRoute } = useEduPath();

  const renderView = () => {
    switch (currentRoute) {
      case '/dashboard/lesson':
        return <VideoLessonWorkspaceView />;
      case '/dashboard/communication':
        return <CommunicationSkillsView />;
      case '/dashboard/library':
        return <StudyLibraryView />;
      case '/dashboard/courses':
        return <CourseLibraryView />;
      case '/dashboard/roadmap':
        return <RoadmapView />;
      case '/dashboard/planner':
        return <PlannerView />;
      case '/dashboard/recommendations':
        return <RecommendationsView />;
      case '/dashboard/quizzes':
        return <QuizPerformanceView />;
      case '/dashboard/career':
        return <CareerGoalsView />;
      case '/dashboard/profile':
        return <ProfileSettingsView />;
      case '/dashboard':
      default:
        return <OverviewView />;
    }
  };

  return <DashboardLayout>{renderView()}</DashboardLayout>;
}
