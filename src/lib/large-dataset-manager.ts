/**
 * Large Dataset Manager (Client-side version)
 * Handles large design template datasets with pagination and search
 * For server-side operations, use Node.js scripts
 */

export interface TemplateMetadata {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  tags: string[];
  colors: string[];
  fonts: string[];
  type: 'website' | 'mobile' | 'component' | 'landing';
  framework?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  downloads: number;
  rating: number;
  source: string;
  sourceUrl?: string;
  createdDate: string;
  updatedDate: string;
  fileSize?: number;
  width?: number;
  height?: number;
  description?: string;
  thumbnail?: string;
}

/**
 * Client-side Dataset Manager
 */
export class LargeDatasetManager {
  private templates: TemplateMetadata[] = [];
  private searchCache = new Map<string, any[]>();

  constructor() {}

  /**
   * Load dataset from JSON file
   */
  async loadDataset(data: TemplateMetadata[] | string): Promise<void> {
    if (typeof data === 'string') {
      const response = await fetch(data);
      this.templates = await response.json();
    } else {
      this.templates = data;
    }
    this.searchCache.clear();
  }

  /**
   * Add templates
   */
  addTemplates(templates: TemplateMetadata[]): void {
    this.templates.push(...templates);
    this.searchCache.clear();
  }

  /**
   * Search templates
   */
  searchTemplates(query: {
    text?: string;
    category?: string;
    difficulty?: string;
    minRating?: number;
    maxResults?: number;
  }): TemplateMetadata[] {
    let results = this.templates;

    if (query.text) {
      const term = query.text.toLowerCase();
      results = results.filter(
        (t) =>
          t.name.toLowerCase().includes(term) ||
          t.description?.toLowerCase().includes(term)
      );
    }

    if (query.category) {
      results = results.filter((t) => t.category === query.category);
    }

    if (query.difficulty) {
      results = results.filter((t) => t.difficulty === query.difficulty);
    }

    if (query.minRating) {
      results = results.filter((t) => t.rating >= (query.minRating ?? 0));
    }

    return results
      .sort((a, b) => b.downloads - a.downloads)
      .slice(0, query.maxResults || 50);
  }

  /**
   * Get by category
   */
  getByCategory(category: string, limit: number = 50): TemplateMetadata[] {
    return this.templates
      .filter((t) => t.category === category)
      .sort((a, b) => b.downloads - a.downloads)
      .slice(0, limit);
  }

  /**
   * Get trending
   */
  getTrending(limit: number = 50): TemplateMetadata[] {
    return this.templates
      .sort((a, b) => b.downloads - a.downloads)
      .slice(0, limit);
  }

  /**
   * Get statistics
   */
  getStats(): {
    totalTemplates: number;
    byCategory: Record<string, number>;
    averageRating: number;
  } {
    const stats = {
      totalTemplates: this.templates.length,
      byCategory: {} as Record<string, number>,
      averageRating: 0,
    };

    this.templates.forEach((t) => {
      stats.byCategory[t.category] = (stats.byCategory[t.category] || 0) + 1;
    });

    stats.averageRating =
      this.templates.reduce((sum, t) => sum + t.rating, 0) / this.templates.length || 0;

    return stats;
  }

  /**
   * Paginate results
   */
  paginate(page: number = 1, pageSize: number = 20): {
    items: TemplateMetadata[];
    page: number;
    pageSize: number;
    total: number;
  } {
    const offset = (page - 1) * pageSize;
    const sorted = [...this.templates].sort((a, b) => b.downloads - a.downloads);
    return {
      items: sorted.slice(offset, offset + pageSize),
      page,
      pageSize,
      total: this.templates.length,
    };
  }

  /**
   * Export as JSON
   */
  exportAsJSON(): string {
    return JSON.stringify(this.templates, null, 2);
  }

  /**
   * Get count
   */
  getCount(): number {
    return this.templates.length;
  }
}

export default LargeDatasetManager;
