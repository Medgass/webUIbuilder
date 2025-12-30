import { llmService, LLMConfig } from './llm';
import { Dataset, TrainingConfig, TrainingProgress, TrainingExample } from './dataset';

export interface FineTuneJob {
  id: string;
  name: string;
  model: string;
  status: 'queued' | 'running' | 'succeeded' | 'failed';
  trainingFile: string;
  validationFile?: string;
  result?: {
    fineTunedModel: string;
    trainedTokens: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface TrainingMetrics {
  epoch: number;
  loss: number;
  validationLoss: number;
  accuracy: number;
  timeElapsed: number;
}

export class ModelTrainingService {
  private jobs: Map<string, FineTuneJob> = new Map();
  private metrics: Map<string, TrainingMetrics[]> = new Map();

  /**
   * Prepare training data in OpenAI JSONL format
   */
  prepareTrainingData(dataset: Dataset): string {
    const lines = dataset.examples.map(example => {
      const prompt = example.prompt;
      const completion = JSON.stringify({
        nodes: example.design,
        metadata: {
          category: example.category,
          tags: example.tags,
          difficulty: example.difficulty,
        },
      });

      return JSON.stringify({
        prompt: `Design request: ${prompt}\n\nDesign response:`,
        completion: ` ${completion}`,
      });
    });

    return lines.join('\n');
  }

  /**
   * Create a fine-tuning job with OpenAI
   */
  async createFineTuneJob(
    datasetName: string,
    dataset: Dataset,
    config: Partial<LLMConfig> = {}
  ): Promise<FineTuneJob> {
    const llmConfig = llmService.getConfig();
    
    if (!llmConfig.apiKey || llmConfig.provider !== 'openai') {
      throw new Error('OpenAI API key not configured');
    }

    try {
      // Prepare training data
      const trainingData = this.prepareTrainingData(dataset);
      
      // In a real implementation, upload file to OpenAI first
      // For now, we'll simulate the process
      
      const job: FineTuneJob = {
        id: `ft-${Date.now()}`,
        name: datasetName,
        model: llmConfig.model,
        status: 'queued',
        trainingFile: `file-${Date.now()}.jsonl`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      this.jobs.set(job.id, job);
      
      // Simulate async training
      this.simulateTraining(job, dataset.examples.length);
      
      return job;
    } catch (error) {
      throw new Error(`Failed to create fine-tune job: ${error}`);
    }
  }

  /**
   * Simulate training progress (in production, would poll OpenAI API)
   */
  private simulateTraining(job: FineTuneJob, exampleCount: number): void {
    job.status = 'running';
    
    const epochs = 3;
    const stepsPerEpoch = Math.ceil(exampleCount / 8); // batch size 8
    let currentStep = 0;
    const totalSteps = epochs * stepsPerEpoch;

    const trainingInterval = setInterval(() => {
      currentStep++;
      const progress = (currentStep / totalSteps) * 100;
      
      // Simulate decreasing loss
      const loss = 2.0 * Math.exp(-currentStep / totalSteps);
      const validationLoss = loss * 1.1;
      
      const metrics: TrainingMetrics = {
        epoch: Math.floor(currentStep / stepsPerEpoch),
        loss: parseFloat(loss.toFixed(4)),
        validationLoss: parseFloat(validationLoss.toFixed(4)),
        accuracy: parseFloat((Math.min(progress, 100) / 100).toFixed(4)),
        timeElapsed: Date.now(),
      };

      if (!this.metrics.has(job.id)) {
        this.metrics.set(job.id, []);
      }
      this.metrics.get(job.id)!.push(metrics);

      if (currentStep >= totalSteps) {
        clearInterval(trainingInterval);
        job.status = 'succeeded';
        job.result = {
          fineTunedModel: `ft:gpt-4:${Date.now()}`,
          trainedTokens: exampleCount * 100,
        };
        job.updatedAt = new Date().toISOString();
      } else {
        job.updatedAt = new Date().toISOString();
      }
    }, 1000); // Update every second
  }

  /**
   * Get training job by ID
   */
  getJob(jobId: string): FineTuneJob | undefined {
    return this.jobs.get(jobId);
  }

  /**
   * List all training jobs
   */
  getJobs(): FineTuneJob[] {
    return Array.from(this.jobs.values());
  }

  /**
   * Get training metrics for a job
   */
  getMetrics(jobId: string): TrainingMetrics[] {
    return this.metrics.get(jobId) || [];
  }

  /**
   * Cancel a training job
   */
  cancelJob(jobId: string): void {
    const job = this.jobs.get(jobId);
    if (job && (job.status === 'queued' || job.status === 'running')) {
      job.status = 'failed';
      job.updatedAt = new Date().toISOString();
    }
  }

  /**
   * Calculate training statistics
   */
  getTrainingStats(jobId: string) {
    const metrics = this.metrics.get(jobId) || [];
    
    if (metrics.length === 0) {
      return null;
    }

    const losses = metrics.map(m => m.loss);
    const validationLosses = metrics.map(m => m.validationLoss);
    
    return {
      totalSteps: metrics.length,
      finalLoss: losses[losses.length - 1],
      bestValidationLoss: Math.min(...validationLosses),
      averageLoss: losses.reduce((a, b) => a + b, 0) / losses.length,
      improvementRate: ((losses[0] - losses[losses.length - 1]) / losses[0] * 100).toFixed(2) + '%',
    };
  }

  /**
   * Export training metrics as CSV
   */
  exportMetricsAsCSV(jobId: string): string {
    const metrics = this.metrics.get(jobId) || [];
    
    const headers = 'Epoch,Step,Loss,Validation Loss,Accuracy,Time Elapsed\n';
    const rows = metrics.map((m, idx) => 
      `${m.epoch},${idx},${m.loss},${m.validationLoss},${m.accuracy},${m.timeElapsed}`
    ).join('\n');

    return headers + rows;
  }

  /**
   * Download trained model config
   */
  getModelConfig(jobId: string) {
    const job = this.jobs.get(jobId);
    
    if (!job || !job.result) {
      return null;
    }

    return {
      name: job.name,
      model: job.result.fineTunedModel,
      provider: 'openai',
      baseModel: job.model,
      trainedTokens: job.result.trainedTokens,
      trainingDate: job.updatedAt,
    };
  }
}

export const modelTrainingService = new ModelTrainingService();
