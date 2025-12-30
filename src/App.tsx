// ============================================
// AI UI Builder - Main Application
// ============================================

import { useState, useEffect } from 'react';
import { Toolbar } from './components/toolbar';
import { ExportModal } from './components/toolbar/ExportModal';
import { LeftSidebar } from './components/sidebar';
import { RightSidebar } from './components/properties';
import { Canvas } from './components/canvas';
import { WelcomeScreen } from './components/welcome';
import { GenerationScreen, GeneratedSite } from './components/generation';
import { useBuilderStore } from './store';

type AppState = 'welcome' | 'generating' | 'preview' | 'editor';

function App() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [userPrompt, setUserPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [showExport, setShowExport] = useState(false);
  const { undo, redo, deleteNode, copyNode, pasteNode, getSelectedNode, addNode } = useBuilderStore();
  
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMeta = e.metaKey || e.ctrlKey;
      
      // Undo: Ctrl+Z
      if (isMeta && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      
      // Redo: Ctrl+Y or Ctrl+Shift+Z
      if ((isMeta && e.key === 'y') || (isMeta && e.shiftKey && e.key === 'z')) {
        e.preventDefault();
        redo();
      }
      
      // Delete selected node
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const selected = getSelectedNode();
        if (selected && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          e.preventDefault();
          deleteNode(selected.id);
        }
      }
      
      // Copy: Ctrl+C
      if (isMeta && e.key === 'c') {
        const selected = getSelectedNode();
        if (selected) {
          copyNode(selected.id);
        }
      }
      
      // Paste: Ctrl+V
      if (isMeta && e.key === 'v') {
        const selected = getSelectedNode();
        pasteNode(selected?.id);
      }
      
      // Export: Ctrl+E
      if (isMeta && e.key === 'e') {
        e.preventDefault();
        setShowExport(true);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, deleteNode, copyNode, pasteNode, getSelectedNode]);
  
  return (
    <div className="h-screen flex flex-col bg-gray-100 overflow-hidden">
      {appState === 'welcome' && (
        <WelcomeScreen
          onCreateDesign={(prompt) => {
            setUserPrompt(prompt);
            setAppState('generating');
          }}
          onSelectTemplate={(templateId) => {
            setUserPrompt(`Create a ${templateId} design`);
            setAppState('generating');
          }}
        />
      )}

      {appState === 'generating' && (
        <GenerationScreen
          prompt={userPrompt}
          onComplete={(code) => {
            setGeneratedCode(code);
            setAppState('preview');
          }}
          onBack={() => setAppState('welcome')}
        />
      )}

      {appState === 'preview' && (
        <GeneratedSite
          code={generatedCode}
          prompt={userPrompt}
          onEdit={() => setAppState('editor')}
          onBack={() => setAppState('welcome')}
        />
      )}

      {appState === 'editor' && (
        <>
          {/* Top Toolbar */}
          <Toolbar onExport={() => setShowExport(true)} />
          
          {/* Main Content */}
          <div className="flex-1 flex overflow-hidden">
            {/* Left Sidebar - Components, Layers, Pages, AI */}
            <LeftSidebar />
            
            {/* Canvas - Design preview */}
            <Canvas />
            
            {/* Right Sidebar - Properties */}
            <RightSidebar />
          </div>
          
          {/* Export Modal */}
          <ExportModal isOpen={showExport} onClose={() => setShowExport(false)} />
        </>
      )}
    </div>
  );
}

export default App;
