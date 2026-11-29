import type { ReactNode } from 'react';

type Props = {
  title: string;
  description?: string;
  children: ReactNode;
};

export default function SettingsSection({ title, description, children }: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-base font-semibold">{title}</h2>
        {description && <p className="text-sm text-dim mt-1">{description}</p>}
      </div>
      <div className="glass-strong p-5 space-y-4">{children}</div>
    </section>
  );
}