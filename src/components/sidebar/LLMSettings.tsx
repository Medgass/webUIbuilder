import React, { useState } from 'react';
import { Settings, X, Loader } from 'lucide-react';
import { llmService, LLMConfig } from '../../lib/llm';

interface LLMSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LLMSettings: React.FC<LLMSettingsProps> = ({ isOpen, onClose }) => {
  const [config, setConfig] = useState<LLMConfig>(llmService.getConfig());
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleChange = (field: keyof LLMConfig, value: any) => {
    setConfig({ ...config, [field]: value });
  };

  const handleSave = () => {
    llmService.setConfig(config);
    onClose();
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    try {
      const result = await llmService.generateDesign('Create a simple landing page', {
        style: 'modern',
      });

      if (result.nodes && result.nodes.length > 0) {
        setTestResult({
          success: true,
          message: `✓ Success! Generated ${result.nodes.length} nodes`,
        });
      } else {
        setTestResult({
          success: false,
          message: 'Generated design is empty',
        });
      }
    } catch (error) {
      setTestResult({
        success: false,
        message: error instanceof Error ? error.message : 'Test failed',
      });
    } finally {
      setTesting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 p-4">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">LLM Configuration</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4 p-4">
          {/* Provider */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Provider
            </label>
            <select
              value={config.provider}
              onChange={(e) => handleChange('provider', e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            >
              <option value="mock">Mock (Local/Free)</option>
              <option value="openai">OpenAI (GPT-4)</option>
              <option value="anthropic">Anthropic (Claude)</option>
            </select>
          </div>

          {/* API Key */}
          {config.provider !== 'mock' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                API Key
              </label>
              <input
                type="password"
                value={config.apiKey}
                onChange={(e) => handleChange('apiKey', e.target.value)}
                placeholder={`Enter your ${config.provider} API key`}
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <p className="mt-1 text-xs text-gray-500">
                {config.provider === 'openai' && 'Get it from https://platform.openai.com/api-keys'}
                {config.provider === 'anthropic' && 'Get it from https://console.anthropic.com/'}
              </p>
            </div>
          )}

          {/* Model */}
          {config.provider !== 'mock' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Model
              </label>
              <input
                type="text"
                value={config.model}
                onChange={(e) => handleChange('model', e.target.value)}
                placeholder="e.g., gpt-4-turbo"
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Max Tokens */}
          {config.provider !== 'mock' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Tokens: {config.maxTokens}
              </label>
              <input
                type="range"
                min="500"
                max="4000"
                step="100"
                value={config.maxTokens}
                onChange={(e) => handleChange('maxTokens', parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          )}

          {/* Info Box */}
          <div className="rounded-lg bg-blue-50 p-3">
            <p className="text-xs text-blue-900">
              {config.provider === 'mock'
                ? '✓ Using local mock AI generation. No API calls are made.'
                : `✓ Configured for ${config.provider}. Click "Test Connection" to verify.`}
            </p>
          </div>

          {/* Test Result */}
          {testResult && (
            <div
              className={`rounded-lg p-3 text-xs ${
                testResult.success
                  ? 'bg-green-50 text-green-900'
                  : 'bg-red-50 text-red-900'
              }`}
            >
              {testResult.message}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-2 border-t border-gray-200 p-4">
          {config.provider !== 'mock' && (
            <button
              onClick={handleTest}
              disabled={!config.apiKey || testing}
              className="flex items-center gap-2 rounded bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 disabled:opacity-50"
            >
              {testing && <Loader className="h-4 w-4 animate-spin" />}
              Test
            </button>
          )}
          <button
            onClick={onClose}
            className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
