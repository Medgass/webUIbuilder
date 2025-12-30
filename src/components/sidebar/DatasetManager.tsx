import React, { useState } from 'react';
import { Upload, Plus, Trash2, Download, Eye } from 'lucide-react';
import { datasetManager, TrainingExample } from '../../lib/dataset';

export const DatasetManager: React.FC = () => {
  const [datasets, setDatasets] = useState(datasetManager.getDatasets());
  const [expandedDataset, setExpandedDataset] = useState<string | null>(null);
  const [showAddExample, setShowAddExample] = useState<string | null>(null);
  const [newExample, setNewExample] = useState({
    prompt: '',
    category: 'landing',
    tags: '',
    difficulty: 'medium' as const,
  });

  const handleAddExample = (datasetId: string) => {
    if (!newExample.prompt.trim()) {
      alert('Please enter a prompt');
      return;
    }

    const example: TrainingExample = {
      id: `ex-${Date.now()}`,
      prompt: newExample.prompt,
      design: [],
      category: newExample.category,
      tags: newExample.tags.split(',').map(t => t.trim()).filter(t => t),
      difficulty: newExample.difficulty,
      createdAt: new Date().toISOString(),
    };

    datasetManager.addExample(datasetId, example);
    setDatasets(datasetManager.getDatasets());
    setNewExample({ prompt: '', category: 'landing', tags: '', difficulty: 'medium' });
    setShowAddExample(null);
  };

  const handleRemoveExample = (datasetId: string, exampleId: string) => {
    if (confirm('Remove this training example?')) {
      datasetManager.removeExample(datasetId, exampleId);
      setDatasets(datasetManager.getDatasets());
    }
  };

  const handleExportDataset = (datasetId: string) => {
    const json = datasetManager.exportDataset(datasetId);
    const blob = new Blob([json], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dataset-${datasetId}.json`;
    a.click();
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-green-600 to-emerald-600">
            <Upload className="h-5 w-5 text-white" />
          </div>
          <h3 className="font-semibold text-gray-900">Dataset Management</h3>
        </div>
        <p className="text-xs text-gray-500">Create and manage training datasets</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {datasets.map(dataset => {
          const stats = datasetManager.getDatasetStats(dataset.id);
          const isExpanded = expandedDataset === dataset.id;

          return (
            <div
              key={dataset.id}
              className="rounded-lg border border-gray-200 bg-white overflow-hidden"
            >
              {/* Dataset Header */}
              <button
                onClick={() => setExpandedDataset(isExpanded ? null : dataset.id)}
                className="w-full text-left p-3 hover:bg-gray-50 transition flex items-start justify-between"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{dataset.name}</h4>
                  <p className="text-xs text-gray-600 mt-0.5">{dataset.description}</p>
                  {stats && (
                    <div className="flex items-center gap-2 mt-2">
                      <span className="inline-block px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-xs font-medium">
                        {stats.totalExamples} examples
                      </span>
                      <span className="text-xs text-gray-500">
                        v{dataset.version}
                      </span>
                    </div>
                  )}
                </div>
                <div className="text-gray-400">
                  {isExpanded ? '▼' : '▶'}
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="border-t border-gray-200 p-3 space-y-3 bg-gray-50">
                  {/* Stats */}
                  {stats && (
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="p-2 bg-white rounded border border-gray-200">
                        <p className="text-gray-600">Total</p>
                        <p className="font-bold text-gray-900">{stats.totalExamples}</p>
                      </div>
                      <div className="p-2 bg-white rounded border border-gray-200">
                        <p className="text-gray-600">Categories</p>
                        <p className="font-bold text-gray-900">{Object.keys(stats.categories).length}</p>
                      </div>
                      <div className="p-2 bg-white rounded border border-gray-200">
                        <p className="text-gray-600">Tags</p>
                        <p className="font-bold text-gray-900">{stats.tags.length}</p>
                      </div>
                    </div>
                  )}

                  {/* Examples List */}
                  <div className="space-y-2">
                    <h5 className="text-xs font-semibold text-gray-700">Examples</h5>
                    <div className="space-y-1 max-h-48 overflow-y-auto">
                      {dataset.examples.map(example => (
                        <div
                          key={example.id}
                          className="p-2 bg-white rounded border border-gray-200 flex items-start justify-between gap-2"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-gray-900 line-clamp-2">{example.prompt}</p>
                            <div className="flex gap-1 mt-1">
                              <span className="inline-block px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs">
                                {example.difficulty}
                              </span>
                              <span className="inline-block px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs">
                                {example.category}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleRemoveExample(dataset.id, example.id)}
                            className="p-1 hover:bg-red-100 text-red-600 rounded transition"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add Example Section */}
                  {showAddExample === dataset.id ? (
                    <div className="space-y-2 p-3 bg-white rounded border border-gray-200">
                      <h5 className="text-xs font-semibold text-gray-700">Add Example</h5>
                      
                      <textarea
                        value={newExample.prompt}
                        onChange={(e) => setNewExample({ ...newExample, prompt: e.target.value })}
                        placeholder="Enter design prompt..."
                        rows={2}
                        className="w-full rounded border border-gray-300 px-2 py-1.5 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                      />

                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={newExample.category}
                          onChange={(e) => setNewExample({ ...newExample, category: e.target.value })}
                          className="rounded border border-gray-300 px-2 py-1.5 text-xs"
                        >
                          <option>landing</option>
                          <option>ecommerce</option>
                          <option>portfolio</option>
                          <option>blog</option>
                          <option>dashboard</option>
                        </select>

                        <select
                          value={newExample.difficulty}
                          onChange={(e) => setNewExample({ ...newExample, difficulty: e.target.value as any })}
                          className="rounded border border-gray-300 px-2 py-1.5 text-xs"
                        >
                          <option>easy</option>
                          <option>medium</option>
                          <option>hard</option>
                        </select>
                      </div>

                      <input
                        type="text"
                        value={newExample.tags}
                        onChange={(e) => setNewExample({ ...newExample, tags: e.target.value })}
                        placeholder="Tags (comma separated)"
                        className="w-full rounded border border-gray-300 px-2 py-1.5 text-xs focus:border-blue-500"
                      />

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAddExample(dataset.id)}
                          className="flex-1 py-1.5 px-2 rounded text-xs font-medium bg-blue-600 text-white hover:bg-blue-700 transition"
                        >
                          Add Example
                        </button>
                        <button
                          onClick={() => {
                            setShowAddExample(null);
                            setNewExample({ prompt: '', category: 'landing', tags: '', difficulty: 'medium' });
                          }}
                          className="flex-1 py-1.5 px-2 rounded text-xs font-medium bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowAddExample(dataset.id)}
                      className="w-full py-1.5 px-2 rounded text-xs font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition flex items-center justify-center gap-1"
                    >
                      <Plus className="h-3 w-3" />
                      Add Example
                    </button>
                  )}

                  {/* Export Button */}
                  <button
                    onClick={() => handleExportDataset(dataset.id)}
                    className="w-full py-1.5 px-2 rounded text-xs font-medium bg-green-100 text-green-700 hover:bg-green-200 transition flex items-center justify-center gap-1"
                  >
                    <Download className="h-3 w-3" />
                    Export Dataset
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
