import { useEffect, useState } from 'react';
import { Lightbulb, X } from 'lucide-react';

type Props = {
  id: string;
  message: string;
};

export default function ContextualNudge({ id, message }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const key = `finx_nudge_${id}`;
    try {
      const seen = sessionStorage.getItem(key);
      if (!seen) {
        setVisible(true);
      }
    } catch { /* ignore */ }
  }, [id]);

  const dismiss = () => {
    try {
      sessionStorage.setItem(`finx_nudge_${id}`, '1');
    } catch { /* ignore */ }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="glass p-3 flex items-start gap-3 border border-gold-line animate-slide-up">
      <div className="w-7 h-7 rounded-lg bg-gold-400/15 flex items-center justify-center shrink-0">
        <Lightbulb size={14} className="text-gold-400" />
      </div>
      <p className="text-sm text-dim flex-1">{message}</p>
      <button
        onClick={dismiss}
        aria-label="Dismiss"
        className="p-1 rounded text-dim hover:text-white shrink-0"
      >
        <X size={14} />
      </button>
    </div>
  );
}