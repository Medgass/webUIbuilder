import React, { useState, useEffect } from 'react';
import { Loader, Download, Upload, BarChart3, Zap, CheckCircle, AlertCircle } from 'lucide-react';
import { datasetManager, Dataset, TrainingExample } from '../../lib/dataset';
import { modelTrainingService, FineTuneJob } from '../../lib/training';

export const ModelTrainingPanel: React.FC = () => {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [selectedDataset, setSelectedDataset] = useState<string | null>(null);
  const [jobs, setJobs] = useState<FineTuneJob[]>([]);
  const [trainingName, setTrainingName] = useState('');
  const [isTraining, setIsTraining] = useState(false);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  useEffect(() => {
    setDatasets(datasetManager.getDatasets());
  }, []);

  const handleStartTraining = async () => {
    if (!selectedDataset || !trainingName.trim()) {
      alert('Please select a dataset and enter a training name');
      return;
    }

    const dataset = datasetManager.getDataset(selectedDataset);
    if (!dataset) return;

    setIsTraining(true);
    
    try {
      const job = await modelTrainingService.createFineTuneJob(trainingName, dataset);
      setJobs([...jobs, job]);
      setTrainingName('');
      
      // Update job status periodically
      const interval = setInterval(() => {
        const updatedJob = modelTrainingService.getJob(job.id);
        if (updatedJob) {
          setJobs(prev => prev.map(j => j.id === job.id ? updatedJob : j));
        }
        
        if (updatedJob?.status === 'succeeded' || updatedJob?.status === 'failed') {
          clearInterval(interval);
          setIsTraining(false);
        }
      }, 500);
    } catch (error) {
      alert('Training failed: ' + (error instanceof Error ? error.message : 'Unknown error'));
      setIsTraining(false);
    }
  };

  const handleExportMetrics = (jobId: string) => {
    const csv = modelTrainingService.exportMetricsAsCSV(jobId);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `training-metrics-${jobId}.csv`;
    a.click();
  };

  const handleCancelJob = (jobId: string) => {
    modelTrainingService.cancelJob(jobId);
    setJobs(jobs.map(j => j.id === jobId ? { ...j, status: 'failed' } : j));
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <h3 className="font-semibold text-gray-900">Model Training</h3>
        </div>
        <p className="text-xs text-gray-500">Fine-tune AI model with design datasets</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Dataset Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Select Dataset
          </label>
          <div className="space-y-2">
            {datasets.map(dataset => {
              const stats = datasetManager.getDatasetStats(dataset.id);
              return (
                <button
                  key={dataset.id}
                  onClick={() => setSelectedDataset(dataset.id)}
                  className={`w-full text-left p-3 rounded-lg border transition ${
                    selectedDataset === dataset.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-medium text-gray-900">{dataset.name}</h4>
                    <span className="inline-block px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                      {stats?.totalExamples || 0} examples
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">{dataset.description}</p>
                  {stats && (
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {Object.entries(stats.categories).map(([cat, count]) => (
                        <span key={cat} className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                          {cat}: {count}
                        </span>
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Training Configuration */}
        {selectedDataset && (
          <div className="space-y-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
            <h4 className="text-sm font-medium text-gray-900">Training Configuration</h4>
            
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1 block">
                Training Name
              </label>
              <input
                type="text"
                value={trainingName}
                onChange={(e) => setTrainingName(e.target.value)}
                placeholder="e.g., Landing Pages v2"
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <button
              onClick={handleStartTraining}
              disabled={isTraining || !trainingName.trim()}
              className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isTraining ? (
                <>
                  <Loader className="h-4 w-4 animate-spin" />
                  Training in progress...
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4" />
                  Start Training
                </>
              )}
            </button>
          </div>
        )}

        {/* Training Jobs */}
        {jobs.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-900">Training Jobs</h4>
            {jobs.map(job => {
              const metrics = modelTrainingService.getMetrics(job.id);
              const stats = modelTrainingService.getTrainingStats(job.id);
              const progress = metrics.length ? (metrics.length / 24) * 100 : 0;

              return (
                <div
                  key={job.id}
                  className="rounded-lg border border-gray-200 bg-white p-3"
                >
                  {/* Job Header */}
                  <button
                    onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {job.status === 'running' && (
                          <Loader className="h-4 w-4 text-blue-600 animate-spin" />
                        )}
                        {job.status === 'succeeded' && (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        )}
                        {job.status === 'failed' && (
                          <AlertCircle className="h-4 w-4 text-red-600" />
                        )}
                        <div>
                          <p className="font-medium text-gray-900">{job.name}</p>
                          <p className="text-xs text-gray-500">{job.id}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        job.status === 'running'
                          ? 'bg-blue-100 text-blue-700'
                          : job.status === 'succeeded'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {job.status}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    {job.status === 'running' && (
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>
                    )}

                    {/* Quick Stats */}
                    {stats && (
                      <div className="flex gap-2 text-xs text-gray-600">
                        <span>Loss: {stats.finalLoss.toFixed(4)}</span>
                        <span>•</span>
                        <span>Improvement: {stats.improvementRate}</span>
                      </div>
                    )}
                  </button>

                  {/* Expanded Details */}
                  {expandedJob === job.id && (
                    <div className="mt-3 pt-3 border-t border-gray-200 space-y-2">
                      {stats && (
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="p-2 bg-gray-50 rounded">
                            <p className="text-gray-600">Final Loss</p>
                            <p className="font-medium text-gray-900">{stats.finalLoss.toFixed(4)}</p>
                          </div>
                          <div className="p-2 bg-gray-50 rounded">
                            <p className="text-gray-600">Total Steps</p>
                            <p className="font-medium text-gray-900">{stats.totalSteps}</p>
                          </div>
                          <div className="p-2 bg-gray-50 rounded">
                            <p className="text-gray-600">Avg Loss</p>
                            <p className="font-medium text-gray-900">{stats.averageLoss.toFixed(4)}</p>
                          </div>
                          <div className="p-2 bg-gray-50 rounded">
                            <p className="text-gray-600">Best Val Loss</p>
                            <p className="font-medium text-gray-900">{stats.bestValidationLoss.toFixed(4)}</p>
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex gap-2">
                        {job.status === 'running' && (
                          <button
                            onClick={() => handleCancelJob(job.id)}
                            className="flex-1 px-2 py-1.5 rounded text-xs font-medium bg-red-100 text-red-700 hover:bg-red-200 transition"
                          >
                            Cancel
                          </button>
                        )}
                        {job.status === 'succeeded' && (
                          <>
                            <button
                              onClick={() => handleExportMetrics(job.id)}
                              className="flex-1 px-2 py-1.5 rounded text-xs font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 transition flex items-center justify-center gap-1"
                            >
                              <Download className="h-3 w-3" />
                              Export Metrics
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
