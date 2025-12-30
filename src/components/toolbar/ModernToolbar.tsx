import React from 'react';
import { Zap, Sparkles, BarChart3, Settings, Menu, X } from 'lucide-react';

interface ModernToolbarProps {
  onSettings: () => void;
  onExport: () => void;
  projectName: string;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const ModernToolbar: React.FC<ModernToolbarProps> = ({
  onSettings,
  onExport,
  projectName,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className={`border-b ${isDarkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
      {/* Main Toolbar */}
      <div className="max-w-full mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: Logo & Project */}
          <div className="flex items-center gap-3 flex-1">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <Sparkles className="h-5 w-5" />
              <span className="font-bold text-sm">AI Builder</span>
            </div>
            <div className="hidden md:block">
              <p className={`text-sm font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                {projectName}
              </p>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Design • Build • Export
              </p>
            </div>
          </div>

          {/* Center: Stats */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="text-center">
              <div className="flex items-center gap-1 text-xs font-semibold text-gray-500 mb-1">
                <BarChart3 className="h-4 w-4" />
                Components
              </div>
              <p className={`text-lg font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                24
              </p>
            </div>
            <div className="h-8 w-px bg-gray-200 dark:bg-gray-700"></div>
            <div className="text-center">
              <div className="flex items-center gap-1 text-xs font-semibold text-gray-500 mb-1">
                <Zap className="h-4 w-4" />
                AI Suggestions
              </div>
              <p className={`text-lg font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                8
              </p>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={onToggleDarkMode}
              className={`p-2 rounded-lg transition ${
                isDarkMode
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title="Toggle dark mode"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button
              onClick={onSettings}
              className={`p-2 rounded-lg transition ${
                isDarkMode
                  ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Settings className="h-5 w-5" />
            </button>
            <button
              onClick={onExport}
              className="ml-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg transition flex items-center gap-2"
            >
              <Zap className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>

          {/* Mobile Menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu Items */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-gray-200 space-y-2">
            <button
              onClick={() => {
                onToggleDarkMode();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-sm font-medium"
            >
              {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
            <button
              onClick={() => {
                onSettings();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-sm font-medium flex items-center gap-2"
            >
              <Settings className="h-4 w-4" />
              Settings
            </button>
            <button
              onClick={() => {
                onExport();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium"
            >
              <Zap className="h-4 w-4 inline mr-2" />
              Export
            </button>
          </div>
        )}
      </div>

      {/* Quick Stats Bar */}
      <div className={`px-4 py-2 ${isDarkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-blue-50 to-purple-50'} border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between max-w-full mx-auto flex-wrap gap-2">
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              ✓ Last saved: just now
            </span>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              📊 Pages: 1 of 1
            </span>
          </div>
          <span className="text-xs font-medium text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            💡 Tip: Use Ctrl+E to quick export
          </span>
        </div>
      </div>
    </div>
  );
};
