import { v4 as uuid } from 'uuid';
import { DesignNode } from '../types/design';

export interface TrainingExample {
  id: string;
  prompt: string;
  design: DesignNode[];
  category: string;
  tags: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  createdAt: string;
}

export interface Dataset {
  id: string;
  name: string;
  description: string;
  examples: TrainingExample[];
  version: string;
  createdAt: string;
  updatedAt: string;
}

export interface TrainingConfig {
  datasetId: string;
  model: string;
  epochs: number;
  batchSize: number;
  learningRate: number;
  validationSplit: number;
}

export interface TrainingProgress {
  currentEpoch: number;
  totalEpochs: number;
  progress: number;
  loss: number;
  validationLoss: number;
  timeElapsed: number;
  eta: number;
}

// Comprehensive dataset with web design examples
export const DEFAULT_DATASETS: { [key: string]: Dataset } = {
  'landing-pages': {
    id: 'landing-pages',
    name: 'Landing Pages Collection',
    description: 'Curated collection of modern landing page designs',
    version: '1.0.0',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    examples: [
      {
        id: uuid(),
        prompt: 'Create a SaaS landing page with hero, features, pricing, and CTA',
        category: 'landing',
        tags: ['saas', 'modern', 'gradient', 'features', 'pricing'],
        difficulty: 'medium',
        createdAt: new Date().toISOString(),
        design: generateSaaSLanding(),
      },
      {
        id: uuid(),
        prompt: 'Design a tech startup landing page with bold colors and animations',
        category: 'landing',
        tags: ['startup', 'tech', 'bold', 'colorful'],
        difficulty: 'medium',
        createdAt: new Date().toISOString(),
        design: generateStartupLanding(),
      },
      {
        id: uuid(),
        prompt: 'Build a minimalist landing page for a productivity app',
        category: 'landing',
        tags: ['minimal', 'app', 'clean', 'simple'],
        difficulty: 'easy',
        createdAt: new Date().toISOString(),
        design: generateMinimalLanding(),
      },
      {
        id: uuid(),
        prompt: 'Create a luxury product landing page with dark theme',
        category: 'landing',
        tags: ['luxury', 'dark', 'premium', 'elegant'],
        difficulty: 'hard',
        createdAt: new Date().toISOString(),
        design: generateLuxuryLanding(),
      },
    ],
  },
  'ecommerce': {
    id: 'ecommerce',
    name: 'E-Commerce Stores',
    description: 'Collection of e-commerce website designs',
    version: '1.0.0',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    examples: [
      {
        id: uuid(),
        prompt: 'Design a fashion e-commerce store with product grid and filters',
        category: 'ecommerce',
        tags: ['fashion', 'shop', 'products', 'grid'],
        difficulty: 'medium',
        createdAt: new Date().toISOString(),
        design: generateFashionStore(),
      },
      {
        id: uuid(),
        prompt: 'Create a modern electronics store with categories and search',
        category: 'ecommerce',
        tags: ['electronics', 'tech', 'products', 'modern'],
        difficulty: 'medium',
        createdAt: new Date().toISOString(),
        design: generateElectronicsStore(),
      },
    ],
  },
  'portfolios': {
    id: 'portfolios',
    name: 'Portfolio Websites',
    description: 'Creative portfolio designs for designers and developers',
    version: '1.0.0',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    examples: [
      {
        id: uuid(),
        prompt: 'Design a creative portfolio with image gallery and projects showcase',
        category: 'portfolio',
        tags: ['creative', 'gallery', 'projects', 'modern'],
        difficulty: 'hard',
        createdAt: new Date().toISOString(),
        design: generateCreativePortfolio(),
      },
    ],
  },
  'blogs': {
    id: 'blogs',
    name: 'Blog Designs',
    description: 'Blog and content website designs',
    version: '1.0.0',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    examples: [
      {
        id: uuid(),
        prompt: 'Create a magazine-style blog with featured articles and categories',
        category: 'blog',
        tags: ['blog', 'magazine', 'articles', 'content'],
        difficulty: 'medium',
        createdAt: new Date().toISOString(),
        design: generateMagazineBlog(),
      },
    ],
  },
};

// Helper functions to generate design nodes
function generateSaaSLanding(): DesignNode[] {
  return [
    {
      id: uuid(),
      type: 'navbar' as any,
      name: 'Navbar',
      props: { items: ['Features', 'Pricing', 'Docs', 'Sign In'] },
      styles: { display: 'flex', justifyContent: 'between', alignItems: 'center', padding: '1rem 2rem' },
      children: [],
    },
    {
      id: uuid(),
      type: 'hero' as any,
      name: 'Hero Section',
      props: { title: 'Enterprise Software Made Simple', subtitle: 'Build faster, deploy smarter' },
      styles: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '6rem 2rem',
        backgroundColor: '#0f172a',
        color: '#ffffff',
        minHeight: '600px',
      },
      children: [],
    },
  ];
}

