export interface ColoringPage {
  id: string;
  title: string;
  slug: string;
  imageUrl: string;
  imageAlt?: string;
  thumbnailUrl: string;
  categorySlug: string;
  subCategorySlug?: string;
  description?: string;
  views?: number;
  downloads?: number;
  likes?: number;
  pdfUrl?: string;
  difficulty?: 'very easy' | 'easy' | 'medium' | 'hard' | 'very hard';
  ageGroup?: 'kids' | 'adults';
  style?: string;
  tags?: string[];
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

/**
 * Stripped card DTO safe to serialize across the Server -> Client (RSC) boundary.
 * Intentionally excludes `imageUrl`, `pdfUrl`, `description`, and `tags` so Next.js
 * never embeds canonical `/uploads/images/*` URLs inside `self.__next_f` scripts on
 * other pages (See More, Related Sheets, Category grids, Home page, etc.).
 */
export interface ColoringCardData {
  id: string;
  title: string;
  slug: string;
  imageAlt?: string;
  thumbnailUrl: string;
  categorySlug: string;
  subCategorySlug?: string;
  views?: number;
  downloads?: number;
  likes?: number;
  createdAt?: string | Date;
}

export interface NavCategory {
  id: string;
  title: string;
  titles?: Partial<Record<string, string>>;
  slug: string;
  parentSlug?: string;
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  parentSlug?: string;
  views?: number;
  downloads?: number;
  likes?: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  _count?: {
    pages: number;
    subPages: number;
  };
}
