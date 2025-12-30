// ============================================
// Props Editor - Edit component-specific props
// ============================================

import type { DesignNode, ComponentProps } from '../../types';

interface PropsEditorProps {
  node: DesignNode;
  onChange: (props: Partial<ComponentProps>) => void;
}

interface PropFieldProps {
  label: string;
  value: unknown;
  onChange: (value: unknown) => void;
  type?: 'text' | 'textarea' | 'select' | 'checkbox';
  options?: { value: string; label: string }[];
  placeholder?: string;
}

function PropField({ label, value, onChange, type = 'text', options, placeholder }: PropFieldProps) {
  if (type === 'checkbox') {
    return (
      <div className="flex items-center justify-between">
        <label className="text-xs text-gray-600">{label}</label>
        <input
          type="checkbox"
          checked={!!value}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 rounded border-gray-300"
        />
      </div>
    );
  }
  
  if (type === 'select' && options) {
    return (
      <div className="flex items-center justify-between">
        <label className="text-xs text-gray-600">{label}</label>
        <select
          value={(value as string) || ''}
          onChange={(e) => onChange(e.target.value)}
          className="px-2 py-1 text-xs border border-gray-200 rounded bg-white"
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    );
  }
  
  if (type === 'textarea') {
    return (
      <div>
        <label className="text-xs text-gray-600 block mb-1">{label}</label>
        <textarea
          value={(value as string) || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded resize-none h-20"
        />
      </div>
    );
  }
  
  return (
    <div className="flex items-center justify-between">
      <label className="text-xs text-gray-600">{label}</label>
      <input
        type="text"
        value={(value as string) || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-32 px-2 py-1 text-xs border border-gray-200 rounded"
      />
    </div>
  );
}

export function PropsEditor({ node, onChange }: PropsEditorProps) {
  const props = node.props as Record<string, unknown>;
  
  const handleChange = (key: string, value: unknown) => {
    onChange({ [key]: value });
  };
  
  // Render props based on node type
  const renderProps = () => {
    switch (node.type) {
      case 'text':
      case 'paragraph':
      case 'heading':
        return (
          <>
            <PropField
              label="Contenu"
              value={props.content}
              onChange={(v) => handleChange('content', v)}
              type="textarea"
              placeholder="Entrez votre texte..."
            />
            <PropField
              label="Tag HTML"
              value={props.tag}
              onChange={(v) => handleChange('tag', v)}
              type="select"
              options={[
                { value: 'h1', label: 'H1' },
                { value: 'h2', label: 'H2' },
                { value: 'h3', label: 'H3' },
                { value: 'h4', label: 'H4' },
                { value: 'h5', label: 'H5' },
                { value: 'h6', label: 'H6' },
                { value: 'p', label: 'Paragraph' },
                { value: 'span', label: 'Span' },
              ]}
            />
          </>
        );
      
      case 'button':
        return (
          <>
            <PropField
              label="Label"
              value={props.label}
              onChange={(v) => handleChange('label', v)}
              placeholder="Button text"
            />
            <PropField
              label="Variante"
              value={props.variant}
              onChange={(v) => handleChange('variant', v)}
              type="select"
              options={[
                { value: 'primary', label: 'Primary' },
                { value: 'secondary', label: 'Secondary' },
                { value: 'outline', label: 'Outline' },
                { value: 'ghost', label: 'Ghost' },
                { value: 'link', label: 'Link' },
              ]}
            />
            <PropField
              label="Taille"
              value={props.size}
              onChange={(v) => handleChange('size', v)}
              type="select"
              options={[
                { value: 'sm', label: 'Small' },
                { value: 'md', label: 'Medium' },
                { value: 'lg', label: 'Large' },
              ]}
            />
            <PropField
              label="Désactivé"
              value={props.disabled}
              onChange={(v) => handleChange('disabled', v)}
              type="checkbox"
            />
          </>
        );
      
      case 'image':
        return (
          <>
            <PropField
              label="URL Source"
              value={props.src}
              onChange={(v) => handleChange('src', v)}
              placeholder="https://..."
            />
            <PropField
              label="Alt Text"
              value={props.alt}
              onChange={(v) => handleChange('alt', v)}
              placeholder="Description"
            />
            <PropField
              label="Object Fit"
              value={props.objectFit}
              onChange={(v) => handleChange('objectFit', v)}
              type="select"
              options={[
                { value: 'cover', label: 'Cover' },
                { value: 'contain', label: 'Contain' },
                { value: 'fill', label: 'Fill' },
                { value: 'none', label: 'None' },
              ]}
            />
          </>
        );
      
      case 'input':
        return (
          <>
            <PropField
              label="Placeholder"
              value={props.placeholder}
              onChange={(v) => handleChange('placeholder', v)}
              placeholder="Entrez..."
            />
            <PropField
              label="Type"
              value={props.type}
              onChange={(v) => handleChange('type', v)}
              type="select"
              options={[
                { value: 'text', label: 'Text' },
                { value: 'email', label: 'Email' },
                { value: 'password', label: 'Password' },
                { value: 'number', label: 'Number' },
                { value: 'tel', label: 'Phone' },
                { value: 'url', label: 'URL' },
              ]}
            />
            <PropField
              label="Label"
              value={props.label}
              onChange={(v) => handleChange('label', v)}
              placeholder="Label"
            />
            <PropField
              label="Requis"
              value={props.required}
              onChange={(v) => handleChange('required', v)}
              type="checkbox"
            />
          </>
        );
      
      case 'container':
        return (
          <>
            <PropField
              label="Max Width"
              value={props.maxWidth}
              onChange={(v) => handleChange('maxWidth', v)}
              type="select"
              options={[
                { value: 'sm', label: 'Small (640px)' },
                { value: 'md', label: 'Medium (768px)' },
                { value: 'lg', label: 'Large (1024px)' },
                { value: 'xl', label: 'XL (1280px)' },
                { value: '2xl', label: '2XL (1536px)' },
                { value: 'full', label: 'Full Width' },
              ]}
            />
            <PropField
              label="Centré"
              value={props.centered}
              onChange={(v) => handleChange('centered', v)}
              type="checkbox"
            />
          </>
        );
      
      default:
        return (
          <p className="text-xs text-gray-400 text-center py-4">
            Pas de propriétés spécifiques pour ce type
          </p>
        );
    }
  };
  
  return (
    <div className="space-y-3">
      {/* Node name */}
      <PropField
        label="Nom"
        value={node.name}
        onChange={() => {}} // Handled separately
        placeholder="Nom du composant"
      />
      
      <div className="border-t border-gray-100 pt-3">
        {renderProps()}
      </div>
    </div>
  );
}