function generateStartupLanding(): DesignNode[] {
  return [
    {
      id: uuid(),
      type: 'navbar' as any,
      name: 'Navbar',
      props: {},
      styles: { display: 'flex', padding: '1.5rem 2rem', backgroundColor: '#ff6b35' },
      children: [],
    },
    {
      id: uuid(),
      type: 'section' as any,
      name: 'Hero',
      props: {},
      styles: {
        padding: '4rem 2rem',
        backgroundColor: '#ff6b35',
        color: '#ffffff',
        minHeight: '500px',
      },
      children: [],
    },
  ];
}

function generateMinimalLanding(): DesignNode[] {
  return [
    {
      id: uuid(),
      type: 'container' as any,
      name: 'Minimal Header',
      props: {},
      styles: { padding: '2rem', backgroundColor: '#ffffff' },
      children: [],
    },
  ];
}

function generateLuxuryLanding(): DesignNode[] {
  return [
    {
      id: uuid(),
      type: 'section' as any,
      name: 'Luxury Hero',
      props: {},
      styles: {
        padding: '8rem 2rem',
        backgroundColor: '#1a1a1a',
        color: '#ffffff',
        minHeight: '700px',
      },
      children: [],
    },
  ];
}

function generateFashionStore(): DesignNode[] {
  return [
    {
      id: uuid(),
      type: 'navbar' as any,
      name: 'Fashion Navbar',
      props: { items: ['New Arrivals', 'Collections', 'Sale', 'About'] },
      styles: { display: 'flex', justifyContent: 'between', padding: '1rem 2rem' },
      children: [],
    },
  ];
}

function generateElectronicsStore(): DesignNode[] {
  return [
    {
      id: uuid(),
      type: 'navbar' as any,
      name: 'Electronics Navbar',
      props: { items: ['Products', 'Categories', 'Deals', 'Support'] },
      styles: { display: 'flex', justifyContent: 'between', padding: '1rem 2rem' },
      children: [],
    },
  ];
}

function generateCreativePortfolio(): DesignNode[] {
  return [
    {
      id: uuid(),
      type: 'hero' as any,
      name: 'Portfolio Hero',
      props: {},
      styles: {
        padding: '4rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      },
      children: [],
    },
  ];
}

function generateMagazineBlog(): DesignNode[] {
  return [
    {
      id: uuid(),
      type: 'section' as any,
      name: 'Featured Articles',
      props: {},
      styles: { display: 'grid', padding: '2rem', gap: '2rem' },
      children: [],
    },
  ];
}

export class DatasetManager {
  private datasets: Map<string, Dataset> = new Map();

  constructor() {
    // Initialize with default datasets
    Object.values(DEFAULT_DATASETS).forEach(ds => {
      this.datasets.set(ds.id, ds);
    });
  }

  getDatasets(): Dataset[] {
    return Array.from(this.datasets.values());
  }

  getDataset(id: string): Dataset | undefined {
    return this.datasets.get(id);
  }

  createDataset(name: string, description: string): Dataset {
    const dataset: Dataset = {
      id: uuid(),
      name,
      description,
      examples: [],
      version: '1.0.0',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.datasets.set(dataset.id, dataset);
    return dataset;
  }

  addExample(datasetId: string, example: TrainingExample): void {
    const dataset = this.datasets.get(datasetId);
    if (dataset) {
      dataset.examples.push(example);
      dataset.updatedAt = new Date().toISOString();
    }
  }

  removeExample(datasetId: string, exampleId: string): void {
    const dataset = this.datasets.get(datasetId);
    if (dataset) {
      dataset.examples = dataset.examples.filter(e => e.id !== exampleId);
      dataset.updatedAt = new Date().toISOString();
    }
  }

  getDatasetStats(datasetId: string) {
    const dataset = this.datasets.get(datasetId);
    if (!dataset) return null;

    const categories = new Map<string, number>();
    const difficulties = new Map<string, number>();

    dataset.examples.forEach(ex => {
      categories.set(ex.category, (categories.get(ex.category) || 0) + 1);
      difficulties.set(ex.difficulty, (difficulties.get(ex.difficulty) || 0) + 1);
    });

    return {
      totalExamples: dataset.examples.length,
      categories: Object.fromEntries(categories),
      difficulties: Object.fromEntries(difficulties),
      tags: Array.from(new Set(dataset.examples.flatMap(e => e.tags))),
    };
  }

  exportDataset(datasetId: string): string {
    const dataset = this.datasets.get(datasetId);
    if (!dataset) return '';
    return JSON.stringify(dataset, null, 2);
  }

  importDataset(jsonData: string): Dataset {
    const dataset = JSON.parse(jsonData) as Dataset;
    this.datasets.set(dataset.id, dataset);
    return dataset;
  }
}

export const datasetManager = new DatasetManager();
