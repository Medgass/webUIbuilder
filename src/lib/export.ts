// ============================================
// Export Service - Export designs to code
// ============================================

import type { DesignNode, Page, Project, Theme, BaseStyles } from '../types';

// ============================================
// JSON Export
// ============================================

export function exportToJSON(project: Project): string {
  return JSON.stringify(project, null, 2);
}

export function exportPageToJSON(page: Page): string {
  return JSON.stringify(page, null, 2);
}

// ============================================
// React/JSX Export
// ============================================

function stylesToTailwind(styles: BaseStyles): string {
  const classes: string[] = [];
  
  // Display
  if (styles.display === 'flex') classes.push('flex');
  if (styles.display === 'grid') classes.push('grid');
  if (styles.display === 'block') classes.push('block');
  if (styles.display === 'none') classes.push('hidden');
  
  // Flex direction
  if (styles.flexDirection === 'column') classes.push('flex-col');
  if (styles.flexDirection === 'row') classes.push('flex-row');
  
  // Justify content
  if (styles.justifyContent === 'center') classes.push('justify-center');
  if (styles.justifyContent === 'between') classes.push('justify-between');
  if (styles.justifyContent === 'start') classes.push('justify-start');
  if (styles.justifyContent === 'end') classes.push('justify-end');
  
  // Align items
  if (styles.alignItems === 'center') classes.push('items-center');
  if (styles.alignItems === 'start') classes.push('items-start');
  if (styles.alignItems === 'end') classes.push('items-end');
  
  // Flex wrap
  if (styles.flexWrap === 'wrap') classes.push('flex-wrap');
  
  // Text align
  if (styles.textAlign === 'center') classes.push('text-center');
  if (styles.textAlign === 'right') classes.push('text-right');
  if (styles.textAlign === 'left') classes.push('text-left');
  
  // Width
  if (styles.width === '100%') classes.push('w-full');
  
  // Height
  if (styles.height === '100%') classes.push('h-full');
  
  // Border radius
  if (styles.borderRadius) {
    const radiusMap: Record<string, string> = {
      '0': 'rounded-none',
      '4px': 'rounded',
      '8px': 'rounded-lg',
      '12px': 'rounded-xl',
      '16px': 'rounded-2xl',
      '9999px': 'rounded-full',
    };
    classes.push(radiusMap[styles.borderRadius] || 'rounded-lg');
  }
  
  // Font weight
  if (styles.fontWeight) {
    const weightMap: Record<string, string> = {
      '400': 'font-normal',
      '500': 'font-medium',
      '600': 'font-semibold',
      '700': 'font-bold',
      '800': 'font-extrabold',
    };
    classes.push(weightMap[styles.fontWeight] || '');
  }
  
  return classes.filter(Boolean).join(' ');
}

function nodeToJSX(node: DesignNode, indent: number = 0): string {
  const spaces = '  '.repeat(indent);
  const props = node.props as Record<string, unknown>;
  const tailwindClasses = stylesToTailwind(node.styles);
  
  // Generate inline style for properties not easily mapped to Tailwind
  const inlineStyles: string[] = [];
  if (node.styles.padding) inlineStyles.push(`padding: '${node.styles.padding}'`);
  if (node.styles.margin) inlineStyles.push(`margin: '${node.styles.margin}'`);
  if (node.styles.backgroundColor) inlineStyles.push(`backgroundColor: '${node.styles.backgroundColor}'`);
  if (node.styles.color) inlineStyles.push(`color: '${node.styles.color}'`);
  if (node.styles.fontSize) inlineStyles.push(`fontSize: '${node.styles.fontSize}'`);
  if (node.styles.gap) inlineStyles.push(`gap: '${node.styles.gap}'`);
  if (node.styles.minHeight) inlineStyles.push(`minHeight: '${node.styles.minHeight}'`);
  if (node.styles.maxWidth) inlineStyles.push(`maxWidth: '${node.styles.maxWidth}'`);
  if (node.styles.boxShadow) inlineStyles.push(`boxShadow: '${node.styles.boxShadow}'`);
  
  const styleAttr = inlineStyles.length > 0 
    ? ` style={{ ${inlineStyles.join(', ')} }}`
    : '';
  const classAttr = tailwindClasses ? ` className="${tailwindClasses}"` : '';
  
  switch (node.type) {
    case 'text':
    case 'paragraph':
    case 'heading': {
      const tag = props.tag || 'p';
      return `${spaces}<${tag}${classAttr}${styleAttr}>${props.content || ''}</${tag}>`;
    }
    
    case 'button':
      return `${spaces}<button${classAttr}${styleAttr}>${props.label || 'Button'}</button>`;
    
    case 'image':
      return `${spaces}<img src="${props.src || ''}" alt="${props.alt || ''}"${classAttr}${styleAttr} />`;
    
    case 'input':
      return `${spaces}<input type="${props.type || 'text'}" placeholder="${props.placeholder || ''}"${classAttr}${styleAttr} />`;
    
    case 'textarea':
      return `${spaces}<textarea placeholder="${props.placeholder || ''}"${classAttr}${styleAttr} />`;
    
    case 'divider':
      return `${spaces}<hr${classAttr}${styleAttr} />`;
    
    case 'spacer':
      return `${spaces}<div${classAttr}${styleAttr} aria-hidden="true" />`;
    
    default: {
      // Container types
      const tag = node.type === 'section' ? 'section' 
                : node.type === 'navbar' ? 'nav'
                : node.type === 'footer' ? 'footer'
                : 'div';
      
      if (node.children.length === 0) {
        return `${spaces}<${tag}${classAttr}${styleAttr} />`;
      }
      
      const childrenJSX = node.children.map(child => nodeToJSX(child, indent + 1)).join('\n');
      return `${spaces}<${tag}${classAttr}${styleAttr}>\n${childrenJSX}\n${spaces}</${tag}>`;
    }
  }
}

