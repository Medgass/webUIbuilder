import React, { useState, useEffect } from 'react';
import { Heart, Download, Share2, Trash2, Plus } from 'lucide-react';
import { useBuilderStore } from '../../store/builderStore';

export interface SavedDesign {
  id: string;
  name: string;
  thumbnail: string;
  timestamp: number;
  nodes: any[];
  isFavorite: boolean;
  category: string;
}

interface PresetsManagerProps {
  onLoadPreset: (nodes: any[]) => void;
}

export const PresetsManager: React.FC<PresetsManagerProps> = ({ onLoadPreset }) => {
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [filter, setFilter] = useState<'all' | 'favorites'>('all');
  const { project } = useBuilderStore();

  // Load saved designs from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('ai-builder-presets');
    if (saved) {
      try {
        setSavedDesigns(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load presets:', e);
      }
    }
  }, []);

  // Save a design
  const handleSaveDesign = () => {
    const page = useBuilderStore.getState().getCurrentPage();
    if (!page) return;

    const newDesign: SavedDesign = {
      id: Date.now().toString(),
      name: `Design ${savedDesigns.length + 1}`,
      thumbnail: '🎨',
      timestamp: Date.now(),
      nodes: page.nodes,
      isFavorite: false,
      category: 'custom',
    };

    const updated = [...savedDesigns, newDesign];
    setSavedDesigns(updated);
    localStorage.setItem('ai-builder-presets', JSON.stringify(updated));
  };

  // Toggle favorite
  const toggleFavorite = (id: string) => {
    const updated = savedDesigns.map((d) =>
      d.id === id ? { ...d, isFavorite: !d.isFavorite } : d
    );
    setSavedDesigns(updated);
    localStorage.setItem('ai-builder-presets', JSON.stringify(updated));
  };

  // Delete preset
  const deletePreset = (id: string) => {
    const updated = savedDesigns.filter((d) => d.id !== id);
    setSavedDesigns(updated);
    localStorage.setItem('ai-builder-presets', JSON.stringify(updated));
  };

  // Load preset
  const loadPreset = (design: SavedDesign) => {
    onLoadPreset(design.nodes);
  };

  const filtered =
    filter === 'favorites'
      ? savedDesigns.filter((d) => d.isFavorite)
      : savedDesigns;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900">Design Library</h3>
          <button
            onClick={handleSaveDesign}
            className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
            title="Save current design"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs text-gray-500">Save and manage your favorite designs</p>
      </div>

      {/* Filters */}
      <div className="border-b border-gray-200 p-3 flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded text-xs font-medium transition ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All ({savedDesigns.length})
        </button>
        <button
          onClick={() => setFilter('favorites')}
          className={`px-3 py-1 rounded text-xs font-medium transition flex items-center gap-1 ${
            filter === 'favorites'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Heart className="h-3 w-3" />
          Favorites ({savedDesigns.filter((d) => d.isFavorite).length})
        </button>
      </div>

      {/* Designs Grid */}
      <div className="flex-1 overflow-y-auto p-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-sm text-gray-500 mb-3">
              {filter === 'favorites'
                ? 'No favorite designs yet'
                : 'No saved designs yet'}
            </p>
            <button
              onClick={handleSaveDesign}
              className="text-xs font-medium text-blue-600 hover:text-blue-700"
            >
              Save your first design →
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((design) => (
              <div
                key={design.id}
                className="p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">{design.name}</h4>
                    <p className="text-xs text-gray-500">
                      {new Date(design.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleFavorite(design.id)}
                    className="p-1 rounded hover:bg-red-100 transition"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        design.isFavorite
                          ? 'fill-red-500 text-red-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => loadPreset(design)}
                    className="flex-1 px-2 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded hover:bg-blue-100 transition flex items-center justify-center gap-1"
                  >
                    <Download className="h-3 w-3" />
                    Load
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(JSON.stringify(design.nodes));
                    }}
                    className="flex-1 px-2 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded hover:bg-gray-200 transition flex items-center justify-center gap-1"
                  >
                    <Share2 className="h-3 w-3" />
                    Copy
                  </button>
                  <button
                    onClick={() => deletePreset(design.id)}
                    className="px-2 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded hover:bg-red-100 transition"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Tip */}
      <div className="border-t border-gray-200 bg-gray-50 p-3">
        <p className="text-xs text-gray-600">
          💡 Designs are saved locally in your browser
        </p>
      </div>
    </div>
  );
};
