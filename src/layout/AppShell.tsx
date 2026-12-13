import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar/Sidebar';
import TopBar from './TopBar/TopBar';
import { FeedbackFab } from '@/features/feedback';
import { useAchievements } from '@/features/gamification';
import AchievementPopup from '@/features/gamification/components/AchievementPopup';

export default function AppShell() {
  const { pathname } = useLocation();

  // Runs achievement unlock checks on every data change.
  // Mount once here so all authenticated pages trigger it.
  useAchievements();

  return (
    <div className="relative min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="relative z-10 flex-1 p-4 md:p-6 animate-fade-in">
          <Outlet />
        </main>
      </div>
      <AchievementPopup />
      <FeedbackFab pathname={pathname} />
    </div>
  );
}