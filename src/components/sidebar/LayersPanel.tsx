// ============================================
// Layers Panel - Component tree view
// ============================================

import { ChevronRight, ChevronDown, Eye, EyeOff, Lock, Unlock, Trash2, Copy } from 'lucide-react';
import { useState } from 'react';
import { useBuilderStore } from '../../store';
import { cn } from '../../lib/utils';
import type { DesignNode } from '../../types';

interface LayerItemProps {
  node: DesignNode;
  depth?: number;
}

function LayerItem({ node, depth = 0 }: LayerItemProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const { 
    editor, 
    selectNode, 
    updateNode, 
    deleteNode, 
    duplicateNode,
    hoverNode,
  } = useBuilderStore();
  
  const isSelected = editor.selectedNodeId === node.id;
  const hasChildren = node.children.length > 0;
  
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectNode(node.id);
  };
  
  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };
  
  const handleToggleVisibility = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateNode(node.id, { hidden: !node.hidden });
  };
  
  const handleToggleLock = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateNode(node.id, { locked: !node.locked });
  };
  
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteNode(node.id);
  };
  
  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    duplicateNode(node.id);
  };
  
  // Get icon based on type
  const getTypeIcon = () => {
    const icons: Record<string, string> = {
      container: '📦',
      section: '▢',
      row: '↔️',
      column: '↕️',
      text: 'T',
      heading: 'H',
      paragraph: '¶',
      button: '🔘',
      image: '🖼️',
      input: '✏️',
      card: '🃏',
      navbar: '🧭',
      hero: '🦸',
      footer: '👣',
      divider: '➖',
      spacer: '⬜',
    };
    return icons[node.type] || '•';
  };
  
  return (
    <div>
      <div
        className={cn(
          'flex items-center gap-1 px-2 py-1.5 cursor-pointer group',
          'hover:bg-gray-100 rounded-md transition-colors',
          isSelected && 'bg-blue-100 hover:bg-blue-100',
          node.hidden && 'opacity-50',
        )}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={handleClick}
        onMouseEnter={() => hoverNode(node.id)}
        onMouseLeave={() => hoverNode(null)}
      >
        {/* Expand/collapse button */}
        <button
          onClick={handleToggle}
          className={cn(
            'w-4 h-4 flex items-center justify-center',
            !hasChildren && 'invisible',
          )}
        >
          {isExpanded ? (
            <ChevronDown className="w-3 h-3" />
          ) : (
            <ChevronRight className="w-3 h-3" />
          )}
        </button>
        
        {/* Type icon */}
        <span className="w-5 text-center text-sm">{getTypeIcon()}</span>
        
        {/* Name */}
        <span className={cn(
          'flex-1 text-sm truncate',
          isSelected && 'font-medium',
        )}>
          {node.name}
        </span>
        
        {/* Actions (visible on hover) */}
        <div className="hidden group-hover:flex items-center gap-0.5">
          <button
            onClick={handleToggleVisibility}
            className="p-1 hover:bg-gray-200 rounded"
            title={node.hidden ? 'Afficher' : 'Masquer'}
          >
            {node.hidden ? (
              <EyeOff className="w-3 h-3 text-gray-400" />
            ) : (
              <Eye className="w-3 h-3 text-gray-500" />
            )}
          </button>
          <button
            onClick={handleToggleLock}
            className="p-1 hover:bg-gray-200 rounded"
            title={node.locked ? 'Déverrouiller' : 'Verrouiller'}
          >
            {node.locked ? (
              <Lock className="w-3 h-3 text-gray-400" />
            ) : (
              <Unlock className="w-3 h-3 text-gray-500" />
            )}
          </button>
          <button
            onClick={handleDuplicate}
            className="p-1 hover:bg-gray-200 rounded"
            title="Dupliquer"
          >
            <Copy className="w-3 h-3 text-gray-500" />
          </button>
          <button
            onClick={handleDelete}
            className="p-1 hover:bg-red-100 rounded"
            title="Supprimer"
          >
            <Trash2 className="w-3 h-3 text-red-500" />
          </button>
        </div>
      </div>
      
      {/* Children */}
      {isExpanded && hasChildren && (
        <div>
          {node.children.map(child => (
            <LayerItem key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function LayersPanel() {
  const { getCurrentPage } = useBuilderStore();
  const currentPage = getCurrentPage();
  const nodes = currentPage.nodes;
  
  return (
    <div className="p-2">
      {nodes.length === 0 ? (
        <div className="text-center text-gray-400 text-sm py-8">
          Aucun élément
        </div>
      ) : (
        nodes.map(node => (
          <LayerItem key={node.id} node={node} />
        ))
      )}
    </div>
  );
}
