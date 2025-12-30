// ============================================
// Main Canvas - Design preview area
// ============================================

import { useRef } from 'react';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useBuilderStore } from '../../store';
import { CanvasNode } from './CanvasNode';
import { cn } from '../../lib/utils';

export function Canvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const { 
    editor, 
    getCurrentPage, 
    selectNode, 
    reorderNodes,
    project,
  } = useBuilderStore();
  
  const currentPage = getCurrentPage();
  const nodes = currentPage.nodes;
  
  // Device preview widths
  const deviceWidths = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  };
  
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = nodes.findIndex(n => n.id === active.id);
      const newIndex = nodes.findIndex(n => n.id === over.id);
      
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderNodes(null, oldIndex, newIndex);
      }
    }
  };
  
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || e.target === canvasRef.current) {
      selectNode(null);
    }
  };
  
  return (
    <div 
      className="flex-1 bg-gray-100 overflow-auto p-8"
      onClick={handleCanvasClick}
    >
      {/* Canvas controls */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <span className="text-sm text-gray-500">
          Zoom: {Math.round(editor.zoom * 100)}%
        </span>
        <span className="text-sm text-gray-500">
          Page: {currentPage.name}
        </span>
      </div>
      
      {/* Main canvas area */}
      <div 
        ref={canvasRef}
        className={cn(
          'mx-auto bg-white shadow-xl transition-all duration-300',
          editor.showGrid && 'bg-[length:20px_20px] bg-[image:linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)]',
        )}
        style={{
          width: deviceWidths[editor.devicePreview],
          minHeight: '100vh',
          transform: `scale(${editor.zoom})`,
          transformOrigin: 'top center',
          fontFamily: project.theme.typography.fontFamily,
        }}
        onClick={handleCanvasClick}
      >
        <DndContext 
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext 
            items={nodes.map(n => n.id)}
            strategy={verticalListSortingStrategy}
          >
            {nodes.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-gray-400">
                <div className="text-6xl mb-4">🎨</div>
                <p className="text-lg font-medium">Votre canvas est vide</p>
                <p className="text-sm mt-2">
                  Utilisez l'IA pour générer un design ou ajoutez des composants
                </p>
              </div>
            ) : (
              nodes.map(node => (
                <CanvasNode key={node.id} node={node} />
              ))
            )}
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}
