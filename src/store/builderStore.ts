// ============================================
// AI UI Builder - Zustand Store
// ============================================

import { create } from 'zustand';
import { v4 as uuid } from 'uuid';
import type { 
  DesignNode, 
  Page, 
  Project, 
  Theme, 
  EditorState,
  HistoryEntry,
  Collaborator,
  ComponentType,
  BaseStyles,
  ComponentProps
} from '../types';
import { defaultTheme } from '../config';

// ============================================
// Helper functions
// ============================================

function findNodeById(nodes: DesignNode[], id: string): DesignNode | null {
  for (const node of nodes) {
    if (node.id === id) return node;
    const found = findNodeById(node.children, id);
    if (found) return found;
  }
  return null;
}

function findNodeParent(nodes: DesignNode[], id: string, parent: DesignNode | null = null): DesignNode | null {
  for (const node of nodes) {
    if (node.id === id) return parent;
    const found = findNodeParent(node.children, id, node);
    if (found !== undefined) return found;
  }
  return null;
}

function updateNodeById(nodes: DesignNode[], id: string, updater: (node: DesignNode) => DesignNode): DesignNode[] {
  return nodes.map(node => {
    if (node.id === id) {
      return updater(node);
    }
    return {
      ...node,
      children: updateNodeById(node.children, id, updater),
    };
  });
}

function removeNodeById(nodes: DesignNode[], id: string): DesignNode[] {
  return nodes
    .filter(node => node.id !== id)
    .map(node => ({
      ...node,
      children: removeNodeById(node.children, id),
    }));
}

function insertNodeAtIndex(nodes: DesignNode[], index: number, newNode: DesignNode): DesignNode[] {
  const result = [...nodes];
  result.splice(index, 0, newNode);
  return result;
}

function cloneNode(node: DesignNode): DesignNode {
  return {
    ...node,
    id: uuid(),
    name: `${node.name} (copy)`,
    children: node.children.map(cloneNode),
  };
}

// ============================================
// Store State Interface
// ============================================

interface BuilderState {
  // Project
  project: Project;
  currentPageId: string;
  
  // Editor
  editor: EditorState;
  
  // History
  history: HistoryEntry[];
  historyIndex: number;
  
  // Collaboration
  collaborators: Collaborator[];
  
  // AI
  isGenerating: boolean;
  aiSuggestions: string[];
  
  // Clipboard
  clipboard: DesignNode | null;
  
  // Actions - Project
  setProjectName: (name: string) => void;
  
  // Actions - Pages
  addPage: (name: string) => void;
  deletePage: (id: string) => void;
  renamePage: (id: string, name: string) => void;
  setCurrentPage: (id: string) => void;
  duplicatePage: (id: string) => void;
  
  // Actions - Nodes
  addNode: (type: ComponentType, parentId?: string, index?: number) => string;
  updateNode: (id: string, updates: Partial<DesignNode>) => void;
  updateNodeStyles: (id: string, styles: Partial<BaseStyles>) => void;
  updateNodeProps: (id: string, props: Partial<ComponentProps>) => void;
  deleteNode: (id: string) => void;
  duplicateNode: (id: string) => void;
  moveNode: (id: string, newParentId: string | null, index: number) => void;
  reorderNodes: (parentId: string | null, fromIndex: number, toIndex: number) => void;
  
  // Actions - Selection
  selectNode: (id: string | null) => void;
  hoverNode: (id: string | null) => void;
  
  // Actions - Editor
  setZoom: (zoom: number) => void;
  setPan: (x: number, y: number) => void;
  toggleGrid: () => void;
  toggleSnapToGrid: () => void;
  setDevicePreview: (device: 'desktop' | 'tablet' | 'mobile') => void;
  
  // Actions - Theme
  setTheme: (theme: Theme) => void;
  updateThemeColor: (key: keyof Theme['colors'], value: string) => void;
  
  // Actions - History
  undo: () => void;
  redo: () => void;
  saveHistory: (description: string) => void;
  
  // Actions - Clipboard
  copyNode: (id: string) => void;
  cutNode: (id: string) => void;
  pasteNode: (parentId?: string) => void;
  
  // Actions - AI
  setGenerating: (value: boolean) => void;
  setSuggestions: (suggestions: string[]) => void;
  applyAINodes: (nodes: DesignNode[]) => void;
  
