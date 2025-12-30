#!/usr/bin/env node

/**
 * Template Source Manager v2.1
 * 
 * Utilitaire pour gérer plusieurs sources de templates
 * Actuellement supporte: UIHut.com
 * 
 * Usage:
 *   node scripts/template-sources.js add <source> <count>
 *   node scripts/template-sources.js list
 *   node scripts/template-sources.js stats
 */

const fs = require('fs');
const path = require('path');

const SOURCES_FILE = path.join(__dirname, '../data/template-sources.json');
const DATASET_FILE = path.join(__dirname, '../data/templates/large-dataset.json');

// Define available sources
const AVAILABLE_SOURCES = {
  'uihut': {
    name: 'UIHut.com',
    url: 'https://uihut.com',
    description: 'Professional UI kits and templates',
    count: 8,
    quality: '4.5-4.9',
    types: ['mobile', 'web'],
    enabled: true,
    lastUpdated: '2025-12-30'
  },
  'dribbble': {
    name: 'Dribbble',
    url: 'https://dribbble.com',
    description: 'Design inspiration and templates',
    count: 0,
    quality: '4.0-5.0',
    types: ['web', 'mobile', 'design'],
    enabled: false,
    lastUpdated: null
  },
  'github': {
    name: 'GitHub',
    url: 'https://github.com',
    description: 'Open source templates and themes',
    count: 0,
    quality: '3.5-4.5',
    types: ['web', 'component'],
    enabled: false,
    lastUpdated: null
  },
  'figma': {
    name: 'Figma Community',
    url: 'https://figma.com/community',
    description: 'Design system and UI templates',
    count: 0,
    quality: '4.0-4.8',
    types: ['design', 'component'],
    enabled: false,
    lastUpdated: null
  }
};

// Initialize sources file if doesn't exist
function initializeSourcesFile() {
  if (!fs.existsSync(SOURCES_FILE)) {
    const initialData = {
      version: '2.1',
      lastUpdated: new Date().toISOString(),
      sources: AVAILABLE_SOURCES
    };
    fs.mkdirSync(path.dirname(SOURCES_FILE), { recursive: true });
    fs.writeFileSync(SOURCES_FILE, JSON.stringify(initialData, null, 2));
    console.log('✅ Sources file initialized');
  }
}

// List all sources
function listSources() {
  console.log('\n📚 Available Template Sources:\n');
  
  for (const [key, source] of Object.entries(AVAILABLE_SOURCES)) {
    const status = source.enabled ? '✅' : '⏳';
    const count = source.count > 0 ? `${source.count} templates` : 'Not yet integrated';
    
    console.log(`${status} ${source.name}`);
    console.log(`   URL: ${source.url}`);
    console.log(`   Description: ${source.description}`);
    console.log(`   Templates: ${count}`);
    console.log(`   Quality: ${source.quality} ⭐`);
    console.log(`   Types: ${source.types.join(', ')}`);
    if (source.lastUpdated) {
      console.log(`   Last Updated: ${source.lastUpdated}`);
    }
    console.log();
  }
}

// Get statistics
function getStats() {
  const stats = {
    totalSources: Object.keys(AVAILABLE_SOURCES).length,
    enabledSources: Object.values(AVAILABLE_SOURCES).filter(s => s.enabled).length,
    totalTemplates: 0,
    bySource: {}
  };

  for (const [key, source] of Object.entries(AVAILABLE_SOURCES)) {
    stats.bySource[source.name] = {
      count: source.count,
      enabled: source.enabled,
      quality: source.quality
    };
    stats.totalTemplates += source.count;
  }

  console.log('\n📊 Template Sources Statistics:\n');
  console.log(`Total Sources: ${stats.totalSources}`);
  console.log(`Enabled Sources: ${stats.enabledSources}`);
  console.log(`Total Templates: ${stats.totalTemplates}\n`);
  
  console.log('Breakdown by source:');
  for (const [source, data] of Object.entries(stats.bySource)) {
    const status = data.enabled ? '✅' : '⏳';
    console.log(`  ${status} ${source}: ${data.count} templates (Quality: ${data.quality})`);
  }
}

// Add templates from a source
function addSource(sourceName, count) {
  if (!AVAILABLE_SOURCES[sourceName]) {
    console.error(`❌ Source "${sourceName}" not found`);
    return;
  }

  const source = AVAILABLE_SOURCES[sourceName];
  console.log(`\n⏳ Adding templates from ${source.name}...`);
  console.log(`📊 Count: ${count}`);
  
  // This would normally fetch from the actual source
  // For now, just update the configuration
  source.count += count;
  source.enabled = true;
  source.lastUpdated = new Date().toISOString();
  
  console.log(`✅ ${source.name} updated`);
  console.log(`   Total templates: ${source.count}`);
  
  // Save to file
  const data = {
    version: '2.1',
    lastUpdated: new Date().toISOString(),
    sources: AVAILABLE_SOURCES
  };
  fs.writeFileSync(SOURCES_FILE, JSON.stringify(data, null, 2));
}

// Show configuration
function showConfig() {
  console.log('\n⚙️  Template Sources Configuration:\n');
  
  const config = {
    datasetLocation: DATASET_FILE,
    sourceLocation: SOURCES_FILE,
    currentVersion: '2.1',
    enabledSources: Object.values(AVAILABLE_SOURCES)
      .filter(s => s.enabled)
      .map(s => s.name)
  };

  console.log(JSON.stringify(config, null, 2));
}

// Main command handler
function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  initializeSourcesFile();

  switch (command) {
    case 'list':
      listSources();
      break;
    case 'stats':
      getStats();
      break;
    case 'config':
      showConfig();
      break;
    case 'add':
      if (args.length < 3) {
        console.error('Usage: node template-sources.js add <source> <count>');
        process.exit(1);
      }
      addSource(args[1], parseInt(args[2]));
      break;
    case 'enable':
      if (!args[1]) {
        console.error('Usage: node template-sources.js enable <source>');
        process.exit(1);
      }
      if (AVAILABLE_SOURCES[args[1]]) {
        AVAILABLE_SOURCES[args[1]].enabled = true;
        console.log(`✅ ${AVAILABLE_SOURCES[args[1]].name} enabled`);
      } else {
        console.error(`❌ Source "${args[1]}" not found`);
      }
      break;
    case 'disable':
      if (!args[1]) {
        console.error('Usage: node template-sources.js disable <source>');
        process.exit(1);
      }
      if (AVAILABLE_SOURCES[args[1]]) {
        AVAILABLE_SOURCES[args[1]].enabled = false;
        console.log(`✅ ${AVAILABLE_SOURCES[args[1]].name} disabled`);
      } else {
        console.error(`❌ Source "${args[1]}" not found`);
      }
      break;
    default:
      console.log(`\n🎨 Template Source Manager v2.1\n`);
      console.log('Commands:');
      console.log('  list                   - List all available sources');
      console.log('  stats                  - Show statistics');
      console.log('  config                 - Show configuration');
      console.log('  add <source> <count>   - Add templates from source');
      console.log('  enable <source>        - Enable a source');
      console.log('  disable <source>       - Disable a source\n');
      listSources();
  }
}

main();
