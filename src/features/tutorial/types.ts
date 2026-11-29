export type TutorialTaskId =
  | 'create-wallet'
  | 'record-transaction'
  | 'explore-dashboard'
  | 'set-goal'
  | 'backup'
  | 'try-ai'
  | 'customize-settings'
  | 'read-help';

export type TutorialTask = {
  id: TutorialTaskId;
  title: string;
  description: string;
  href: string;
  optional: boolean;
};

export type TutorialMode = 'beginner' | 'expert' | null;