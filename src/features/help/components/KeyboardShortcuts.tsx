type Shortcut = {
  keys: string[];
  description: string;
};

const SHORTCUTS: { group: string; items: Shortcut[] }[] = [
  {
    group: 'Navigation',
    items: [
      { keys: ['Ctrl', 'Shift', 'L'], description: 'Lock the app' },
      { keys: ['Ctrl', 'Shift', 'D'], description: 'Go to Dashboard' },
      { keys: ['Ctrl', 'Shift', 'W'], description: 'Go to Wallets' },
      { keys: ['Ctrl', 'Shift', 'R'], description: 'Go to Records' },
    ],
  },
  {
    group: 'AI Assistant',
    items: [
      { keys: ['Enter'], description: 'Send message' },
      { keys: ['Shift', 'Enter'], description: 'New line without sending' },
      { keys: ['/'], description: 'Show command menu' },
      { keys: ['Esc'], description: 'Close command menu' },
    ],
  },
  {
    group: 'General',
    items: [
      { keys: ['Esc'], description: 'Close dialogs and modals' },
      { keys: ['Tab'], description: 'Move focus between fields' },
      { keys: ['Shift', 'Tab'], description: 'Move focus backward' },
      { keys: ['Enter'], description: 'Confirm focused button or field' },
    ],
  },
];

export default function KeyboardShortcuts() {
  return (
    <div className="space-y-5">
      {SHORTCUTS.map((group) => (
        <div key={group.group} className="space-y-2">
          <p className="text-xs font-medium text-mute uppercase tracking-wide">{group.group}</p>
          <div className="glass divide-y divide-[var(--line)]">
            {group.items.map((s) => (
              <div key={s.description} className="flex items-center justify-between gap-3 p-3">
                <span className="text-sm text-dim">{s.description}</span>
                <div className="flex items-center gap-1 shrink-0">
                  {s.keys.map((key, i) => (
                    <span key={i} className="flex items-center gap-1">
                      <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-[11px] font-mono">
                        {key}
                      </kbd>
                      {i < s.keys.length - 1 && <span className="text-mute text-[10px]">+</span>}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}