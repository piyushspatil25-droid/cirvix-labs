export type ProductDevelopmentStatus =
  | "In Development"
  | "Engineering Sample"
  | "Available on Enquiry"
  | "Production";

export interface ProductEntry {
  slug: string;
  name: string;
  category: string;
  developmentStatus: ProductDevelopmentStatus;
  overview: string;
  keyFeatures: string[];
  specifications: Array<{ parameter: string; value: string }>;
  interfaces: string[];
  applications: string[];
  photos: Array<{ src: string; alt: string }>;
  datasheetUrl?: string;
}

/**
 * Approved public products catalog.
 * Intentionally empty until product specifications and photography are formally approved for publication.
 */
export const productsData: ProductEntry[] = [];
