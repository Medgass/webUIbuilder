import React, { useState, useEffect } from 'react';
import {
  Activity,
  Download,
  Play,
  BarChart3,
  Zap,
  Save,
  TrendingUp,
} from 'lucide-react';
import { modelTrainer, type TrainingMetrics, type ModelCheckpoint } from '../../lib/model-trainer';

export interface AdvancedTrainingPanelProps {
  isCollapsed?: boolean;
}

export const AdvancedTrainingPanel: React.FC<AdvancedTrainingPanelProps> = ({
  isCollapsed = false,
}) => {
  const [isTraining, setIsTraining] = useState(false);
  const [metrics, setMetrics] = useState<TrainingMetrics | null>(null);
  const [checkpoints, setCheckpoints] = useState<ModelCheckpoint[]>([]);
  const [datasetInfo, setDatasetInfo] = useState<{
    size: number;
    templates: number;
    categories: string[];
  } | null>(null);
  const [selectedModel, setSelectedModel] = useState<'openai' | 'anthropic'>('openai');
  const [trainingProgress, setTrainingProgress] = useState(0);

  useEffect(() => {
    loadDatasetInfo();
    loadCheckpoints();
  }, []);

  const loadDatasetInfo = async () => {
    try {
      const response = await fetch('./data/templates/large-dataset.json');
      const dataset = (await response.json()) as any[];

      const categories = Array.from(new Set(dataset.map((t: any) => t.category))) as string[];

      setDatasetInfo({
        size: dataset.length,
        templates: dataset.length,
        categories,
      });
    } catch (error) {
      console.error('Error loading dataset:', error);
    }
  };

  const loadCheckpoints = () => {
    const ckpts = modelTrainer.getCheckpoints();
    setCheckpoints(ckpts);
  };

  const handleStartTraining = async () => {
    setIsTraining(true);
    setTrainingProgress(0);

    try {
      // Simulate training progress
      const progressInterval = setInterval(() => {
        setTrainingProgress((p) => Math.min(p + Math.random() * 30, 90));
      }, 1000);

      const result = await modelTrainer.trainModel(
        './data/templates/large-dataset.json',
        selectedModel
      );

      clearInterval(progressInterval);
      setTrainingProgress(100);
      setMetrics(result);
      loadCheckpoints();

      setTimeout(() => {
        setIsTraining(false);
        setTrainingProgress(0);
      }, 2000);
    } catch (error) {
      console.error('Training error:', error);
      setIsTraining(false);
    }
  };

  if (isCollapsed) {
    return (
      <div className="p-4 bg-gradient-to-b from-blue-50 to-blue-100 rounded-lg">
        <div className="flex items-center gap-2 text-blue-900">
          <Zap size={20} className="text-blue-600" />
          <span className="font-semibold">Entraînement IA</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Dataset Info */}
      {datasetInfo && (
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <Download size={18} className="text-blue-600" />
            Dataset Chargé
          </h3>
          <div className="space-y-2 text-sm text-blue-800">
            <p>📊 Templates: {datasetInfo.templates.toLocaleString()}</p>
            <p>🏷️ Catégories: {datasetInfo.categories.length}</p>
            <div className="text-xs mt-2 pt-2 border-t border-blue-200">
              {datasetInfo.categories.slice(0, 4).map((cat) => (
                <span key={cat} className="inline-block mr-2 mb-1">
                  • {cat}
                </span>
              ))}
              {datasetInfo.categories.length > 4 && (
                <span className="inline-block">
                  • +{datasetInfo.categories.length - 4} plus
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Model Selection */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Modèle à Entraîner
        </label>
        <div className="space-y-2">
          {(['openai', 'anthropic'] as const).map((model) => (
            <label
              key={model}
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer"
            >
              <input
                type="radio"
                checked={selectedModel === model}
                onChange={() => setSelectedModel(model)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">
                {model === 'openai' ? 'GPT-4 (OpenAI)' : 'Claude 3.5 (Anthropic)'}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Training Button */}
      <button
        onClick={handleStartTraining}
        disabled={isTraining}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition"
      >
        {isTraining ? (
          <>
            <Activity size={20} className="animate-spin" />
            Entraînement en cours...
          </>
        ) : (
          <>
            <Zap size={20} />
            Démarrer l'Entraînement
          </>
        )}
      </button>

      {/* Training Progress */}
      {isTraining && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-900 mb-2">Progression: {trainingProgress.toFixed(0)}%</p>
          <div className="w-full h-2 bg-blue-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300"
              style={{ width: `${trainingProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Metrics Display */}
      {metrics && (
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
          <h3 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
            <TrendingUp size={18} className="text-green-600" />
            Métriques d'Entraînement
          </h3>
          <div className="grid grid-cols-2 gap-3 text-sm text-green-800">
            <div>
              <p className="text-xs text-green-700">Précision</p>
              <p className="text-lg font-bold">{(metrics.accuracy * 100).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-green-700">Training Loss</p>
              <p className="text-lg font-bold">{metrics.trainingLoss.toFixed(3)}</p>
            </div>
            <div>
              <p className="text-xs text-green-700">Validation Loss</p>
              <p className="text-lg font-bold">{metrics.validationLoss.toFixed(3)}</p>
            </div>
            <div>
              <p className="text-xs text-green-700">Exemples</p>
              <p className="text-lg font-bold">{metrics.totalExamples.toLocaleString()}</p>
            </div>
          </div>

          {/* Category Coverage */}
          <div className="mt-4 pt-4 border-t border-green-200">
            <p className="text-xs font-semibold text-green-700 mb-2">Couverture par Catégorie</p>
            <div className="space-y-1">
              {Object.entries(metrics.categoryCoverage).map(([category, coverage]) => (
                <div key={category} className="flex justify-between items-center text-xs">
                  <span className="text-green-700 truncate">{category}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 bg-green-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-600"
                        style={{ width: `${coverage}%` }}
                      />
                    </div>
                    <span className="text-green-600 font-semibold w-8">{coverage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Checkpoints History */}
      {checkpoints.length > 0 && (
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Save size={18} className="text-gray-600" />
            Historique ({checkpoints.length})
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {checkpoints.map((checkpoint, idx) => (
              <div
                key={checkpoint.id}
                className="p-2 bg-gray-50 rounded text-xs text-gray-600 flex justify-between items-center"
              >
                <span className="font-mono">{idx + 1}. {checkpoint.id}</span>
                <span className="text-green-600 font-semibold">
                  {(checkpoint.metrics.accuracy * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-xs text-gray-600">
        <div className="flex items-center gap-2 mb-2">
          <BarChart3 size={16} className="text-gray-500" />
          <span className="font-semibold">Informations</span>
        </div>
        <p className="text-gray-600">
          Le modèle est entraîné sur des templates réels avec données complètes : couleurs, polices, layouts, et catégories.
        </p>
      </div>
    </div>
  );
};
