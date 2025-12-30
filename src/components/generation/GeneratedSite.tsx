import { useState, useEffect, useRef } from 'react';
import { Download, Code, Copy, Edit2, Database, Brain } from 'lucide-react';
import { searchTemplates, analyzePrompt, generateEnrichedDescription } from '../../lib/template-search';

interface GeneratedSiteProps {
  code: string;
  prompt: string;
  onEdit: () => void;
  onBack: () => void;
}

export function GeneratedSite({ code, prompt, onEdit, onBack }: GeneratedSiteProps) {
  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [promptAnalysis, setPromptAnalysis] = useState<any>(null);

  useEffect(() => {
    // Analyse le prompt
    const analysis = analyzePrompt(prompt);
    setPromptAnalysis(analysis);
    
    if (iframeRef.current) {
      const iframe = iframeRef.current;
      const htmlContent = generateHTML(prompt, analysis);
      iframe.srcdoc = htmlContent;
    }
  }, [prompt]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([code], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'generated-component.jsx';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            ← Back
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Generated Website</h1>
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
            Complete
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Copy size={16} />
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Download size={16} />
            Download
          </button>
          <button
            onClick={() => setShowCode(!showCode)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Code size={16} />
            {showCode ? 'Hide' : 'Show'} Code
          </button>
          <button
            onClick={onEdit}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Edit2 size={16} />
            Edit
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Preview */}
        <div className="flex-1 overflow-auto bg-white">
          <iframe
            ref={iframeRef}
            title="preview"
            className="w-full h-full border-0"
            sandbox="allow-same-origin allow-scripts"
          />
        </div>

        {/* Code Panel */}
        {showCode && (
          <div className="w-1/3 border-l border-gray-200 bg-white p-6 overflow-auto flex flex-col">
            <h2 className="text-sm font-bold text-gray-900 mb-4">Generated React Code</h2>
            <div className="flex-1 bg-gray-900 rounded-lg p-4 overflow-auto font-mono text-sm text-gray-100">
              <pre>{code}</pre>
            </div>
            
            {/* AI Analysis Panel */}
            {promptAnalysis && (
              <div className="mt-4 p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                <div className="flex items-center gap-2 mb-3">
                  <Brain size={16} className="text-purple-600" />
                  <p className="font-semibold text-sm text-purple-900">Intelligence AI</p>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Catégorie:</span>
                    <span className="font-medium text-purple-700">{promptAnalysis.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Confiance:</span>
                    <span className="font-medium text-purple-700">
                      {Math.round(promptAnalysis.confidence * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Style:</span>
                    <span className="font-medium text-purple-700">{promptAnalysis.style}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Complexité:</span>
                    <span className={`font-medium px-2 py-0.5 rounded ${
                      promptAnalysis.complexity === 'simple' ? 'bg-green-100 text-green-700' :
                      promptAnalysis.complexity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {promptAnalysis.complexity}
                    </span>
                  </div>
                  {promptAnalysis.features.length > 0 && (
                    <div className="pt-2 border-t border-purple-200">
                      <span className="text-gray-600">Fonctionnalités:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {promptAnalysis.features.slice(0, 4).map((feature: string) => (
                          <span key={feature} className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="pt-2 border-t border-purple-200">
                    <span className="text-gray-600 block mb-1">Description:</span>
                    <p className="text-purple-700 font-medium">
                      {generateEnrichedDescription(promptAnalysis)}
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-800">
              <p className="font-medium mb-2">📝 Prompt:</p>
              <p className="mb-3">{prompt}</p>
              
              <div className="border-t border-blue-200 pt-2">
                <p className="font-medium mb-1 flex items-center gap-1">
                  <Database size={12} />
                  Templates Used:
                </p>
                <div className="space-y-1">
                  {searchTemplates(prompt).slice(0, 3).map((template) => (
                    <div key={template.id} className="text-xs bg-white px-2 py-1 rounded border border-blue-200">
                      <span className="font-medium">{template.name}</span>
                      <span className="text-gray-500 text-xs ml-1">({template.source})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Generate HTML based on user prompt with AI analysis
function generateHTML(prompt: string, analysis?: any): string {
  const lowerPrompt = prompt.toLowerCase();
  
  // Use AI analysis if available, otherwise fallback to keywords
  let category = 'landing';
  if (analysis) {
    category = analysis.category;
  } else {
    // Fallback logic
    const isShop = lowerPrompt.includes('shop') || lowerPrompt.includes('store') || lowerPrompt.includes('ecommerce') || lowerPrompt.includes('product') || lowerPrompt.includes('vendre');
    const isDashboard = lowerPrompt.includes('dashboard') || lowerPrompt.includes('analytics') || lowerPrompt.includes('statistique');
    const isPortfolio = lowerPrompt.includes('portfolio') || lowerPrompt.includes('travaux') || lowerPrompt.includes('projet');
    const isBlog = lowerPrompt.includes('blog') || lowerPrompt.includes('article') || lowerPrompt.includes('contenu');
    
    if (isShop) category = 'ecommerce';
    else if (isDashboard) category = 'dashboard';
    else if (isPortfolio) category = 'portfolio';
    else if (isBlog) category = 'blog';
  }

  let htmlContent = '';

  switch(category) {
    case 'ecommerce':
      htmlContent = getShopHTML(prompt);
      break;
    case 'dashboard':
      htmlContent = getDashboardHTML(prompt);
      break;
    case 'portfolio':
      htmlContent = getPortfolioHTML(prompt);
      break;
    case 'blog':
      htmlContent = getBlogHTML(prompt);
      break;
    default:
      htmlContent = getLandingHTML(prompt);
  }

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated Site - ${prompt.substring(0, 30)}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      background: white;
    }
    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0.75rem 2rem;
      border: none;
      border-radius: 0.5rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .btn-primary:hover {
      box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
      transform: translateY(-2px);
    }
  </style>
</head>
<body>
  ${htmlContent}
</body>
</html>
  `.trim();
}

function getShopHTML(prompt: string): string {
  return `
    <div style="min-height: 100vh; background: white;">
      <nav style="background: #1f2937; color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center;">
        <div style="font-size: 1.5rem; font-weight: bold;">🛍️ ${prompt.substring(0, 30)}</div>
        <div style="display: flex; gap: 2rem;">
          <button style="color: white; background: none; border: none; cursor: pointer;">Home</button>
          <button style="color: white; background: none; border: none; cursor: pointer;">Products</button>
          <button style="color: white; background: none; border: none; cursor: pointer;">Contact</button>
        </div>
      </nav>

      <section style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 6rem 2rem; text-align: center;">
        <h1 style="font-size: 3rem; font-weight: bold; margin-bottom: 1rem;">${prompt}</h1>
        <p style="font-size: 1.25rem; margin-bottom: 2rem;">Découvrez nos produits exclusifs</p>
        <button class="btn-primary">Acheter maintenant</button>
      </section>

      <div style="padding: 4rem 2rem;">
        <h2 style="font-size: 2rem; font-weight: bold; margin-bottom: 3rem; text-align: center;">Produits en vedette</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
          ${[1, 2, 3, 4, 5, 6].map(i => `
            <div style="background: white; border: 1px solid #e5e7eb; border-radius: 0.5rem; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
              <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); height: 200px; display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem;">📦</div>
              <div style="padding: 1.5rem;">
                <h3 style="font-weight: bold; margin-bottom: 0.5rem;">Produit ${i}</h3>
                <p style="color: #6b7280; font-size: 0.875rem; margin-bottom: 1rem;">Produit de haute qualité</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-size: 1.5rem; font-weight: bold; color: #667eea;">$${(99 + i * 10).toFixed(2)}</span>
                  <button style="background: #667eea; color: white; border: none; padding: 0.5rem 1rem; border-radius: 0.375rem; cursor: pointer;">Ajouter</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <footer style="background: #1f2937; color: white; padding: 2rem; text-align: center;">
        <p>© 2025 ${prompt.substring(0, 20)}. Tous droits réservés.</p>
      </footer>
    </div>
  `;
}

function getDashboardHTML(prompt: string): string {
  return `
    <div style="min-height: 100vh; background: #f3f4f6;">
      <header style="background: white; padding: 1.5rem 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
        <h1 style="font-size: 1.5rem; font-weight: bold; color: #1f2937;">📊 ${prompt}</h1>
      </header>

      <div style="padding: 2rem;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
          ${['Utilisateurs', 'Revenus', 'Commandes', 'Croissance'].map(stat => `
            <div style="background: white; padding: 1.5rem; border-radius: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
              <p style="color: #6b7280; font-size: 0.875rem; font-weight: 500;">${stat}</p>
              <p style="font-size: 2rem; font-weight: bold; color: #1f2937; margin: 0.5rem 0;">12,456</p>
              <p style="color: #10b981; font-size: 0.875rem;">↑ 12% ce mois</p>
            </div>
          `).join('')}
        </div>

        <div style="background: white; padding: 2rem; border-radius: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          <h2 style="font-size: 1.25rem; font-weight: bold; margin-bottom: 1.5rem;">Métriques de performance</h2>
          <div style="display: flex; align-items: flex-end; justify-content: space-around; height: 300px;">
            ${[40, 60, 45, 80, 55, 70, 65].map((h, i) => `
              <div style="flex: 1; display: flex; flex-direction: column; align-items: center;">
                <div style="width: 40px; height: ${h}%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 0.25rem;"></div>
                <span style="font-size: 0.75rem; color: #6b7280; margin-top: 0.5rem;">Sem ${i + 1}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function getPortfolioHTML(prompt: string): string {
  return `
    <div style="min-height: 100vh; background: white;">
      <nav style="background: white; padding: 1.5rem 2rem; border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center;">
        <h1 style="font-size: 1.25rem; font-weight: bold; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">Portfolio</h1>
        <div style="display: flex; gap: 2rem;">
          <a href="#" style="color: #6b7280; text-decoration: none;">À propos</a>
          <a href="#" style="color: #6b7280; text-decoration: none;">Travaux</a>
          <a href="#" style="color: #6b7280; text-decoration: none;">Contact</a>
        </div>
      </nav>

      <section style="padding: 8rem 2rem; text-align: center; background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);">
        <h1 style="font-size: 3.5rem; font-weight: bold; margin-bottom: 1rem; color: #1f2937;">${prompt}</h1>
        <p style="font-size: 1.25rem; color: #6b7280; margin-bottom: 2rem;">Designer créatif et développeur</p>
        <button class="btn-primary">Voir mon travail</button>
      </section>

      <section style="padding: 4rem 2rem;">
        <h2 style="font-size: 2rem; font-weight: bold; margin-bottom: 3rem; text-align: center;">Projets en vedette</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
          ${[1, 2, 3, 4].map(i => `
            <div style="border-radius: 0.5rem; overflow: hidden; background: white; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); height: 250px; display: flex; align-items: center; justify-content: center; color: white; font-size: 4rem;">🎨</div>
              <div style="padding: 1.5rem;">
                <h3 style="font-size: 1.25rem; font-weight: bold; margin-bottom: 0.5rem;">Projet ${i}</h3>
                <p style="color: #6b7280;">Un design web magnifique et fonctionnel</p>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

function getBlogHTML(prompt: string): string {
  return `
    <div style="min-height: 100vh; background: #f9fafb;">
      <header style="background: white; padding: 2rem; text-align: center; border-bottom: 1px solid #e5e7eb;">
        <h1 style="font-size: 2.5rem; font-weight: bold; margin-bottom: 0.5rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">📝 Blog</h1>
        <p style="color: #6b7280;">${prompt}</p>
      </header>

      <div style="max-width: 900px; margin: 0 auto; padding: 3rem 2rem;">
        ${[1, 2, 3].map(i => `
          <article style="background: white; padding: 2rem; border-radius: 0.5rem; margin-bottom: 2rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <h2 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 0.5rem; color: #1f2937;">Titre article ${i}</h2>
            <div style="display: flex; gap: 1rem; margin-bottom: 1rem; color: #6b7280; font-size: 0.875rem;">
              <span>Par John Doe</span>
              <span>•</span>
              <span>Dec ${i}, 2025</span>
            </div>
            <p style="color: #4b5563; line-height: 1.6; margin-bottom: 1rem;">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <a href="#" style="color: #667eea; text-decoration: none; font-weight: 600;">Lire plus →</a>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function getLandingHTML(prompt: string): string {
  return `
    <div style="min-height: 100vh; background: white;">
      <nav style="background: white; padding: 1.5rem 2rem; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <h1 style="font-size: 1.25rem; font-weight: bold; color: #1f2937;">Marque</h1>
        <button class="btn-primary">Commencer</button>
      </nav>

      <section style="padding: 6rem 2rem; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
        <h1 style="font-size: 3rem; font-weight: bold; margin-bottom: 1rem;">${prompt}</h1>
        <p style="font-size: 1.25rem; margin-bottom: 2rem; opacity: 0.9;">Transformez vos idées en réalité</p>
        <button style="background: white; color: #667eea; padding: 0.75rem 2rem; border: none; border-radius: 0.5rem; font-weight: 600; cursor: pointer; font-size: 1rem;">Essai gratuit</button>
      </section>

      <section style="padding: 4rem 2rem;">
        <h2 style="font-size: 2rem; font-weight: bold; text-align: center; margin-bottom: 3rem; color: #1f2937;">Pourquoi nous choisir?</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; max-width: 1200px; margin: 0 auto;">
          ${['Rapide', 'Sécurisé', 'Disponible', 'Facile'].map(feature => `
            <div style="text-align: center; padding: 2rem; border-radius: 0.5rem; background: #f9fafb;">
              <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; color: white; font-size: 1.5rem;">✓</div>
              <h3 style="font-size: 1.25rem; font-weight: bold; margin-bottom: 0.5rem; color: #1f2937;">${feature}</h3>
              <p style="color: #6b7280;">Expérience la meilleure du marché</p>
            </div>
          `).join('')}
        </div>
      </section>

      <footer style="background: #1f2937; color: white; padding: 2rem; text-align: center;">
        <p>© 2025. Tous droits réservés.</p>
      </footer>
    </div>
  `;
}
