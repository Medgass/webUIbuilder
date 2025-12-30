import { useState, useEffect } from 'react';
import { RotateCcw, Eye, Code, Database, Target, Palette, Layers, Zap } from 'lucide-react';
import { searchTemplates, analyzePrompt, generateEnrichedDescription } from '../../lib/template-search';

interface GenerationScreenProps {
  prompt: string;
  onComplete: (designCode: string) => void;
  onBack: () => void;
}

export function GenerationScreen({ prompt, onComplete, onBack }: GenerationScreenProps) {
  const [isGenerating, setIsGenerating] = useState(true);
  const [progress, setProgress] = useState(0);
  const [generatedCode, setGeneratedCode] = useState('');
  const [foundTemplates, setFoundTemplates] = useState<any[]>([]);
  const [promptAnalysis, setPromptAnalysis] = useState<any>(null);

  useEffect(() => {
    // Analyse avancée du prompt
    const analysis = analyzePrompt(prompt);
    setPromptAnalysis(analysis);
    console.log('🎯 Analyse complète du prompt:', analysis);
    
    // Search for matching templates from database
    const matchedTemplates = searchTemplates(prompt);
    setFoundTemplates(matchedTemplates);

    // Simulate template search and generation
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 90) {
          clearInterval(interval);
          return 90;
        }
        return p + Math.random() * 30;
      });
    }, 800);

    // Simulate generation completion
    const timeout = setTimeout(() => {
      const mockCode = generateMockReactCode(prompt);
      setGeneratedCode(mockCode);
      setProgress(100);
      setIsGenerating(false);
      
      // Auto-complete after showing 100%
      setTimeout(() => {
        onComplete(mockCode);
      }, 1500);
    }, 4000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [prompt, onComplete]);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Navigation */}
      <div className="border-b border-gray-200 bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RotateCcw size={20} className="text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">AI Design Studio</h1>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
            Generating
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Eye size={20} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Code size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-80 border-r border-gray-200 bg-white p-6 flex flex-col overflow-y-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="text-sm font-medium text-gray-700">your_username</span>
          </div>

          <div className="flex-1 space-y-6">
            {/* Analyse du Prompt */}
            {promptAnalysis && (
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Target size={16} className="text-purple-600" />
                  <span className="text-sm font-semibold text-purple-900">Analyse du Prompt</span>
                </div>
                
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="text-gray-500 mb-1">Catégorie détectée:</div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-purple-600 text-white rounded font-medium">
                        {promptAnalysis.category}
                      </span>
                      <span className="text-purple-600 font-medium">
                        {Math.round(promptAnalysis.confidence * 100)}% confiance
                      </span>
                    </div>
                  </div>
                  
                  {promptAnalysis.style && (
                    <div>
                      <div className="flex items-center gap-1 text-gray-500 mb-1">
                        <Palette size={12} />
                        <span>Style:</span>
                      </div>
                      <span className="px-2 py-1 bg-pink-100 text-pink-700 rounded font-medium">
                        {promptAnalysis.style}
                      </span>
                    </div>
                  )}
                  
                  {promptAnalysis.colors && promptAnalysis.colors.length > 0 && (
                    <div>
                      <div className="text-gray-500 mb-1">Couleurs:</div>
                      <div className="flex flex-wrap gap-1">
                        {promptAnalysis.colors.map((color: string) => (
                          <span key={color} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                            {color}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {promptAnalysis.framework && (
                    <div>
                      <div className="flex items-center gap-1 text-gray-500 mb-1">
                        <Code size={12} />
                        <span>Framework:</span>
                      </div>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded font-medium">
                        {promptAnalysis.framework}
                      </span>
                    </div>
                  )}
                  
                  {promptAnalysis.features && promptAnalysis.features.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1 text-gray-500 mb-1">
                        <Zap size={12} />
                        <span>Fonctionnalités:</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {promptAnalysis.features.slice(0, 4).map((feature: string) => (
                          <span key={feature} className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <div className="text-gray-500 mb-1">Complexité:</div>
                    <span className={`px-2 py-1 rounded font-medium ${
                      promptAnalysis.complexity === 'simple' ? 'bg-green-100 text-green-700' :
                      promptAnalysis.complexity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {promptAnalysis.complexity}
                    </span>
                  </div>
                  
                  <div>
                    <div className="text-gray-500 mb-1">Objectif:</div>
                    <p className="text-gray-700">{promptAnalysis.purpose}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
              Generation Status
            </div>
            <div className="text-sm text-gray-600 mb-4">
              {isGenerating ? 'Searching templates...' : 'Design ready!'}
            </div>

            {/* Progress indicators */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${progress > 0 ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="text-xs text-gray-600">Analyzing request</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${progress > 40 ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="text-xs text-gray-600">Searching templates</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${progress > 70 ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="text-xs text-gray-600">Generating React code</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${progress >= 90 ? 'bg-green-500' : 'bg-gray-300'}`} />
                <span className="text-xs text-gray-600">Finalizing design</span>
              </div>
            </div>

            {/* Found Templates */}
            {foundTemplates.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Database size={14} className="text-blue-600" />
                  <span className="text-xs font-medium text-blue-900">
                    {foundTemplates.length} Templates trouvés
                  </span>
                </div>
                <div className="space-y-1">
                  {foundTemplates.slice(0, 3).map((template) => (
                    <div key={template.id} className="text-xs text-blue-700 pl-2 border-l-2 border-blue-400">
                      {template.name}
                      <span className="text-gray-500 text-xs ml-1">({template.source})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 pt-4 mt-4">
            <p className="text-xs text-gray-500">
              Prompt: {prompt.substring(0, 100)}
              {prompt.length > 100 ? '...' : ''}
            </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-12 bg-gradient-to-br from-gray-50 to-gray-100">
          {isGenerating ? (
            <div className="text-center max-w-md">
              <div className="mb-8">
                <div className="w-24 h-24 mx-auto rounded-2xl bg-white shadow-lg flex items-center justify-center mb-6 animate-pulse">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg animate-spin opacity-50" />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-2">Generating Your Design</h2>
              <p className="text-gray-600 mb-8">
                Creating a custom React website based on your description...
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-gray-500 mt-3">{Math.round(progress)}% complete</p>

              {/* Placeholder Boxes */}
              <div className="mt-12 grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-24 bg-white rounded-lg border-2 border-dashed border-gray-300 animate-pulse"
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-500 flex items-center justify-center mb-6 animate-bounce">
                <span className="text-2xl">✓</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Design Ready!</h2>
              <p className="text-gray-600">Your React website is being loaded...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper function to generate mock React code
function generateMockReactCode(prompt: string): string {
  const isEcommerce = prompt.toLowerCase().includes('shop') || prompt.toLowerCase().includes('ecommerce');
  const isDashboard = prompt.toLowerCase().includes('dashboard') || prompt.toLowerCase().includes('analytics');

  if (isEcommerce) {
    return `
export default function EcommerceSite() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Store</h1>
        <button className="bg-blue-600 px-4 py-2 rounded">Cart</button>
      </nav>
      <section className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Welcome to Our Store</h2>
        <p className="text-xl mb-8">${prompt}</p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded font-bold hover:bg-gray-100">Shop Now</button>
      </section>
      <section className="grid grid-cols-3 gap-6 p-12">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="border rounded-lg p-4 hover:shadow-lg transition">
            <div className="h-48 bg-gray-200 rounded mb-4"></div>
            <h3 className="font-bold">Product {i}</h3>
            <p className="text-gray-600">$99.99</p>
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded">Add to Cart</button>
          </div>
        ))}
      </section>
    </div>
  );
}
    `.trim();
  } else if (isDashboard) {
    return `
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gray-900 text-white p-4">
        <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
      </nav>
      <div className="p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">${prompt}</h2>
        <div className="grid grid-cols-4 gap-6 mb-8">
          {['Users', 'Revenue', 'Orders', 'Growth'].map(stat => (
            <div key={stat} className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-600 text-sm font-medium">{stat}</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">1,234</p>
              <p className="text-green-600 text-sm mt-2">+12% from last month</p>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-bold text-lg mb-4">Performance Chart</h3>
          <div className="h-64 bg-gray-100 rounded flex items-end justify-around">
            {[40, 60, 45, 80, 55, 70].map((h, i) => (
              <div key={i} className="bg-blue-500 rounded" style={{width: '10%', height: h + '%'}}></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
    `.trim();
  } else {
    return `
export default function Website() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b border-gray-200 p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">My Site</h1>
        <div className="space-x-4">
          <button className="text-gray-600 hover:text-gray-900">Home</button>
          <button className="text-gray-600 hover:text-gray-900">About</button>
          <button className="text-gray-600 hover:text-gray-900">Contact</button>
        </div>
      </nav>
      <section className="bg-gradient-to-br from-blue-500 to-purple-600 text-white py-32 text-center">
        <h2 className="text-5xl font-bold mb-4">${prompt}</h2>
        <p className="text-xl mb-8 opacity-90">Create amazing web experiences</p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100">Get Started</button>
      </section>
      <section className="py-16 px-8">
        <div className="grid grid-cols-3 gap-8">
          {['Feature 1', 'Feature 2', 'Feature 3'].map(feature => (
            <div key={feature} className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⭐</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{feature}</h3>
              <p className="text-gray-600">Build amazing things with our platform</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
    `.trim();
  }
}
