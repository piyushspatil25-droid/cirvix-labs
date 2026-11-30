export const resourceCategories = [
  "All",
  "PCB Design Insights",
  "Embedded Systems",
  "Electronics Engineering",
  "Hardware Development",
  "Engineering Tutorials",
  "Industry Updates",
] as const;

export type ResourceCategory = (typeof resourceCategories)[number];

export interface ResourceMeta {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<ResourceCategory, "All">;
  date: string;
  readingTime: string;
  thumbnail: string;
  thumbnailAlt: string;
  author: string;
}

export interface ResourcePost extends ResourceMeta {
  content: string;
}
