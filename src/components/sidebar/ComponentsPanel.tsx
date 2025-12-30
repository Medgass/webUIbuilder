// ============================================
// Components Panel - Add new components
// ============================================

import { useBuilderStore } from '../../store';
import type { ComponentType } from '../../types';
import { cn } from '../../lib/utils';

interface ComponentItem {
  type: ComponentType;
  label: string;
  icon: string;
  category: 'layout' | 'basic' | 'form' | 'sections';
}

const components: ComponentItem[] = [
  // Layout
  { type: 'container', label: 'Container', icon: '📦', category: 'layout' },
  { type: 'section', label: 'Section', icon: '▢', category: 'layout' },
  { type: 'row', label: 'Row', icon: '↔️', category: 'layout' },
  { type: 'column', label: 'Column', icon: '↕️', category: 'layout' },
  { type: 'divider', label: 'Divider', icon: '➖', category: 'layout' },
  { type: 'spacer', label: 'Spacer', icon: '⬜', category: 'layout' },
  
  // Basic
  { type: 'heading', label: 'Heading', icon: 'H', category: 'basic' },
  { type: 'paragraph', label: 'Paragraph', icon: '¶', category: 'basic' },
  { type: 'text', label: 'Text', icon: 'T', category: 'basic' },
  { type: 'button', label: 'Button', icon: '🔘', category: 'basic' },
  { type: 'image', label: 'Image', icon: '🖼️', category: 'basic' },
  { type: 'card', label: 'Card', icon: '🃏', category: 'basic' },
  
  // Form
  { type: 'input', label: 'Input', icon: '✏️', category: 'form' },
  { type: 'textarea', label: 'Textarea', icon: '📝', category: 'form' },
  
  // Sections
  { type: 'navbar', label: 'Navbar', icon: '🧭', category: 'sections' },
  { type: 'hero', label: 'Hero', icon: '🦸', category: 'sections' },
  { type: 'footer', label: 'Footer', icon: '👣', category: 'sections' },
  { type: 'cta', label: 'CTA', icon: '📣', category: 'sections' },
];

const categories = [
  { id: 'layout', label: 'Layout' },
  { id: 'basic', label: 'Basique' },
  { id: 'form', label: 'Formulaires' },
  { id: 'sections', label: 'Sections' },
];

export function ComponentsPanel() {
  const { addNode, editor } = useBuilderStore();
  
  const handleAddComponent = (type: ComponentType) => {
    // Add to selected container or root
    addNode(type, editor.selectedNodeId || undefined);
  };
  
  return (
    <div className="p-4">
      {categories.map(category => (
        <div key={category.id} className="mb-6">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            {category.label}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {components
              .filter(c => c.category === category.id)
              .map(component => (
                <button
                  key={component.type}
                  onClick={() => handleAddComponent(component.type)}
                  className={cn(
                    'flex flex-col items-center justify-center p-3 rounded-lg',
                    'border border-gray-200 bg-white hover:bg-gray-50',
                    'hover:border-blue-300 hover:shadow-sm transition-all',
                    'text-gray-700'
                  )}
                >
                  <span className="text-xl mb-1">{component.icon}</span>
                  <span className="text-xs font-medium">{component.label}</span>
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
