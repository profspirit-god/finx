import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Sparkles, X } from 'lucide-react';
import { Button } from '@/ui';
import { useTutorial } from '../hooks/useTutorial';

export default function DashboardChecklist() {
  const { progress, tasks, requiredCompleted, requiredTotal, shouldShow, skip, markComplete } = useTutorial();
  const [collapsed, setCollapsed] = useState(false);

  if (!shouldShow || !progress) return null;

  const pct = requiredTotal > 0 ? (requiredCompleted / requiredTotal) * 100 : 0;

  const handleTaskClick = (taskId: string) => {
    void markComplete(taskId);
  };

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        className="glass p-3 flex items-center justify-between w-full text-left hover:bg-white/[0.06] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gold-400/15 flex items-center justify-center">
            <Sparkles size={14} className="text-gold-400" />
          </div>
          <div>
            <p className="text-sm font-medium">Getting started</p>
            <p className="text-xs text-mute">
              {requiredCompleted} of {requiredTotal} essential steps done
            </p>
          </div>
        </div>
        <ChevronRight size={16} className="text-dim" />
      </button>
    );
  }

  return (
    <div className="glass-strong p-4 border border-gold-line">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gold-400/15 flex items-center justify-center shrink-0">
            <Sparkles size={16} className="text-gold-400" />
          </div>
          <div>
            <p className="text-sm font-semibold">Getting started</p>
            <p className="text-xs text-mute">
              {requiredCompleted} of {requiredTotal} essential steps complete
            </p>
          </div>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          aria-label="Collapse"
          className="p-1 rounded text-dim hover:text-white hover:bg-white/5"
        >
          <X size={14} />
        </button>
      </div>

      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-4">
        <div
          className="h-full bg-gold-400 rounded-full transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="space-y-1.5">
        {tasks.map((task) => (
          <Link
            key={task.id}
            to={task.href}
            onClick={() => handleTaskClick(task.id)}
            className={[
              'flex items-center gap-3 p-2 rounded-lg transition-colors group',
              task.completed
                ? 'opacity-60'
                : 'hover:bg-white/5',
            ].join(' ')}
          >
            <div
              className={[
                'w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors',
                task.completed
                  ? 'bg-[var(--sys-green)] text-black'
                  : 'border border-[var(--line)] text-dim group-hover:border-gold-400',
              ].join(' ')}
            >
              {task.completed ? (
                <Check size={12} strokeWidth={3} />
              ) : (
                <span className="text-[10px]">·</span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className={`text-sm ${task.completed ? 'line-through text-dim' : ''}`}>
                  {task.title}
                </p>
                {task.optional && (
                  <span className="text-[10px] text-mute px-1.5 py-0.5 rounded bg-white/5">
                    optional
                  </span>
                )}
              </div>
              {!task.completed && (
                <p className="text-xs text-mute truncate mt-0.5">{task.description}</p>
              )}
            </div>
            {!task.completed && <ChevronRight size={14} className="text-dim shrink-0" />}
          </Link>
        ))}
      </div>

      <div className="flex justify-end pt-3 border-t border-[var(--line)] mt-3">
        <Button variant="ghost" size="sm" onClick={() => void skip()}>
          Skip tutorial
        </Button>
      </div>
    </div>
  );
}