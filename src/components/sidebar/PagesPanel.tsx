// ============================================
// Pages Panel - Manage project pages
// ============================================

import { Plus, Trash2, Copy, FileText } from 'lucide-react';
import { useState } from 'react';
import { useBuilderStore } from '../../store';
import { cn } from '../../lib/utils';

export function PagesPanel() {
  const { 
    project, 
    currentPageId, 
    setCurrentPage, 
    addPage, 
    deletePage, 
    duplicatePage,
    renamePage,
  } = useBuilderStore();
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  
  const handleAddPage = () => {
    const name = `Page ${project.pages.length + 1}`;
    addPage(name);
  };
  
  const handleStartRename = (id: string, currentName: string) => {
    setEditingId(id);
    setNewName(currentName);
  };
  
  const handleFinishRename = (id: string) => {
    if (newName.trim()) {
      renamePage(id, newName.trim());
    }
    setEditingId(null);
    setNewName('');
  };
  
  return (
    <div className="p-4">
      {/* Add page button */}
      <button
        onClick={handleAddPage}
        className="w-full flex items-center justify-center gap-2 p-2 mb-4 border border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span className="text-sm font-medium">Nouvelle page</span>
      </button>
      
      {/* Pages list */}
      <div className="space-y-1">
        {project.pages.map(page => (
          <div
            key={page.id}
            className={cn(
              'group flex items-center gap-2 p-2 rounded-lg cursor-pointer',
              'hover:bg-gray-100 transition-colors',
              currentPageId === page.id && 'bg-blue-100 hover:bg-blue-100',
            )}
            onClick={() => setCurrentPage(page.id)}
          >
            <FileText className={cn(
              'w-4 h-4',
              currentPageId === page.id ? 'text-blue-500' : 'text-gray-400',
            )} />
            
            {editingId === page.id ? (
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onBlur={() => handleFinishRename(page.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleFinishRename(page.id);
                  if (e.key === 'Escape') {
                    setEditingId(null);
                    setNewName('');
                  }
                }}
                className="flex-1 px-1 py-0.5 text-sm border border-blue-300 rounded outline-none"
                autoFocus
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <span 
                className="flex-1 text-sm truncate"
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  handleStartRename(page.id, page.name);
                }}
              >
                {page.name}
              </span>
            )}
            
            {/* Actions */}
            <div className="hidden group-hover:flex items-center gap-0.5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  duplicatePage(page.id);
                }}
                className="p-1 hover:bg-gray-200 rounded"
                title="Dupliquer"
              >
                <Copy className="w-3 h-3 text-gray-500" />
              </button>
              {project.pages.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deletePage(page.id);
                  }}
                  className="p-1 hover:bg-red-100 rounded"
                  title="Supprimer"
                >
                  <Trash2 className="w-3 h-3 text-red-500" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
