import React, { useState } from 'react';
import { ChevronDown, Download, Filter, Grid, Search } from 'lucide-react';
import { MobileTemplate, MOBILE_TEMPLATES_LIBRARY, MobileTemplatesManager, getMobileTemplatesStats } from '../../lib/mobile-templates';

export const MobileTemplatesPanel: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedTemplate, setExpandedTemplate] = useState<string | null>(null);

  const manager = MobileTemplatesManager;

  // Filter templates
  const filteredTemplates = MOBILE_TEMPLATES_LIBRARY.filter((template) => {
    const categoryMatch =
      selectedCategory === 'all' || template.category === selectedCategory;
    const platformMatch =
      selectedPlatform === 'all' || template.platform === selectedPlatform;
    const searchMatch =
      searchTerm === '' ||
      template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    return categoryMatch && platformMatch && searchMatch;
  });

  const categories = Array.from(
    new Set(MOBILE_TEMPLATES_LIBRARY.map((t) => t.category))
  );
  const platforms = Array.from(
    new Set(MOBILE_TEMPLATES_LIBRARY.map((t) => t.platform))
  );

  const stats = getMobileTemplatesStats();

  return (
    <div className="w-full h-full bg-gray-900 text-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-700 p-4">
        <h2 className="text-lg font-bold mb-4">📱 Mobile Templates</h2>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mb-4 text-xs">
          <div className="bg-gray-800 p-2 rounded">
            <div className="font-bold text-blue-400">{stats.totalTemplates}</div>
            <div className="text-gray-400">Templates</div>
          </div>
          <div className="bg-gray-800 p-2 rounded">
            <div className="font-bold text-green-400">{stats.totalScreens}</div>
            <div className="text-gray-400">Screens</div>
          </div>
          <div className="bg-gray-800 p-2 rounded">
            <div className="font-bold text-purple-400">
              {Object.keys(stats.byCategory).length}
            </div>
            <div className="text-gray-400">Categories</div>
          </div>
          <div className="bg-gray-800 p-2 rounded">
            <div className="font-bold text-orange-400">
              {Math.round(stats.avgComponentsPerTemplate)}
            </div>
            <div className="text-gray-400">Avg Components</div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-gray-800 rounded border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Filters */}
        <div className="space-y-2">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-1.5 bg-gray-800 rounded border border-gray-700 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Categories ({categories.length})</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)} (
                  {stats.byCategory[cat]})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Platform</label>
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="w-full px-3 py-1.5 bg-gray-800 rounded border border-gray-700 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Platforms ({platforms.length})</option>
              {platforms.map((plat) => (
                <option key={plat} value={plat}>
                  {plat.toUpperCase()} ({stats.byPlatform[plat]})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Templates List */}
      <div className="flex-1 overflow-y-auto">
        {filteredTemplates.length === 0 ? (
          <div className="p-4 text-center text-gray-400">
            <Grid className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No templates found</p>
          </div>
        ) : (
          <div className="p-4 space-y-2">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="bg-gray-800 rounded border border-gray-700 hover:border-blue-500 transition-colors overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedTemplate(
                      expandedTemplate === template.id ? null : template.id
                    )
                  }
                  className="w-full p-3 flex items-start gap-3 hover:bg-gray-700 transition-colors"
                >
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-sm text-white mb-1">
                      {template.name}
                    </h3>
                    <div className="flex flex-wrap gap-1 mb-2">
                      <span className="text-xs px-2 py-0.5 rounded bg-blue-900 text-blue-200">
                        {template.platform}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-purple-900 text-purple-200">
                        {template.category}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-orange-900 text-orange-200">
                        {template.difficulty}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mb-2">
                      {template.description}
                    </p>
                    <div className="text-xs text-gray-500">
                      {template.screens} screens • {template.components.length}{' '}
                      components
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform flex-shrink-0 mt-1 ${
                      expandedTemplate === template.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Expanded Details */}
                {expandedTemplate === template.id && (
                  <div className="border-t border-gray-700 p-3 bg-gray-700 bg-opacity-30 space-y-3">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-300 mb-2">
                        Components
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {template.components.map((comp) => (
                          <span
                            key={comp}
                            className="text-xs px-2 py-1 rounded bg-gray-800 text-gray-300 border border-gray-600"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-gray-300 mb-2">
                        Color Palette
                      </h4>
                      <div className="flex gap-2">
                        {template.colors.map((color) => (
                          <div
                            key={color}
                            className="w-8 h-8 rounded border border-gray-600 flex items-center justify-center"
                            style={{ backgroundColor: color }}
                            title={color}
                          >
                            <span className="text-xs text-gray-500 text-center">
                              {color.substring(1, 4)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-gray-300 mb-2">
                        Tags
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {template.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-1.5 py-0.5 rounded bg-gray-800 text-gray-300 border border-gray-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {template.url && (
                      <a
                        href={template.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 w-full px-3 py-2 rounded bg-blue-600 hover:bg-blue-700 text-sm text-white font-medium transition-colors mt-2"
                      >
                        <Download className="w-4 h-4" />
                        Download from ui4free.com
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Stats */}
      <div className="border-t border-gray-700 p-3 bg-gray-800 bg-opacity-50 text-xs text-gray-500 text-center">
        Showing {filteredTemplates.length} of {MOBILE_TEMPLATES_LIBRARY.length}{' '}
        templates
      </div>
    </div>
  );
};

export default MobileTemplatesPanel;
