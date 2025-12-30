import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader, AlertCircle } from 'lucide-react';
import { useBuilderStore } from '../../store/builderStore';
import { llmService, GenerationOptions } from '../../lib/llm';
import { DesignNode } from '../../types/design';

interface AIPanelProps {
  onSettingsClick?: () => void;
}

export const AIPanel: React.FC<AIPanelProps> = ({ onSettingsClick }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<GenerationOptions['style']>('modern');
  const [selectedMood, setSelectedMood] = useState<GenerationOptions['mood']>('professional');

  const { addNode, setGenerating } = useBuilderStore();

  const quickPrompts = [
    { text: 'Create a modern landing page', icon: '🚀' },
    { text: 'Design an e-commerce store', icon: '🛍️' },
    { text: 'Build a portfolio website', icon: '🎨' },
    { text: 'Make a blog homepage', icon: '📝' },
    { text: 'Create a SaaS landing page', icon: '💻' },
    { text: 'Design a restaurant menu', icon: '🍽️' },
  ];

  const styles: Array<GenerationOptions['style']> = [
    'modern',
    'classic',
    'minimal',
    'colorful',
    'gradient',
  ];

  const moods: Array<GenerationOptions['mood']> = [
    'professional',
    'playful',
    'elegant',
    'energetic',
    'minimalist',
  ];

  const handleGenerate = async (text: string = prompt) => {
    if (!text.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setLoading(true);
    setError('');
    setGenerating(true);

    try {
      const result = await llmService.generateDesign(text, {
        style: selectedStyle,
        mood: selectedMood,
        includeAnimations: true,
        responsiveDesign: true,
      });

      if (result.nodes && result.nodes.length > 0) {
        const page = useBuilderStore.getState().getCurrentPage();
        if (page) {
          result.nodes.forEach((node: DesignNode) => {
            // nodes from AI might not have type correctly typed, so cast it
            addNode(node as any, page.id);
          });
        }
        setPrompt('');
      } else {
        setError('No design generated. Try a different prompt.');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Generation failed';
      setError(message);
      console.error('Generation error:', err);
    } finally {
      setLoading(false);
      setGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <h3 className="font-semibold text-gray-900">AI Designer</h3>
        </div>
        <p className="text-xs text-gray-500">Describe your design and AI will create it</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Main Prompt Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            What do you want to design?
          </label>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Create a modern SaaS landing page with hero section..."
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
            />
            <button
              onClick={() => handleGenerate()}
              disabled={loading || !prompt.trim()}
              className="absolute bottom-2 right-2 p-1 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader className="h-4 w-4 animate-spin" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Style Selection */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Style: <span className="text-blue-600 capitalize">{selectedStyle}</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {styles.map((style) => (
              <button
                key={style}
                onClick={() => setSelectedStyle(style)}
                className={`px-2 py-1.5 rounded text-xs font-medium transition capitalize ${
                  selectedStyle === style
                    ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Mood Selection */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Mood: <span className="text-purple-600 capitalize">{selectedMood}</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {moods.map((mood) => (
              <button
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={`px-2 py-1.5 rounded text-xs font-medium transition capitalize ${
                  selectedMood === mood
                    ? 'bg-purple-600 text-white ring-2 ring-purple-300'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-xs text-red-700 flex gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Error</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Quick Prompts */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Quick Start
          </label>
          <div className="space-y-2">
            {quickPrompts.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleGenerate(q.text)}
                disabled={loading}
                className="w-full text-left p-2.5 rounded-lg bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 transition disabled:opacity-50"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{q.icon}</span>
                  <span className="text-xs font-medium text-gray-700">{q.text}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* AI Status */}
        {loading && (
          <div className="rounded-lg bg-blue-50 p-3 text-xs text-blue-700">
            <div className="flex items-center gap-2">
              <Loader className="h-4 w-4 animate-spin" />
              <span>Generating your design...</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 bg-gray-50 p-3">
        <button
          onClick={onSettingsClick}
          className="w-full px-3 py-2 text-xs font-medium text-blue-600 hover:text-blue-700 rounded hover:bg-blue-50 transition"
        >
          ⚙️ Configure AI Model
        </button>
      </div>
    </div>
  );
};
