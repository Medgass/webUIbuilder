import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onCreateDesign: (prompt: string) => void;
  onSelectTemplate: (templateName: string) => void;
}

export function WelcomeScreen({ onCreateDesign, onSelectTemplate }: WelcomeScreenProps) {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const templates = [
    { name: 'Onboarding flow', id: 'onboarding' },
    { name: 'Data dashboard', id: 'dashboard' },
    { name: 'Gradient gallery', id: 'gradient' },
  ];

  const handleCreate = () => {
    if (prompt.trim()) {
      setIsLoading(true);
      // Simulate processing before moving to next screen
      setTimeout(() => {
        onCreateDesign(prompt);
        setIsLoading(false);
      }, 500);
    }
  };

  const handleTemplate = (templateId: string) => {
    setIsLoading(true);
    setTimeout(() => {
      onSelectTemplate(templateId);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="w-full max-w-2xl">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Design Studio
          </h1>
          <p className="text-xl text-gray-600">
            Create polished designs and visual assets in minutes—no coding required.
          </p>
        </div>

        {/* Input Box */}
        <div className="mb-8">
          <div className="relative flex items-center gap-3 bg-white rounded-full shadow-lg p-4 pl-6">
            <input
              type="text"
              placeholder="What do you want to design?"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
              className="flex-1 outline-none text-gray-700 placeholder-gray-400 text-lg bg-transparent"
            />
            <button
              onClick={handleCreate}
              disabled={!prompt.trim()}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Template Quick Actions */}
        <div className="text-center">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => handleTemplate(template.id)}
                disabled={isLoading}
                className="px-8 py-3 rounded-full border-2 border-gray-300 text-gray-700 font-medium hover:border-blue-500 hover:text-blue-600 transition-all hover:shadow-md disabled:opacity-50"
              >
                {template.name}
              </button>
            ))}
          </div>

          {/* Features Highlight */}
          <div className="grid grid-cols-3 gap-6 mt-16">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-600 font-bold">⚡</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Fast</h3>
              <p className="text-sm text-gray-600">Create designs in minutes</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-green-600 font-bold">✨</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Easy</h3>
              <p className="text-sm text-gray-600">No coding required</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-purple-600 font-bold">🎨</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Polished</h3>
              <p className="text-sm text-gray-600">Professional results</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
