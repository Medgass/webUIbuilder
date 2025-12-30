// ============================================
// AI UI Builder - Core Design Types
// ============================================

export type ComponentType =
  | 'container'
  | 'section'
  | 'row'
  | 'column'
  | 'text'
  | 'heading'
  | 'paragraph'
  | 'button'
  | 'image'
  | 'icon'
  | 'input'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'card'
  | 'navbar'
  | 'footer'
  | 'hero'
  | 'feature'
  | 'testimonial'
  | 'pricing'
  | 'cta'
  | 'divider'
  | 'spacer';

// Base styles shared by all components
export interface BaseStyles {
  // Layout
  width?: string;
  height?: string;
  minWidth?: string;
  minHeight?: string;
  maxWidth?: string;
  maxHeight?: string;
  
  // Spacing
  padding?: string;
  paddingTop?: string;
  paddingRight?: string;
  paddingBottom?: string;
  paddingLeft?: string;
  margin?: string;
  marginTop?: string;
  marginRight?: string;
  marginBottom?: string;
  marginLeft?: string;
  
  // Flexbox
  display?: 'flex' | 'block' | 'inline' | 'inline-flex' | 'grid' | 'none';
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  justifyContent?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  alignItems?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  gap?: string;
  flexWrap?: 'wrap' | 'nowrap' | 'wrap-reverse';
  flex?: string;
  
  // Colors
  backgroundColor?: string;
  color?: string;
  
  // Border
  borderWidth?: string;
  borderColor?: string;
  borderStyle?: 'solid' | 'dashed' | 'dotted' | 'none';
  borderRadius?: string;
  
  // Typography
  fontSize?: string;
  fontWeight?: string;
  fontFamily?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  lineHeight?: string;
  letterSpacing?: string;
  textDecoration?: 'none' | 'underline' | 'line-through';
  
  // Effects
  opacity?: string;
  boxShadow?: string;
  
  // Position
  position?: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  zIndex?: string;
  
  // Overflow
  overflow?: 'visible' | 'hidden' | 'scroll' | 'auto';
  
  // Cursor
  cursor?: string;
}

// Component-specific properties
export interface TextProps {
  content: string;
  tag?: 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: string; // Action identifier
}

export interface ImageProps {
  src: string;
  alt: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none';
}

export interface InputProps {
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  label?: string;
  required?: boolean;
}

export interface ContainerProps {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  centered?: boolean;
}

export interface IconProps {
  name: string;
  size?: number;
}

// Union of all component props
export type ComponentProps = 
  | TextProps 
  | ButtonProps 
  | ImageProps 
  | InputProps 
  | ContainerProps
  | IconProps
  | Record<string, unknown>;

// Design Node - The core building block
export interface DesignNode {
  id: string;
  type: ComponentType;
  name: string;
  props: ComponentProps;
  styles: BaseStyles;
  children: DesignNode[];
  locked?: boolean;
  hidden?: boolean;
  // Responsive styles
  responsive?: {
    tablet?: Partial<BaseStyles>;
    mobile?: Partial<BaseStyles>;
  };
}

// Page structure
export interface Page {
  id: string;
  name: string;
  slug: string;
  nodes: DesignNode[];
  meta?: {
    title?: string;
    description?: string;
  };
}

// Design Project
export interface Project {
  id: string;
  name: string;
  pages: Page[];
  theme: Theme;
  createdAt: string;
  updatedAt: string;
}

// Theme / Design System
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
    destructive: string;
    success: string;
    warning: string;
  };
  typography: {
    fontFamily: string;
    headingFontFamily?: string;
    baseFontSize: string;
    headingSizes: {
      h1: string;
      h2: string;
      h3: string;
      h4: string;
      h5: string;
      h6: string;
    };
  };
  spacing: {
    unit: number; // Base unit in pixels
    scale: number[]; // Multipliers: [0.25, 0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16]
  };
  borderRadius: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
  shadows: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

// AI Prompt types
export interface AIPrompt {
  text: string;
  context?: {
    currentPage?: Page;
    theme?: Theme;
    selectedNode?: DesignNode;
  };
}

export interface AIGenerationResult {
  nodes: DesignNode[];
  suggestions?: string[];
  appliedTheme?: Partial<Theme>;
}

// Editor state
export interface EditorState {
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  zoom: number;
  panX: number;
  panY: number;
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
  devicePreview: 'desktop' | 'tablet' | 'mobile';
}

// History for undo/redo
export interface HistoryEntry {
  timestamp: number;
  pages: Page[];
  description: string;
}

// Collaboration
export interface Collaborator {
  id: string;
  name: string;
  color: string;
  cursor?: { x: number; y: number };
  selectedNodeId?: string;
}
