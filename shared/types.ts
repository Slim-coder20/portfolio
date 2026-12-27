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

export interface Experience {
  period: string;
  school: string;
  diplome: string;
}

export interface DiplomeContent extends SectionHeading {
  experiences: Experience[];
}

export interface ContactContent extends SectionHeading {
  email: string;
  phone: string;
  address: string;
}

export interface SectionContents {
  about: AboutContent;
  diplome: DiplomeContent;
  contact: ContactContent;
}

export type SectionKey = keyof SectionContents;