export function exportToReact(page: Page, componentName: string = 'GeneratedPage'): string {
  const jsx = page.nodes.map(node => nodeToJSX(node, 2)).join('\n');
  
  return `import React from 'react';

export function ${componentName}() {
  return (
    <div className="min-h-screen">
${jsx}
    </div>
  );
}

export default ${componentName};
`;
}

export function exportProjectToReact(project: Project): Record<string, string> {
  const files: Record<string, string> = {};
  
  // Export each page
  project.pages.forEach(page => {
    const componentName = page.name.replace(/\s+/g, '').replace(/[^a-zA-Z0-9]/g, '');
    const fileName = `${componentName}.tsx`;
    files[fileName] = exportToReact(page, componentName);
  });
  
  // Export theme
  files['theme.ts'] = `export const theme = ${JSON.stringify(project.theme, null, 2)};`;
  
  // Export index
  const imports = project.pages.map(page => {
    const name = page.name.replace(/\s+/g, '').replace(/[^a-zA-Z0-9]/g, '');
    return `export { ${name} } from './${name}';`;
  }).join('\n');
  
  files['index.ts'] = imports;
  
  return files;
}

// ============================================
// CSS Export
// ============================================

function stylesToCSS(styles: BaseStyles, selector: string): string {
  const props: string[] = [];
  
  if (styles.display) props.push(`display: ${styles.display}`);
  if (styles.flexDirection) props.push(`flex-direction: ${styles.flexDirection}`);
  if (styles.justifyContent) {
    const map: Record<string, string> = {
      start: 'flex-start', center: 'center', end: 'flex-end',
      between: 'space-between', around: 'space-around', evenly: 'space-evenly'
    };
    props.push(`justify-content: ${map[styles.justifyContent] || styles.justifyContent}`);
  }
  if (styles.alignItems) {
    const map: Record<string, string> = {
      start: 'flex-start', center: 'center', end: 'flex-end',
      stretch: 'stretch', baseline: 'baseline'
    };
    props.push(`align-items: ${map[styles.alignItems] || styles.alignItems}`);
  }
  if (styles.gap) props.push(`gap: ${styles.gap}`);
  if (styles.flexWrap) props.push(`flex-wrap: ${styles.flexWrap}`);
  
  if (styles.width) props.push(`width: ${styles.width}`);
  if (styles.height) props.push(`height: ${styles.height}`);
  if (styles.minWidth) props.push(`min-width: ${styles.minWidth}`);
  if (styles.minHeight) props.push(`min-height: ${styles.minHeight}`);
  if (styles.maxWidth) props.push(`max-width: ${styles.maxWidth}`);
  if (styles.maxHeight) props.push(`max-height: ${styles.maxHeight}`);
  
  if (styles.padding) props.push(`padding: ${styles.padding}`);
  if (styles.margin) props.push(`margin: ${styles.margin}`);
  
  if (styles.backgroundColor) props.push(`background-color: ${styles.backgroundColor}`);
  if (styles.color) props.push(`color: ${styles.color}`);
  
  if (styles.fontSize) props.push(`font-size: ${styles.fontSize}`);
  if (styles.fontWeight) props.push(`font-weight: ${styles.fontWeight}`);
  if (styles.fontFamily) props.push(`font-family: ${styles.fontFamily}`);
  if (styles.textAlign) props.push(`text-align: ${styles.textAlign}`);
  if (styles.lineHeight) props.push(`line-height: ${styles.lineHeight}`);
  
  if (styles.borderWidth) props.push(`border-width: ${styles.borderWidth}`);
  if (styles.borderColor) props.push(`border-color: ${styles.borderColor}`);
  if (styles.borderStyle) props.push(`border-style: ${styles.borderStyle}`);
  if (styles.borderRadius) props.push(`border-radius: ${styles.borderRadius}`);
  
  if (styles.boxShadow) props.push(`box-shadow: ${styles.boxShadow}`);
  if (styles.opacity) props.push(`opacity: ${styles.opacity}`);
  
  if (props.length === 0) return '';
  
  return `${selector} {\n  ${props.join(';\n  ')};\n}`;
}

