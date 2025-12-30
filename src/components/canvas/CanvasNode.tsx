// ============================================
// Canvas Node Renderer - Renders design nodes
// ============================================

import { useMemo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '../../lib/utils';
import { useBuilderStore } from '../../store';
import type { DesignNode, BaseStyles } from '../../types';

interface CanvasNodeProps {
  node: DesignNode;
  depth?: number;
}

// Convert our styles to inline CSS
function stylesToCSS(styles: BaseStyles): React.CSSProperties {
  const css: React.CSSProperties = {};
  
  // Direct mappings
  if (styles.width) css.width = styles.width;
  if (styles.height) css.height = styles.height;
  if (styles.minWidth) css.minWidth = styles.minWidth;
  if (styles.minHeight) css.minHeight = styles.minHeight;
  if (styles.maxWidth) css.maxWidth = styles.maxWidth;
  if (styles.maxHeight) css.maxHeight = styles.maxHeight;
  
  // Spacing
  if (styles.padding) css.padding = styles.padding;
  if (styles.paddingTop) css.paddingTop = styles.paddingTop;
  if (styles.paddingRight) css.paddingRight = styles.paddingRight;
  if (styles.paddingBottom) css.paddingBottom = styles.paddingBottom;
  if (styles.paddingLeft) css.paddingLeft = styles.paddingLeft;
  if (styles.margin) css.margin = styles.margin;
  if (styles.marginTop) css.marginTop = styles.marginTop;
  if (styles.marginRight) css.marginRight = styles.marginRight;
  if (styles.marginBottom) css.marginBottom = styles.marginBottom;
  if (styles.marginLeft) css.marginLeft = styles.marginLeft;
  
  // Flexbox
  if (styles.display) css.display = styles.display;
  if (styles.flexDirection) css.flexDirection = styles.flexDirection;
  if (styles.gap) css.gap = styles.gap;
  if (styles.flexWrap) css.flexWrap = styles.flexWrap;
  if (styles.flex) css.flex = styles.flex;
  
  // Justify content mapping
  if (styles.justifyContent) {
    const justifyMap: Record<string, string> = {
      start: 'flex-start',
      center: 'center',
      end: 'flex-end',
      between: 'space-between',
      around: 'space-around',
      evenly: 'space-evenly',
    };
    css.justifyContent = justifyMap[styles.justifyContent] || styles.justifyContent;
  }
  
  // Align items mapping
  if (styles.alignItems) {
    const alignMap: Record<string, string> = {
      start: 'flex-start',
      center: 'center',
      end: 'flex-end',
      stretch: 'stretch',
      baseline: 'baseline',
    };
    css.alignItems = alignMap[styles.alignItems] || styles.alignItems;
  }
  
  // Colors
  if (styles.backgroundColor) css.backgroundColor = styles.backgroundColor;
  if (styles.color) css.color = styles.color;
  
  // Border
  if (styles.borderWidth) css.borderWidth = styles.borderWidth;
  if (styles.borderColor) css.borderColor = styles.borderColor;
  if (styles.borderStyle) css.borderStyle = styles.borderStyle;
  if (styles.borderRadius) css.borderRadius = styles.borderRadius;
  
  // Add border-style if borderWidth exists but no borderStyle
  if (styles.borderWidth && !styles.borderStyle) {
    css.borderStyle = 'solid';
  }
  
  // Typography
  if (styles.fontSize) css.fontSize = styles.fontSize;
  if (styles.fontWeight) css.fontWeight = styles.fontWeight;
  if (styles.fontFamily) css.fontFamily = styles.fontFamily;
  if (styles.textAlign) css.textAlign = styles.textAlign;
  if (styles.lineHeight) css.lineHeight = styles.lineHeight;
  if (styles.letterSpacing) css.letterSpacing = styles.letterSpacing;
  if (styles.textDecoration) css.textDecoration = styles.textDecoration;
  
  // Effects
  if (styles.opacity) css.opacity = styles.opacity;
  if (styles.boxShadow) css.boxShadow = styles.boxShadow;
  
  // Position
  if (styles.position) css.position = styles.position;
  if (styles.top) css.top = styles.top;
  if (styles.right) css.right = styles.right;
  if (styles.bottom) css.bottom = styles.bottom;
  if (styles.left) css.left = styles.left;
  if (styles.zIndex) css.zIndex = styles.zIndex;
  
  // Overflow
  if (styles.overflow) css.overflow = styles.overflow;
  
  // Cursor
  if (styles.cursor) css.cursor = styles.cursor;
  
  return css;
}

export function CanvasNode({ node, depth = 0 }: CanvasNodeProps) {
  const { editor, selectNode, hoverNode } = useBuilderStore();
  const isSelected = editor.selectedNodeId === node.id;
  const isHovered = editor.hoveredNodeId === node.id;
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: node.id });
  
  const style = useMemo(() => ({
    ...stylesToCSS(node.styles),
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : undefined,
  }), [node.styles, transform, transition, isDragging]);
  
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectNode(node.id);
  };
  
  const handleMouseEnter = (e: React.MouseEvent) => {
    e.stopPropagation();
    hoverNode(node.id);
  };
  
  const handleMouseLeave = () => {
    hoverNode(null);
  };
  
  // Render based on node type
  const renderContent = () => {
    const props = node.props as Record<string, unknown>;
    
    switch (node.type) {
      case 'text':
      case 'paragraph':
      case 'heading': {
        const Tag = (props.tag as keyof JSX.IntrinsicElements) || 'p';
        return <Tag>{(props.content as string) || 'Texte...'}</Tag>;
      }
      
      case 'button':
        return (
          <button type="button" style={{ all: 'inherit', cursor: 'pointer' }}>
            {(props.label as string) || 'Button'}
          </button>
        );
      
      case 'image':
        return (
          <img 
            src={(props.src as string) || 'https://via.placeholder.com/300x200'} 
            alt={(props.alt as string) || 'Image'}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: (props.objectFit as React.CSSProperties['objectFit']) || 'cover',
            }}
          />
        );
      
      case 'input':
        return (
          <input 
            type={(props.type as string) || 'text'}
            placeholder={(props.placeholder as string) || 'Entrez...'}
            style={{ all: 'inherit', width: '100%' }}
            readOnly
          />
        );
      
      case 'textarea':
        return (
          <textarea 
            placeholder={(props.placeholder as string) || 'Entrez...'}
            style={{ all: 'inherit', width: '100%', resize: 'none' }}
            readOnly
          />
        );
      
      case 'divider':
        return null;
      
      case 'spacer':
        return null;
      
      default:
        // Container types - render children
        if (node.children.length > 0) {
          return node.children.map(child => (
            <CanvasNode key={child.id} node={child} depth={depth + 1} />
          ));
        }
        
        // Empty container placeholder
        return (
          <div className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-400 text-sm min-h-[60px]">
            + Déposez des éléments ici
          </div>
        );
    }
  };
  
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative transition-all',
        isSelected && 'ring-2 ring-blue-500 ring-offset-1',
        isHovered && !isSelected && 'ring-2 ring-blue-300 ring-offset-1',
        node.hidden && 'opacity-30',
      )}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...attributes}
      {...listeners}
    >
      {/* Selection label */}
      {isSelected && (
        <div className="absolute -top-6 left-0 bg-blue-500 text-white text-xs px-2 py-0.5 rounded-t z-50">
          {node.name}
        </div>
      )}
      
      {renderContent()}
    </div>
  );
}
