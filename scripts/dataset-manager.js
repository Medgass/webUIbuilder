#!/usr/bin/env node

/**
 * Dataset Manager CLI
 * Download, import, and manage training datasets
 */

import fs from 'fs';
import path from 'path';
import https from 'https';

const datasetsPath = path.join(process.cwd(), 'datasets');

// Ensure datasets directory exists
if (!fs.existsSync(datasetsPath)) {
  fs.mkdirSync(datasetsPath, { recursive: true });
}

// Available datasets to download
const availableDatasets = {
  'landing-pages': {
    name: 'Landing Pages Collection',
    size: '2.5 MB',
    url: 'https://datasets.example.com/landing-pages.json',
    free: true,
  },
  'ecommerce': {
    name: 'E-Commerce Designs',
    size: '1.8 MB',
    url: 'https://datasets.example.com/ecommerce.json',
    free: true,
  },
  'portfolios': {
    name: 'Portfolio & Creative',
    size: '1.2 MB',
    url: 'https://datasets.example.com/portfolios.json',
    free: true,
  },
  'blogs': {
    name: 'Blog & Content',
    size: '1.5 MB',
    url: 'https://datasets.example.com/blogs.json',
    free: true,
  },
  'dashboards': {
    name: 'Dashboard & Admin UI',
    size: '3.2 MB',
    url: 'https://datasets.example.com/dashboards.json',
    free: false,
  },
  'restaurants': {
    name: 'Restaurant & Food',
    size: '2.8 MB',
    url: 'https://datasets.example.com/restaurants.json',
    free: false,
  },
};

// CLI Commands
const command = process.argv[2];
const arg = process.argv[3];

switch (command) {
  case 'list':
    listDatasets();
    break;
  case 'download':
    downloadDataset(arg);
    break;
  case 'import':
    importDataset(arg);
    break;
  case 'info':
    getDatasetInfo(arg);
    break;
  case 'combine':
    combineDatasets(process.argv.slice(3));
    break;
  case 'export':
    exportDataset(arg, process.argv[4]);
    break;
  default:
    showHelp();
}

function listDatasets() {
  console.log('\n📊 Available Datasets:\n');
  
  Object.entries(availableDatasets).forEach(([id, dataset]) => {
    const status = dataset.free ? '✅ FREE' : '💎 PREMIUM';
    console.log(`  ${id}`);
    console.log(`    Name: ${dataset.name}`);
    console.log(`    Size: ${dataset.size}`);
    console.log(`    Status: ${status}\n`);
  });
}

function downloadDataset(id: string) {
  if (!id) {
    console.error('❌ Please specify a dataset ID');
    console.log('Usage: npm run download:dataset -- <dataset-id>');
    return;
  }

  const dataset = availableDatasets[id as keyof typeof availableDatasets];
  if (!dataset) {
    console.error(`❌ Dataset "${id}" not found`);
    listDatasets();
    return;
  }

  if (!dataset.free) {
    console.error(`💎 "${dataset.name}" is a premium dataset`);
    return;
  }

  console.log(`\n📥 Downloading ${dataset.name}...`);
  
  // In production, this would actually download from the URL
  // For now, we'll create a placeholder
  const filePath = path.join(datasetsPath, `${id}.json`);
  
  const mockDataset = {
    id: id,
    name: dataset.name,
    description: `Downloaded from datasets repository`,
    version: '1.0.0',
    createdAt: new Date().toISOString(),
    examples: [],
  };

  try {
    fs.writeFileSync(filePath, JSON.stringify(mockDataset, null, 2));
    console.log(`✅ Downloaded to: ${filePath}`);
  } catch (error) {
    console.error(`❌ Failed to download: ${error}`);
  }
}

function importDataset(filePath: string) {
  if (!filePath) {
    console.error('❌ Please specify a file path');
    console.log('Usage: npm run import:dataset -- ./path/to/dataset.json');
    return;
  }

  try {
    const fullPath = path.resolve(filePath);
    
    if (!fs.existsSync(fullPath)) {
      console.error(`❌ File not found: ${fullPath}`);
      return;
    }

    const content = fs.readFileSync(fullPath, 'utf-8');
    const dataset = JSON.parse(content);

    const destPath = path.join(datasetsPath, `${dataset.id}.json`);
    fs.copyFileSync(fullPath, destPath);

    console.log(`✅ Dataset imported successfully`);
    console.log(`   ID: ${dataset.id}`);
    console.log(`   Name: ${dataset.name}`);
    console.log(`   Examples: ${dataset.examples.length}`);
    console.log(`   Location: ${destPath}`);
  } catch (error) {
    console.error(`❌ Failed to import dataset: ${error}`);
  }
}

