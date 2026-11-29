export type HelpSection = {
  id: string;
  title: string;
  icon: string;
  tags: string[];
  content: string;
};

export type HelpCategory = {
  id: string;
  title: string;
  description: string;
  sections: HelpSection[];
};