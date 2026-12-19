export type ProjectStatus =
  | "Internal R&D"
  | "Prototype"
  | "Commercial Project"
  | "Academic Collaboration";

export type ProjectCategory =
  | "PCB Design"
  | "Embedded Systems"
  | "Electronics & Control Systems"
  | "Product Development"
  | "Prototyping & Testing";

export interface ProjectEntry {
  slug: string;
  title: string;
  status: ProjectStatus;
  category: ProjectCategory;
  industry: string;
  engineeringProblem: string;
  cirvixContribution: string;
  hardwareFirmwareScope: string[];
  technicalDetails: string[];
  images: Array<{ src: string; alt: string }>;
  verifiedOutcomes: string[];
  confidentialityNote?: string;
}

/**
 * Approved public project portfolio.
 * Intentionally empty — no placeholder projects or fabricated case studies are published.
 * Add verified, approved entries here once ready to enable the Projects page.
 */
export const projectsData: ProjectEntry[] = [];