function getDatasetInfo(id: string) {
  if (!id) {
    console.error('❌ Please specify a dataset ID');
    return;
  }

  const filePath = path.join(datasetsPath, `${id}.json`);
  
  if (!fs.existsSync(filePath)) {
    console.error(`❌ Dataset "${id}" not found locally`);
    console.log('Download it first: npm run download:dataset -- ' + id);
    return;
  }

  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const dataset = JSON.parse(content);

    const categories = new Map<string, number>();
    const difficulties = new Map<string, number>();

    dataset.examples.forEach((ex: any) => {
      categories.set(ex.category, (categories.get(ex.category) || 0) + 1);
      difficulties.set(ex.difficulty, (difficulties.get(ex.difficulty) || 0) + 1);
    });

    console.log(`\n📊 Dataset Info: ${dataset.name}\n`);
    console.log(`  Version: ${dataset.version}`);
    console.log(`  Total Examples: ${dataset.examples.length}`);
    console.log(`  Categories:`);
    categories.forEach((count, cat) => {
      console.log(`    - ${cat}: ${count}`);
    });
    console.log(`  Difficulties:`);
    difficulties.forEach((count, diff) => {
      console.log(`    - ${diff}: ${count}`);
    });
  } catch (error) {
    console.error(`❌ Failed to read dataset: ${error}`);
  }
}

function combineDatasets(ids: string[]) {
  if (ids.length < 2) {
    console.error('❌ Please specify at least 2 dataset IDs to combine');
    return;
  }

  const combined = {
    id: `combined-${Date.now()}`,
    name: 'Combined Dataset',
    description: `Combined from: ${ids.join(', ')}`,
    version: '1.0.0',
    createdAt: new Date().toISOString(),
    examples: [] as any[],
  };

  ids.forEach(id => {
    const filePath = path.join(datasetsPath, `${id}.json`);
    
    if (!fs.existsSync(filePath)) {
      console.warn(`⚠️  Dataset "${id}" not found, skipping...`);
      return;
    }

    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const dataset = JSON.parse(content);
      combined.examples.push(...(dataset.examples || []));
    } catch (error) {
      console.warn(`⚠️  Failed to read "${id}", skipping...`);
    }
  });

  const outPath = path.join(datasetsPath, `${combined.id}.json`);
  fs.writeFileSync(outPath, JSON.stringify(combined, null, 2));

  console.log(`\n✅ Datasets combined successfully`);
  console.log(`   Total examples: ${combined.examples.length}`);
  console.log(`   Output: ${outPath}`);
}

function exportDataset(id: string, format: string = 'json') {
  if (!id) {
    console.error('❌ Please specify a dataset ID');
    return;
  }

  const filePath = path.join(datasetsPath, `${id}.json`);
  
  if (!fs.existsSync(filePath)) {
    console.error(`❌ Dataset "${id}" not found`);
    return;
  }

  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const dataset = JSON.parse(content);

    let output = '';
    const outPath = path.join(datasetsPath, `${id}-export.${format}`);

    if (format === 'jsonl') {
      // Convert to JSONL format for OpenAI
      output = dataset.examples
        .map((ex: any) => JSON.stringify({
          prompt: `Design: ${ex.prompt}\n\nResponse:`,
          completion: ` ${JSON.stringify(ex.design)}`,
        }))
        .join('\n');
    } else if (format === 'csv') {
      // Convert to CSV
      const rows = dataset.examples.map((ex: any) => [
        `"${ex.prompt.replace(/"/g, '""')}"`,
        ex.category,
        ex.difficulty,
        ex.tags.join(';'),
      ]);
      output = ['prompt,category,difficulty,tags', ...rows.map(r => r.join(','))].join('\n');
    } else {
      output = JSON.stringify(dataset, null, 2);
    }

    fs.writeFileSync(outPath, output);
    console.log(`✅ Dataset exported successfully`);
    console.log(`   Format: ${format}`);
    console.log(`   Output: ${outPath}`);
  } catch (error) {
    console.error(`❌ Failed to export dataset: ${error}`);
  }
}

function showHelp() {
  console.log(`
AI Builder - Dataset Manager CLI

Usage:
  npm run dataset <command> [options]

Commands:
  list                    List all available datasets
  download <id>           Download a dataset
  import <path>           Import a dataset from file
  info <id>               Get dataset information
  combine <id1> <id2>...  Combine multiple datasets
  export <id> [format]    Export dataset (json|jsonl|csv)

Examples:
  npm run download:datasets              # Download all free datasets
  npm run download:dataset -- landing-pages
  npm run import:dataset -- ./data.json
  npm run dataset list
  npm run dataset info landing-pages
  npm run dataset combine landing-pages portfolios
  npm run dataset export landing-pages jsonl

For more info, visit: https://docs.example.com/datasets
  `);
}

console.log('✅ Dataset Manager Ready');
