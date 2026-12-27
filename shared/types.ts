// Types communs à l'interface (src/) et à l'API (api/).
export interface ProjectInput {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
}

export interface Project extends ProjectInput {
  _id: string;
  order: number;
}

export interface SectionHeading {
  badge: string;
  headingLine1: string;
  headingHighlight: string;
  paragraph: string;
}

export type HighlightIcon = "Code2" | "Rocket" | "Users" | "Lightbulb";

export interface Highlight {
  icon: HighlightIcon;
  title: string;
  description: string;
}

export interface AboutContent {
  badge: string;
  headingLine1: string;
  headingHighlight: string;
  paragraphs: string[];
  quote: string;
  highlights: Highlight[];
}

export interface ContactContent extends SectionHeading {
  email: string;
  phone: string;
}

export interface SectionContents {
  about: AboutContent;
  contact: ContactContent;
}

export type SectionKey = keyof SectionContents;
