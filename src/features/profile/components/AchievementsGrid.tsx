import { useEffect, useState } from 'react';
import { getDB } from '@/lib/db/idb';
import { ACHIEVEMENTS, useAchievements } from '@/features/gamification';
import type { AchievementRecord } from '@/lib/db/schema';
import AchievementCard from './AchievementCard';

export default function AchievementsGrid() {
  const { unlocked } = useAchievements();
  const [records, setRecords] = useState<Map<string, AchievementRecord>>(new Map());

  useEffect(() => {
    void (async () => {
      const db = await getDB();
      const all = await db.getAll('achievements');
      setRecords(new Map(all.map((r) => [r.id, r])));
    })();
  }, [unlocked]);

  const unlockedCount = ACHIEVEMENTS.filter((a) => unlocked.has(a.id)).length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Achievements</h2>
        <p className="text-xs text-mute">
          {unlockedCount} of {ACHIEVEMENTS.length}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {ACHIEVEMENTS.map((a) => {
          const record = records.get(a.id);
          return (
            <AchievementCard
              key={a.id}
              achievement={a}
              unlocked={unlocked.has(a.id)}
              unlockedAt={record?.unlockedAt}
            />
          );
        })}
      </div>
    </div>
  );
}