  // Getters
  getCurrentPage: () => Page;
  getSelectedNode: () => DesignNode | null;
  getNodeById: (id: string) => DesignNode | null;
}

// ============================================
// Initial State
// ============================================

const initialPage: Page = {
  id: uuid(),
  name: 'Home',
  slug: '/',
  nodes: [],
};

const initialProject: Project = {
  id: uuid(),
  name: 'Mon Projet',
  pages: [initialPage],
  theme: defaultTheme,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const initialEditor: EditorState = {
  selectedNodeId: null,
  hoveredNodeId: null,
  zoom: 1,
  panX: 0,
  panY: 0,
  showGrid: true,
  snapToGrid: true,
  gridSize: 8,
  devicePreview: 'desktop',
};

// ============================================
// Default node templates
// ============================================

function createDefaultNode(type: ComponentType): Omit<DesignNode, 'id'> {
  // Ensure type is a string before calling charAt
  const typeStr = String(type || 'container');
  const baseNode = {
    name: typeStr.charAt(0).toUpperCase() + typeStr.slice(1),
    props: {},
    styles: {},
    children: [],
  };

  switch (type) {
    case 'container':
      return {
        ...baseNode,
        type: 'container',
        props: { maxWidth: 'xl', centered: true },
        styles: { 
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        },
      };
    
    case 'section':
      return {
        ...baseNode,
        type: 'section',
        styles: { 
          padding: '64px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        },
      };
    
    case 'row':
      return {
        ...baseNode,
        type: 'row',
        styles: { 
          display: 'flex',
          flexDirection: 'row',
          gap: '16px',
          flexWrap: 'wrap',
        },
      };
    
    case 'column':
      return {
        ...baseNode,
        type: 'column',
        styles: { 
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          flex: '1',
        },
      };
    
    case 'text':
    case 'paragraph':
      return {
        ...baseNode,
        type,
        props: { content: 'Votre texte ici...', tag: 'p' },
        styles: { 
          fontSize: '16px',
          lineHeight: '1.6',
        },
      };
    
    case 'heading':
      return {
        ...baseNode,
        type: 'heading',
        props: { content: 'Titre', tag: 'h2' },
        styles: { 
          fontSize: '32px',
          fontWeight: '700',
          lineHeight: '1.2',
        },
      };
    
    case 'button':
      return {
        ...baseNode,
        type: 'button',
        props: { label: 'Cliquez ici', variant: 'primary', size: 'md' },
        styles: { 
          padding: '12px 24px',
          borderRadius: '8px',
          fontWeight: '600',
          cursor: 'pointer',
        },
      };
    
    case 'image':
      return {
        ...baseNode,
        type: 'image',
        props: { 
          src: 'https://via.placeholder.com/400x300',
          alt: 'Image',
          objectFit: 'cover',
        },
        styles: { 
          width: '100%',
          height: 'auto',
          borderRadius: '8px',
        },
      };
    
    case 'input':
      return {
        ...baseNode,
        type: 'input',
        props: { 
          placeholder: 'Entrez votre texte...',
          type: 'text',
          label: 'Label',
        },
        styles: { 
          padding: '12px 16px',
          borderWidth: '1px',
          borderColor: '#e2e8f0',
          borderRadius: '8px',
          width: '100%',
        },
      };
    
    case 'card':
      return {
        ...baseNode,
        type: 'card',
        styles: { 
          padding: '24px',
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        },
      };
    
    case 'hero':
      return {
        ...baseNode,
        type: 'hero',
        name: 'Hero Section',
        styles: { 
          padding: '80px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '24px',
          minHeight: '500px',
        },
      };
    
    case 'navbar':
      return {
        ...baseNode,
        type: 'navbar',
        styles: { 
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'between',
          alignItems: 'center',
          backgroundColor: '#ffffff',
          borderWidth: '1px',
          borderColor: '#e2e8f0',
        },
      };
    
    case 'footer':
      return {
        ...baseNode,
        type: 'footer',
        styles: { 
          padding: '48px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          backgroundColor: '#f8fafc',
        },
      };
    
    case 'divider':
      return {
        ...baseNode,
        type: 'divider',
        styles: { 
          height: '1px',
          backgroundColor: '#e2e8f0',
          width: '100%',
        },
      };
    
    case 'spacer':
      return {
        ...baseNode,
        type: 'spacer',
        styles: { 
          height: '32px',
        },
      };
    
    default:
      return {
        ...baseNode,
        type,
      };
  }
}

// ============================================
// Zustand Store
// ============================================

export const useBuilderStore = create<BuilderState>((set, get) => ({
  // Initial state
  project: initialProject,
  currentPageId: initialPage.id,
  editor: initialEditor,
  history: [],
  historyIndex: -1,
  collaborators: [],
  isGenerating: false,
  aiSuggestions: [],
  clipboard: null,

  // Project actions
  setProjectName: (name) => set(state => ({
    project: { ...state.project, name, updatedAt: new Date().toISOString() },
  })),

  // Page actions
  addPage: (name) => {
    const newPage: Page = {
      id: uuid(),
      name,
      slug: `/${name.toLowerCase().replace(/\s+/g, '-')}`,
      nodes: [],
    };
    set(state => ({
      project: {
        ...state.project,
        pages: [...state.project.pages, newPage],
        updatedAt: new Date().toISOString(),
      },
      currentPageId: newPage.id,
    }));
    get().saveHistory(`Added page: ${name}`);
  },

  deletePage: (id) => {
    const { project, currentPageId } = get();
    if (project.pages.length <= 1) return;
    
    const newPages = project.pages.filter(p => p.id !== id);
    set({
      project: {
        ...project,
        pages: newPages,
        updatedAt: new Date().toISOString(),
      },
      currentPageId: currentPageId === id ? newPages[0].id : currentPageId,
    });
    get().saveHistory('Deleted page');
  },

  renamePage: (id, name) => set(state => ({
    project: {
      ...state.project,
      pages: state.project.pages.map(p =>
        p.id === id ? { ...p, name, slug: `/${name.toLowerCase().replace(/\s+/g, '-')}` } : p
      ),
      updatedAt: new Date().toISOString(),
    },
  })),

  setCurrentPage: (id) => set({ currentPageId: id, editor: { ...get().editor, selectedNodeId: null } }),

  duplicatePage: (id) => {
    const page = get().project.pages.find(p => p.id === id);
    if (!page) return;
    
    const newPage: Page = {
      ...page,
      id: uuid(),
      name: `${page.name} (copy)`,
      slug: `${page.slug}-copy`,
      nodes: page.nodes.map(cloneNode),
    };
    
    set(state => ({
      project: {
        ...state.project,
        pages: [...state.project.pages, newPage],
        updatedAt: new Date().toISOString(),
      },
    }));
    get().saveHistory(`Duplicated page: ${page.name}`);
  },

  // Node actions
  addNode: (type, parentId, index) => {
    const newNode: DesignNode = {
      id: uuid(),
      ...createDefaultNode(type),
    };
    
    set(state => {
      const currentPage = state.project.pages.find(p => p.id === state.currentPageId)!;
      let newNodes: DesignNode[];
      
      if (parentId) {
        newNodes = updateNodeById(currentPage.nodes, parentId, (node) => ({
          ...node,
          children: index !== undefined 
            ? insertNodeAtIndex(node.children, index, newNode)
            : [...node.children, newNode],
        }));
      } else {
        newNodes = index !== undefined
          ? insertNodeAtIndex(currentPage.nodes, index, newNode)
          : [...currentPage.nodes, newNode];
      }
      
      return {
        project: {
          ...state.project,
          pages: state.project.pages.map(p =>
            p.id === state.currentPageId ? { ...p, nodes: newNodes } : p
          ),
          updatedAt: new Date().toISOString(),
        },
        editor: { ...state.editor, selectedNodeId: newNode.id },
      };
    });
    
    get().saveHistory(`Added ${type}`);
    return newNode.id;
  },

  updateNode: (id, updates) => set(state => {
    const currentPage = state.project.pages.find(p => p.id === state.currentPageId)!;
    return {
      project: {
        ...state.project,
        pages: state.project.pages.map(p =>
          p.id === state.currentPageId
            ? { ...p, nodes: updateNodeById(currentPage.nodes, id, node => ({ ...node, ...updates })) }
            : p
        ),
        updatedAt: new Date().toISOString(),
      },
    };
  }),

  updateNodeStyles: (id, styles) => {
    get().updateNode(id, { 
      styles: { ...get().getNodeById(id)?.styles, ...styles } 
    });
  },

  updateNodeProps: (id, props) => {
    get().updateNode(id, { 
      props: { ...get().getNodeById(id)?.props, ...props } 
    });
  },

  deleteNode: (id) => {
    set(state => {
      const currentPage = state.project.pages.find(p => p.id === state.currentPageId)!;
      return {
        project: {
          ...state.project,
          pages: state.project.pages.map(p =>
            p.id === state.currentPageId
              ? { ...p, nodes: removeNodeById(currentPage.nodes, id) }
              : p
          ),
          updatedAt: new Date().toISOString(),
        },
        editor: {
          ...state.editor,
          selectedNodeId: state.editor.selectedNodeId === id ? null : state.editor.selectedNodeId,
        },
      };
    });
    get().saveHistory('Deleted element');
  },

  duplicateNode: (id) => {
    const node = get().getNodeById(id);
    if (!node) return;
    
    const cloned = cloneNode(node);
    
    set(state => {
      const currentPage = state.project.pages.find(p => p.id === state.currentPageId)!;
      
      // Find parent and insert after original
      const parent = findNodeParent(currentPage.nodes, id, null);
      let newNodes: DesignNode[];
      
      if (parent) {
        const idx = parent.children.findIndex(n => n.id === id);
        newNodes = updateNodeById(currentPage.nodes, parent.id, (n) => ({
          ...n,
          children: insertNodeAtIndex(n.children, idx + 1, cloned),
        }));
      } else {
        const idx = currentPage.nodes.findIndex(n => n.id === id);
        newNodes = insertNodeAtIndex(currentPage.nodes, idx + 1, cloned);
      }
      
      return {
        project: {
          ...state.project,
          pages: state.project.pages.map(p =>
            p.id === state.currentPageId ? { ...p, nodes: newNodes } : p
          ),
          updatedAt: new Date().toISOString(),
        },
        editor: { ...state.editor, selectedNodeId: cloned.id },
      };
    });
    
    get().saveHistory('Duplicated element');
  },

  moveNode: (id, newParentId, index) => {
    const node = get().getNodeById(id);
    if (!node) return;
    
    set(state => {
      const currentPage = state.project.pages.find(p => p.id === state.currentPageId)!;
      
      // Remove from old location
      let newNodes = removeNodeById(currentPage.nodes, id);
      
      // Insert at new location
      if (newParentId) {
        newNodes = updateNodeById(newNodes, newParentId, (n) => ({
          ...n,
          children: insertNodeAtIndex(n.children, index, node),
        }));
      } else {
        newNodes = insertNodeAtIndex(newNodes, index, node);
      }
      
      return {
        project: {
          ...state.project,
          pages: state.project.pages.map(p =>
            p.id === state.currentPageId ? { ...p, nodes: newNodes } : p
          ),
          updatedAt: new Date().toISOString(),
        },
      };
    });
    
    get().saveHistory('Moved element');
  },

  reorderNodes: (parentId, fromIndex, toIndex) => {
    set(state => {
      const currentPage = state.project.pages.find(p => p.id === state.currentPageId)!;
      
      const reorder = (nodes: DesignNode[]): DesignNode[] => {
        const result = [...nodes];
        const [removed] = result.splice(fromIndex, 1);
        result.splice(toIndex, 0, removed);
        return result;
      };
      
      let newNodes: DesignNode[];
      if (parentId) {
        newNodes = updateNodeById(currentPage.nodes, parentId, (n) => ({
          ...n,
          children: reorder(n.children),
        }));
      } else {
        newNodes = reorder(currentPage.nodes);
      }
      
      return {
        project: {
          ...state.project,
          pages: state.project.pages.map(p =>
            p.id === state.currentPageId ? { ...p, nodes: newNodes } : p
          ),
          updatedAt: new Date().toISOString(),
        },
      };
    });
  },

  // Selection actions
  selectNode: (id) => set(state => ({
    editor: { ...state.editor, selectedNodeId: id },
  })),

  hoverNode: (id) => set(state => ({
    editor: { ...state.editor, hoveredNodeId: id },
  })),

  // Editor actions
  setZoom: (zoom) => set(state => ({
    editor: { ...state.editor, zoom: Math.max(0.25, Math.min(3, zoom)) },
  })),

  setPan: (x, y) => set(state => ({
    editor: { ...state.editor, panX: x, panY: y },
  })),

  toggleGrid: () => set(state => ({
    editor: { ...state.editor, showGrid: !state.editor.showGrid },
  })),

  toggleSnapToGrid: () => set(state => ({
    editor: { ...state.editor, snapToGrid: !state.editor.snapToGrid },
  })),

  setDevicePreview: (device) => set(state => ({
    editor: { ...state.editor, devicePreview: device },
  })),

  // Theme actions
  setTheme: (theme) => set(state => ({
    project: { ...state.project, theme, updatedAt: new Date().toISOString() },
  })),

  updateThemeColor: (key, value) => set(state => ({
    project: {
      ...state.project,
      theme: {
        ...state.project.theme,
        colors: { ...state.project.theme.colors, [key]: value },
      },
      updatedAt: new Date().toISOString(),
    },
  })),

  // History actions
  saveHistory: (description) => set(state => {
    const entry: HistoryEntry = {
      timestamp: Date.now(),
      pages: JSON.parse(JSON.stringify(state.project.pages)),
      description,
    };
    
    // Remove future entries if we're in the middle of history
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push(entry);
    
    // Keep only last 50 entries
    if (newHistory.length > 50) newHistory.shift();
    
    return {
      history: newHistory,
      historyIndex: newHistory.length - 1,
    };
  }),

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex <= 0) return;
    
    const prevEntry = history[historyIndex - 1];
    set(state => ({
      project: { ...state.project, pages: prevEntry.pages },
      historyIndex: historyIndex - 1,
    }));
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex >= history.length - 1) return;
    
    const nextEntry = history[historyIndex + 1];
    set(state => ({
      project: { ...state.project, pages: nextEntry.pages },
      historyIndex: historyIndex + 1,
    }));
  },

  // Clipboard actions
  copyNode: (id) => {
    const node = get().getNodeById(id);
    if (node) set({ clipboard: cloneNode(node) });
  },

  cutNode: (id) => {
    get().copyNode(id);
    get().deleteNode(id);
  },

  pasteNode: (parentId) => {
    const { clipboard } = get();
    if (!clipboard) return;
    
    const pasted = cloneNode(clipboard);
    
    set(state => {
      const currentPage = state.project.pages.find(p => p.id === state.currentPageId)!;
      let newNodes: DesignNode[];
      
      if (parentId) {
        newNodes = updateNodeById(currentPage.nodes, parentId, (node) => ({
          ...node,
          children: [...node.children, pasted],
        }));
      } else {
        newNodes = [...currentPage.nodes, pasted];
      }
      
      return {
        project: {
          ...state.project,
          pages: state.project.pages.map(p =>
            p.id === state.currentPageId ? { ...p, nodes: newNodes } : p
          ),
          updatedAt: new Date().toISOString(),
        },
        editor: { ...state.editor, selectedNodeId: pasted.id },
      };
    });
    
    get().saveHistory('Pasted element');
  },

  // AI actions
  setGenerating: (value) => set({ isGenerating: value }),
  
  setSuggestions: (suggestions) => set({ aiSuggestions: suggestions }),
  
  applyAINodes: (nodes) => {
    set(state => {
      const currentPage = state.project.pages.find(p => p.id === state.currentPageId)!;
      return {
        project: {
          ...state.project,
          pages: state.project.pages.map(p =>
            p.id === state.currentPageId
              ? { ...p, nodes: [...currentPage.nodes, ...nodes] }
              : p
          ),
          updatedAt: new Date().toISOString(),
        },
        isGenerating: false,
      };
    });
    get().saveHistory('Applied AI-generated design');
  },

  // Getters
  getCurrentPage: () => {
    const { project, currentPageId } = get();
    return project.pages.find(p => p.id === currentPageId) || project.pages[0];
  },

  getSelectedNode: () => {
    const { editor } = get();
    if (!editor.selectedNodeId) return null;
    return get().getNodeById(editor.selectedNodeId);
  },

  getNodeById: (id) => {
    const currentPage = get().getCurrentPage();
    return findNodeById(currentPage.nodes, id);
  },
}));
