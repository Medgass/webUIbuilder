// ============================================
// Right Sidebar - Properties Panel
// ============================================

import { useState } from 'react';
import { Settings, Palette, Code, Trash2, Copy, ArrowUp, ArrowDown } from 'lucide-react';
import { useBuilderStore } from '../../store';
import { StyleEditor } from './StyleEditor';
import { PropsEditor } from './PropsEditor';
import { cn } from '../../lib/utils';

type Tab = 'props' | 'styles' | 'code';

export function RightSidebar() {
  const [activeTab, setActiveTab] = useState<Tab>('props');
  const { 
    getSelectedNode, 
    updateNodeStyles, 
    updateNodeProps, 
    deleteNode, 
    duplicateNode,
    updateNode,
  } = useBuilderStore();
  
  const selectedNode = getSelectedNode();
  
  if (!selectedNode) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
        <div className="flex-1 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <Settings className="w-12 h-12 mx-auto mb-2 opacity-30" />
            <p className="text-sm">Sélectionnez un élément</p>
            <p className="text-xs mt-1">pour modifier ses propriétés</p>
          </div>
        </div>
      </div>
    );
  }
  
  const tabs = [
    { id: 'props' as Tab, label: 'Propriétés', icon: <Settings className="w-4 h-4" /> },
    { id: 'styles' as Tab, label: 'Styles', icon: <Palette className="w-4 h-4" /> },
    { id: 'code' as Tab, label: 'Code', icon: <Code className="w-4 h-4" /> },
  ];
  
  // Generate code preview
  const generateCode = () => {
    const props = selectedNode.props as Record<string, unknown>;
    let code = '';
    
    switch (selectedNode.type) {
      case 'button':
        code = `<button className="...">\n  ${props.label || 'Button'}\n</button>`;
        break;
      case 'text':
      case 'heading':
      case 'paragraph':
        const tag = props.tag || 'p';
        code = `<${tag} className="...">\n  ${props.content || 'Text'}\n</${tag}>`;
        break;
      case 'image':
        code = `<img\n  src="${props.src || ''}"\n  alt="${props.alt || ''}"\n  className="..."\n/>`;
        break;
      case 'input':
        code = `<input\n  type="${props.type || 'text'}"\n  placeholder="${props.placeholder || ''}"\n  className="..."\n/>`;
        break;
      default:
        code = `<div className="...">\n  {/* ${selectedNode.type} content */}\n</div>`;
    }
    
    return code;
  };
  
  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">
              {selectedNode.type === 'button' ? '🔘' : 
               selectedNode.type === 'text' || selectedNode.type === 'heading' ? 'T' :
               selectedNode.type === 'image' ? '🖼️' : '📦'}
            </span>
            <input
              type="text"
              value={selectedNode.name}
              onChange={(e) => updateNode(selectedNode.id, { name: e.target.value })}
              className="font-medium text-sm bg-transparent border-none outline-none focus:bg-gray-100 px-1 rounded"
            />
          </div>
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
            {selectedNode.type}
          </span>
        </div>
        
        {/* Quick actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => duplicateNode(selectedNode.id)}
            className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700"
            title="Dupliquer"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={() => deleteNode(selectedNode.id)}
            className="p-1.5 hover:bg-red-50 rounded text-gray-500 hover:text-red-500"
            title="Supprimer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors',
              activeTab === tab.id
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50',
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'props' && (
          <PropsEditor 
            node={selectedNode} 
            onChange={(props) => updateNodeProps(selectedNode.id, props)} 
          />
        )}
        
        {activeTab === 'styles' && (
          <StyleEditor 
            styles={selectedNode.styles} 
            onChange={(styles) => updateNodeStyles(selectedNode.id, styles)} 
          />
        )}
        
        {activeTab === 'code' && (
          <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Code Preview
            </h4>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-xs overflow-x-auto">
              <code>{generateCode()}</code>
            </pre>
            <p className="text-xs text-gray-400 mt-2">
              Aperçu du code React généré
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
