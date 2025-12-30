import React, { useState } from 'react';
import { Sparkles, Grid3X3, Copy } from 'lucide-react';
import { DesignNode } from '../../types/design';

export interface Template {
  id: string;
  name: string;
  category: 'landing' | 'portfolio' | 'shop' | 'blog' | 'dashboard' | 'restaurant';
  description: string;
  preview: string;
  nodes: DesignNode[];
  tags: string[];
}

interface TemplateGalleryProps {
  onSelectTemplate: (nodes: DesignNode[]) => void;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ onSelectTemplate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: 'landing', label: 'Landing Pages', icon: '🚀' },
    { id: 'portfolio', label: 'Portfolio', icon: '🎨' },
    { id: 'shop', label: 'E-Commerce', icon: '🛍️' },
    { id: 'blog', label: 'Blog', icon: '📝' },
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'restaurant', label: 'Restaurant', icon: '🍽️' },
  ];

  const templates: Template[] = [
    // Landing Pages
    {
      id: 'landing-startup',
      name: 'Startup Landing',
      category: 'landing',
      description: 'Modern landing page for startups',
      preview: '🚀',
      tags: ['startup', 'modern', 'minimal'],
      nodes: [],
    },
    {
      id: 'landing-saas',
      name: 'SaaS Landing',
      category: 'landing',
      description: 'SaaS product landing page',
      preview: '💻',
      tags: ['saas', 'professional', 'modern'],
      nodes: [],
    },
    // Portfolio
    {
      id: 'portfolio-creative',
      name: 'Creative Portfolio',
      category: 'portfolio',
      description: 'Showcase creative work',
      preview: '🎨',
      tags: ['creative', 'portfolio', 'gallery'],
      nodes: [],
    },
    {
      id: 'portfolio-minimal',
      name: 'Minimal Portfolio',
      category: 'portfolio',
      description: 'Clean minimal portfolio',
      preview: '✨',
      tags: ['minimal', 'clean', 'professional'],
      nodes: [],
    },
    // E-Commerce
    {
      id: 'shop-fashion',
      name: 'Fashion Store',
      category: 'shop',
      description: 'Fashion e-commerce site',
      preview: '👗',
      tags: ['fashion', 'shop', 'modern'],
      nodes: [],
    },
    {
      id: 'shop-electronics',
      name: 'Electronics Store',
      category: 'shop',
      description: 'Electronics e-commerce',
      preview: '📱',
      tags: ['electronics', 'shop', 'tech'],
      nodes: [],
    },
    // Blog
    {
      id: 'blog-magazine',
      name: 'Magazine Blog',
      category: 'blog',
      description: 'Magazine-style blog',
      preview: '📰',
      tags: ['blog', 'magazine', 'content'],
      nodes: [],
    },
    {
      id: 'blog-minimal',
      name: 'Minimal Blog',
      category: 'blog',
      description: 'Minimal blog design',
      preview: '📖',
      tags: ['blog', 'minimal', 'clean'],
      nodes: [],
    },
    // Dashboard
    {
      id: 'dashboard-analytics',
      name: 'Analytics Dashboard',
      category: 'dashboard',
      description: 'Analytics and data dashboard',
      preview: '📊',
      tags: ['dashboard', 'analytics', 'data'],
      nodes: [],
    },
    {
      id: 'dashboard-admin',
      name: 'Admin Dashboard',
      category: 'dashboard',
      description: 'Admin control panel',
      preview: '⚙️',
      tags: ['dashboard', 'admin', 'management'],
      nodes: [],
    },
    // Restaurant
    {
      id: 'restaurant-modern',
      name: 'Modern Restaurant',
      category: 'restaurant',
      description: 'Modern restaurant website',
      preview: '🍽️',
      tags: ['restaurant', 'food', 'modern'],
      nodes: [],
    },
    {
      id: 'restaurant-elegant',
      name: 'Elegant Restaurant',
      category: 'restaurant',
      description: 'Elegant dining restaurant',
      preview: '🥘',
      tags: ['restaurant', 'food', 'elegant'],
      nodes: [],
    },
  ];

  const filtered =
    selectedCategory === null
      ? templates
      : templates.filter((t) => t.category === selectedCategory);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Grid3X3 className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">Templates</h3>
        </div>
        <p className="text-xs text-gray-500">Select a template to start designing</p>
      </div>

      {/* Categories */}
      <div className="border-b border-gray-200 p-3">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`mb-2 mr-2 inline-block px-3 py-1 rounded-full text-xs font-medium transition ${
            selectedCategory === null
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`mb-2 mr-2 inline-block px-3 py-1 rounded-full text-xs font-medium transition ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((template) => (
            <button
              key={template.id}
              onClick={() => onSelectTemplate(template.nodes)}
              className="rounded-lg border border-gray-200 p-3 hover:border-blue-500 hover:bg-blue-50 transition group"
            >
              <div className="text-3xl mb-2 text-center">{template.preview}</div>
              <h4 className="text-xs font-semibold text-gray-900 text-center mb-1">
                {template.name}
              </h4>
              <p className="text-xs text-gray-500 text-center mb-2">
                {template.description}
              </p>
              <div className="flex flex-wrap gap-1 justify-center mb-2">
                {template.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTemplate(template.nodes);
                }}
                className="w-full py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded hover:bg-blue-100 opacity-0 group-hover:opacity-100 transition"
              >
                <Copy className="h-3 w-3 inline mr-1" />
                Use Template
              </button>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
