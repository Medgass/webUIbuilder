// ============================================
// Style Editor - Edit component styles
// ============================================

import { useBuilderStore } from '../../store';
import type { BaseStyles } from '../../types';

interface StyleEditorProps {
  styles: BaseStyles;
  onChange: (styles: Partial<BaseStyles>) => void;
}

interface StyleFieldProps {
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'color' | 'select';
  options?: { value: string; label: string }[];
}

function StyleField({ label, value, onChange, placeholder, type = 'text', options }: StyleFieldProps) {
  if (type === 'color') {
    return (
      <div className="flex items-center justify-between">
        <label className="text-xs text-gray-600">{label}</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={value || '#000000'}
            onChange={(e) => onChange(e.target.value)}
            className="w-8 h-8 rounded cursor-pointer border border-gray-200"
          />
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="#000000"
            className="w-20 px-2 py-1 text-xs border border-gray-200 rounded"
          />
        </div>
      </div>
    );
  }
  
  if (type === 'select' && options) {
    return (
      <div className="flex items-center justify-between">
        <label className="text-xs text-gray-600">{label}</label>
        <select
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="px-2 py-1 text-xs border border-gray-200 rounded bg-white"
        >
          <option value="">—</option>
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    );
  }
  
  return (
    <div className="flex items-center justify-between">
      <label className="text-xs text-gray-600">{label}</label>
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-24 px-2 py-1 text-xs border border-gray-200 rounded"
      />
    </div>
  );
}

export function StyleEditor({ styles, onChange }: StyleEditorProps) {
  const handleChange = (key: keyof BaseStyles, value: string) => {
    onChange({ [key]: value || undefined });
  };
  
  return (
    <div className="space-y-4">
      {/* Layout */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Layout
        </h4>
        <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <StyleField
            label="Display"
            value={styles.display}
            onChange={(v) => handleChange('display', v)}
            type="select"
            options={[
              { value: 'block', label: 'Block' },
              { value: 'flex', label: 'Flex' },
              { value: 'grid', label: 'Grid' },
              { value: 'inline', label: 'Inline' },
              { value: 'none', label: 'None' },
            ]}
          />
          {styles.display === 'flex' && (
            <>
              <StyleField
                label="Direction"
                value={styles.flexDirection}
                onChange={(v) => handleChange('flexDirection', v)}
                type="select"
                options={[
                  { value: 'row', label: 'Row' },
                  { value: 'column', label: 'Column' },
                  { value: 'row-reverse', label: 'Row Reverse' },
                  { value: 'column-reverse', label: 'Column Reverse' },
                ]}
              />
              <StyleField
                label="Justify"
                value={styles.justifyContent}
                onChange={(v) => handleChange('justifyContent', v)}
                type="select"
                options={[
                  { value: 'start', label: 'Start' },
                  { value: 'center', label: 'Center' },
                  { value: 'end', label: 'End' },
                  { value: 'between', label: 'Space Between' },
                  { value: 'around', label: 'Space Around' },
                ]}
              />
              <StyleField
                label="Align"
                value={styles.alignItems}
                onChange={(v) => handleChange('alignItems', v)}
                type="select"
                options={[
                  { value: 'start', label: 'Start' },
                  { value: 'center', label: 'Center' },
                  { value: 'end', label: 'End' },
                  { value: 'stretch', label: 'Stretch' },
                ]}
              />
              <StyleField
                label="Gap"
                value={styles.gap}
                onChange={(v) => handleChange('gap', v)}
                placeholder="16px"
              />
            </>
          )}
        </div>
      </div>
      
      {/* Size */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Dimensions
        </h4>
        <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <StyleField
            label="Width"
            value={styles.width}
            onChange={(v) => handleChange('width', v)}
            placeholder="auto"
          />
          <StyleField
            label="Height"
            value={styles.height}
            onChange={(v) => handleChange('height', v)}
            placeholder="auto"
          />
          <StyleField
            label="Min Height"
            value={styles.minHeight}
            onChange={(v) => handleChange('minHeight', v)}
            placeholder="0"
          />
          <StyleField
            label="Max Width"
            value={styles.maxWidth}
            onChange={(v) => handleChange('maxWidth', v)}
            placeholder="none"
          />
        </div>
      </div>
      
      {/* Spacing */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Espacement
        </h4>
        <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <StyleField
            label="Padding"
            value={styles.padding}
            onChange={(v) => handleChange('padding', v)}
            placeholder="0px"
          />
          <StyleField
            label="Margin"
            value={styles.margin}
            onChange={(v) => handleChange('margin', v)}
            placeholder="0px"
          />
        </div>
      </div>
      
      {/* Colors */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Couleurs
        </h4>
        <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <StyleField
            label="Background"
            value={styles.backgroundColor}
            onChange={(v) => handleChange('backgroundColor', v)}
            type="color"
          />
          <StyleField
            label="Text Color"
            value={styles.color}
            onChange={(v) => handleChange('color', v)}
            type="color"
          />
        </div>
      </div>
      
      {/* Typography */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Typographie
        </h4>
        <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <StyleField
            label="Font Size"
            value={styles.fontSize}
            onChange={(v) => handleChange('fontSize', v)}
            placeholder="16px"
          />
          <StyleField
            label="Font Weight"
            value={styles.fontWeight}
            onChange={(v) => handleChange('fontWeight', v)}
            type="select"
            options={[
              { value: '400', label: 'Normal' },
              { value: '500', label: 'Medium' },
              { value: '600', label: 'Semibold' },
              { value: '700', label: 'Bold' },
              { value: '800', label: 'Extra Bold' },
            ]}
          />
          <StyleField
            label="Text Align"
            value={styles.textAlign}
            onChange={(v) => handleChange('textAlign', v)}
            type="select"
            options={[
              { value: 'left', label: 'Left' },
              { value: 'center', label: 'Center' },
              { value: 'right', label: 'Right' },
            ]}
          />
          <StyleField
            label="Line Height"
            value={styles.lineHeight}
            onChange={(v) => handleChange('lineHeight', v)}
            placeholder="1.5"
          />
        </div>
      </div>
      
      {/* Border */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Bordure
        </h4>
        <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <StyleField
            label="Border Width"
            value={styles.borderWidth}
            onChange={(v) => handleChange('borderWidth', v)}
            placeholder="0px"
          />
          <StyleField
            label="Border Color"
            value={styles.borderColor}
            onChange={(v) => handleChange('borderColor', v)}
            type="color"
          />
          <StyleField
            label="Border Radius"
            value={styles.borderRadius}
            onChange={(v) => handleChange('borderRadius', v)}
            placeholder="0px"
          />
        </div>
      </div>
      
      {/* Effects */}
      <div>
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Effets
        </h4>
        <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
          <StyleField
            label="Box Shadow"
            value={styles.boxShadow}
            onChange={(v) => handleChange('boxShadow', v)}
            placeholder="none"
          />
          <StyleField
            label="Opacity"
            value={styles.opacity}
            onChange={(v) => handleChange('opacity', v)}
            placeholder="1"
          />
        </div>
      </div>
    </div>
  );
}
