import ProfileHeader from './components/ProfileHeader';
import StreakCard from './components/StreakCard';
import AchievementsGrid from './components/AchievementsGrid';

export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <ProfileHeader />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <StreakCard />
        <div className="glass p-5 flex flex-col justify-center">
          <p className="text-sm font-medium">About streaks</p>
          <p className="text-xs text-dim mt-2 leading-relaxed">
            Record at least one transaction each day to keep your streak alive.
            If you miss a day, the fire dies — but you have 3 relights per streak
            to revive it. After 3 relights are used and a 4th day is missed, the
            streak resets to zero.
          </p>
        </div>
      </div>

      <AchievementsGrid />
    </div>
  );
}