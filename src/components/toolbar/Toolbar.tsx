// ============================================
// Toolbar - Top navigation and actions
// ============================================

import { 
  Undo2, Redo2, ZoomIn, ZoomOut, Grid3X3, 
  Monitor, Tablet, Smartphone, Download, Share2,
  Eye
} from 'lucide-react';
import { useBuilderStore } from '../../store';
import { cn } from '../../lib/utils';

interface ToolbarProps {
  onExport?: () => void;
}

export function Toolbar({ onExport }: ToolbarProps) {
  const { 
    project,
    editor, 
    undo, 
    redo, 
    setZoom, 
    toggleGrid,
    setDevicePreview,
    history,
    historyIndex,
  } = useBuilderStore();
  
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;
  
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
      {/* Left: Logo & Project name */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          <span className="font-semibold text-gray-800">UI Builder</span>
        </div>
        
        <div className="h-6 w-px bg-gray-200" />
        
        <input
          type="text"
          value={project.name}
          className="text-sm font-medium bg-transparent border-none outline-none text-gray-600 focus:text-gray-900"
          readOnly
        />
      </div>
      
      {/* Center: Device preview & zoom */}
      <div className="flex items-center gap-2">
        {/* Undo/Redo */}
        <div className="flex items-center gap-1 mr-2">
          <button
            onClick={undo}
            disabled={!canUndo}
            className={cn(
              'p-2 rounded-lg transition-colors',
              canUndo 
                ? 'hover:bg-gray-100 text-gray-600' 
                : 'text-gray-300 cursor-not-allowed'
            )}
            title="Annuler (Ctrl+Z)"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={redo}
            disabled={!canRedo}
            className={cn(
              'p-2 rounded-lg transition-colors',
              canRedo 
                ? 'hover:bg-gray-100 text-gray-600' 
                : 'text-gray-300 cursor-not-allowed'
            )}
            title="Rétablir (Ctrl+Y)"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>
        
        <div className="h-6 w-px bg-gray-200" />
        
        {/* Device preview */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setDevicePreview('desktop')}
            className={cn(
              'p-1.5 rounded transition-colors',
              editor.devicePreview === 'desktop' 
                ? 'bg-white shadow-sm text-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            )}
            title="Desktop"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevicePreview('tablet')}
            className={cn(
              'p-1.5 rounded transition-colors',
              editor.devicePreview === 'tablet' 
                ? 'bg-white shadow-sm text-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            )}
            title="Tablet"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDevicePreview('mobile')}
            className={cn(
              'p-1.5 rounded transition-colors',
              editor.devicePreview === 'mobile' 
                ? 'bg-white shadow-sm text-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            )}
            title="Mobile"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
        
        <div className="h-6 w-px bg-gray-200" />
        
        {/* Zoom */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setZoom(editor.zoom - 0.1)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-gray-600 w-12 text-center">
            {Math.round(editor.zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom(editor.zoom + 0.1)}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>
        
        <div className="h-6 w-px bg-gray-200" />
        
        {/* Grid toggle */}
        <button
          onClick={toggleGrid}
          className={cn(
            'p-2 rounded-lg transition-colors',
            editor.showGrid 
              ? 'bg-blue-100 text-blue-600' 
              : 'hover:bg-gray-100 text-gray-500'
          )}
          title="Afficher la grille"
        >
          <Grid3X3 className="w-4 h-4" />
        </button>
      </div>
      
      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        <button 
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
          title="Prévisualiser"
        >
          <Eye className="w-4 h-4" />
          <span>Preview</span>
        </button>
        
        <button 
          onClick={onExport}
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
          title="Exporter (Ctrl+E)"
        >
          <Download className="w-4 h-4" />
          <span>Export</span>
        </button>
        
        <button 
          className="flex items-center gap-2 px-4 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Share2 className="w-4 h-4" />
          <span>Publier</span>
        </button>
      </div>
    </header>
  );
}
