// ============================================
// Export Modal - Export options dialog
// ============================================

import { useState } from 'react';
import { X, FileJson, FileCode, FileText, Download, Copy, Check } from 'lucide-react';
import { useBuilderStore } from '../../store';
import { 
  exportToJSON, 
  exportToReact, 
  exportToHTML, 
  exportToCSS,
  downloadJSON,
  downloadHTML,
  downloadReact,
} from '../../lib/export';
import { cn } from '../../lib/utils';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ExportFormat = 'json' | 'react' | 'html' | 'css';

export function ExportModal({ isOpen, onClose }: ExportModalProps) {
  const { project, getCurrentPage } = useBuilderStore();
  const [activeFormat, setActiveFormat] = useState<ExportFormat>('react');
  const [copied, setCopied] = useState(false);
  
  const currentPage = getCurrentPage();
  
  if (!isOpen) return null;
  
  const formats = [
    { id: 'json' as const, label: 'JSON', icon: FileJson, desc: 'Structure du design' },
    { id: 'react' as const, label: 'React', icon: FileCode, desc: 'Composant TSX' },
    { id: 'html' as const, label: 'HTML', icon: FileText, desc: 'Page HTML complète' },
    { id: 'css' as const, label: 'CSS', icon: FileText, desc: 'Styles CSS' },
  ];
  
  const getExportContent = () => {
    switch (activeFormat) {
      case 'json':
        return exportToJSON(project);
      case 'react':
        return exportToReact(currentPage, currentPage.name.replace(/\s+/g, ''));
      case 'html':
        return exportToHTML(currentPage, project.theme);
      case 'css':
        return exportToCSS(currentPage);
    }
  };
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(getExportContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleDownload = () => {
    switch (activeFormat) {
      case 'json':
        downloadJSON(project);
        break;
      case 'react':
        downloadReact(currentPage);
        break;
      case 'html':
        downloadHTML(currentPage, project.theme);
        break;
      case 'css':
        const blob = new Blob([exportToCSS(currentPage)], { type: 'text/css' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentPage.name}.css`;
        a.click();
        URL.revokeObjectURL(url);
        break;
    }
  };
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-2xl w-[900px] max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Exporter le design</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Format selector */}
          <div className="w-48 border-r bg-gray-50 p-4">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Format
            </span>
            <div className="mt-3 space-y-1">
              {formats.map(format => (
                <button
                  key={format.id}
                  onClick={() => setActiveFormat(format.id)}
                  className={cn(
                    'w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors',
                    activeFormat === format.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'hover:bg-gray-100 text-gray-700'
                  )}
                >
                  <format.icon className="w-4 h-4" />
                  <div>
                    <div className="text-sm font-medium">{format.label}</div>
                    <div className="text-xs text-gray-500">{format.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Code preview */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-3 border-b bg-gray-50">
              <span className="text-sm font-medium text-gray-600">
                Aperçu du code
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white border rounded-lg hover:bg-gray-50"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-500" />
                      <span>Copié!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copier</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Download className="w-4 h-4" />
                  <span>Télécharger</span>
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-auto p-4 bg-gray-900">
              <pre className="text-sm text-gray-100 font-mono whitespace-pre-wrap">
                <code>{getExportContent()}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