function nodeToCSS(node: DesignNode, prefix: string = ''): string[] {
  const selector = prefix ? `${prefix} .${node.id}` : `.${node.id}`;
  const rules: string[] = [];
  
  const rule = stylesToCSS(node.styles, selector);
  if (rule) rules.push(rule);
  
  node.children.forEach(child => {
    rules.push(...nodeToCSS(child, selector));
  });
  
  return rules;
}

export function exportToCSS(page: Page): string {
  const rules: string[] = [];
  
  page.nodes.forEach(node => {
    rules.push(...nodeToCSS(node));
  });
  
  return rules.join('\n\n');
}

// ============================================
// HTML Export
// ============================================

function nodeToHTML(node: DesignNode, indent: number = 0): string {
  const spaces = '  '.repeat(indent);
  const props = node.props as Record<string, unknown>;
  
  // Build inline styles
  const styleEntries: string[] = [];
  Object.entries(node.styles).forEach(([key, value]) => {
    if (value) {
      const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      styleEntries.push(`${cssKey}: ${value}`);
    }
  });
  const styleAttr = styleEntries.length > 0 
    ? ` style="${styleEntries.join('; ')}"` 
    : '';
  const classAttr = ` class="${node.type} ${node.id}"`;
  
  switch (node.type) {
    case 'text':
    case 'paragraph':
    case 'heading': {
      const tag = props.tag || 'p';
      return `${spaces}<${tag}${classAttr}${styleAttr}>${props.content || ''}</${tag}>`;
    }
    
    case 'button':
      return `${spaces}<button${classAttr}${styleAttr}>${props.label || 'Button'}</button>`;
    
    case 'image':
      return `${spaces}<img src="${props.src || ''}" alt="${props.alt || ''}"${classAttr}${styleAttr} />`;
    
    case 'input':
      return `${spaces}<input type="${props.type || 'text'}" placeholder="${props.placeholder || ''}"${classAttr}${styleAttr} />`;
    
    case 'textarea':
      return `${spaces}<textarea placeholder="${props.placeholder || ''}"${classAttr}${styleAttr}></textarea>`;
    
    case 'divider':
      return `${spaces}<hr${classAttr}${styleAttr} />`;
    
    case 'spacer':
      return `${spaces}<div${classAttr}${styleAttr} aria-hidden="true"></div>`;
    
    default: {
      const tag = node.type === 'section' ? 'section' 
                : node.type === 'navbar' ? 'nav'
                : node.type === 'footer' ? 'footer'
                : 'div';
      
      if (node.children.length === 0) {
        return `${spaces}<${tag}${classAttr}${styleAttr}></${tag}>`;
      }
      
      const childrenHTML = node.children.map(child => nodeToHTML(child, indent + 1)).join('\n');
      return `${spaces}<${tag}${classAttr}${styleAttr}>\n${childrenHTML}\n${spaces}</${tag}>`;
    }
  }
}

export function exportToHTML(page: Page, theme: Theme): string {
  const body = page.nodes.map(node => nodeToHTML(node, 2)).join('\n');
  
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.meta?.title || page.name}</title>
  <meta name="description" content="${page.meta?.description || ''}">
  <style>
    :root {
      --color-primary: ${theme.colors.primary};
      --color-secondary: ${theme.colors.secondary};
      --color-accent: ${theme.colors.accent};
      --color-background: ${theme.colors.background};
      --color-foreground: ${theme.colors.foreground};
      --font-family: ${theme.typography.fontFamily};
    }
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: var(--font-family);
      background-color: var(--color-background);
      color: var(--color-foreground);
      min-height: 100vh;
    }
  </style>
</head>
<body>
${body}
</body>
</html>`;
}

// ============================================
// Download helpers
// ============================================

export function downloadFile(content: string, filename: string, type: string = 'text/plain') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadJSON(project: Project) {
  downloadFile(exportToJSON(project), `${project.name}.json`, 'application/json');
}

export function downloadHTML(page: Page, theme: Theme) {
  downloadFile(exportToHTML(page, theme), `${page.name}.html`, 'text/html');
}

export function downloadReact(page: Page) {
  const componentName = page.name.replace(/\s+/g, '');
  downloadFile(exportToReact(page, componentName), `${componentName}.tsx`, 'text/typescript');
}
