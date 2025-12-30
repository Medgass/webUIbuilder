// ============================================
// Left Sidebar - Components, Layers, Pages, AI
// ============================================

import { useState } from 'react';
import { Layers, LayoutGrid, FileStack, Sparkles, Smartphone, Zap } from 'lucide-react';
import { ComponentsPanel } from './ComponentsPanel';
import { LayersPanel } from './LayersPanel';
import { PagesPanel } from './PagesPanel';
import { AIPanel } from './AIPanel';
import { MobileTemplatesPanel } from './MobileTemplatesPanel';
import { AdvancedTrainingPanel } from './AdvancedTrainingPanel';
import { cn } from '../../lib/utils';

type Tab = 'ai' | 'components' | 'layers' | 'pages' | 'mobile' | 'training';

interface TabItem {
  id: Tab;
  label: string;
  icon: React.ReactNode;
}

const tabs: TabItem[] = [
  { id: 'ai', label: 'AI', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'training', label: 'Entraînement', icon: <Zap className="w-4 h-4" /> },
  { id: 'mobile', label: 'Mobile', icon: <Smartphone className="w-4 h-4" /> },
  { id: 'components', label: 'Composants', icon: <LayoutGrid className="w-4 h-4" /> },
  { id: 'layers', label: 'Calques', icon: <Layers className="w-4 h-4" /> },
  { id: 'pages', label: 'Pages', icon: <FileStack className="w-4 h-4" /> },
];

export function LeftSidebar() {
  const [activeTab, setActiveTab] = useState<Tab>('ai');
  
  return (
    <div className="w-72 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 flex flex-col items-center justify-center py-3 px-2 transition-colors',
              activeTab === tab.id
                ? 'bg-gray-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50',
            )}
            title={tab.label}
          >
            {tab.icon}
            <span className="text-[10px] mt-1 font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
      
      {/* Panel content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'ai' && <AIPanel />}
        {activeTab === 'training' && <AdvancedTrainingPanel />}
        {activeTab === 'mobile' && <MobileTemplatesPanel />}
        {activeTab === 'components' && <ComponentsPanel />}
        {activeTab === 'layers' && <LayersPanel />}
        {activeTab === 'pages' && <PagesPanel />}
      </div>
    </div>
  );
}
