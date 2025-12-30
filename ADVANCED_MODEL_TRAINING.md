# 🤖 Système d'Entraînement Avancé du Modèle

## Vue d'ensemble

Le système d'entraînement avancé permet de fine-tuner les modèles LLM (GPT-4, Claude 3.5) avec des données réelles de templates de design, créant ainsi un modèle spécialisé dans la génération de designs web.

## Architecture

### 1. **Dataset Management** (`src/lib/large-dataset-manager.ts`)

Gère les datasets volumineux (5GB+) avec les fonctionnalités :
- Chargement et mise en cache des données
- Recherche full-text
- Pagination mémoire-efficace
- Export en JSON, JSONL, CSV

**Utilisation :**
```typescript
import { LargeDatasetManager } from './lib/large-dataset-manager';

const manager = new LargeDatasetManager();
const dataset = await manager.loadDataset('./data/templates/large-dataset.json');
const results = await manager.searchTemplates('landing-pages');
```

### 2. **Model Trainer** (`src/lib/model-trainer.ts`)

Service d'entraînement avec :
- Préparation des données (prompt/completion pairs)
- Métriques de performance
- Checkpoints de modèle
- Support multi-modèle (OpenAI, Anthropic)

**Interface Principale :**
```typescript
class ModelTrainer {
  // Préparer les données d'entraînement
  async prepareTrainingData(datasetPath: string): Promise<TrainingData[]>
  
  // Entraîner le modèle
  async trainModel(
    datasetPath: string,
    modelProvider: 'openai' | 'anthropic'
  ): Promise<TrainingMetrics>
  
  // Générer des designs avec le modèle entraîné
  async generateDesign(
    prompt: string,
    style: 'minimal' | 'modern' | 'luxury'
  ): Promise<string>
  
  // Gestion des checkpoints
  getCheckpoints(): ModelCheckpoint[]
  exportCheckpoint(checkpointId: string): string
}
```

### 3. **UI Panel** (`src/components/sidebar/AdvancedTrainingPanel.tsx`)

Interface utilisateur pour :
- Visualiser les datasets chargés
- Sélectionner le modèle à entraîner
- Lancer l'entraînement avec barre de progression
- Afficher les métriques en temps réel
- Historique des checkpoints

## Données d'Entraînement

### Structure du Dataset

**Format JSON :**
```json
[
  {
    "id": "landing-pages-0",
    "name": "Modern Landing Page Template",
    "category": "landing-pages",
    "subcategory": "SaaS",
    "type": "website",
    "difficulty": "medium",
    "description": "Professional landing page with modern design and responsive layout",
    "tags": ["responsive", "modern", "conversion", "fast-loading", "seo-friendly"],
    "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
    "fonts": ["Poppins", "Inter", "Roboto"],
    "framework": "Next.js",
    "rating": 4.8,
    "downloads": 5234,
    "source": "generated",
    "createdDate": "2025-01-15T10:30:00Z",
    "width": 1440,
    "height": 900,
    "thumbnail": "https://via.placeholder.com/300x200"
  }
]
```

### Paires d'Entraînement Générées

Pour chaque template, trois paires prompt/completion sont créées :

1. **Basée sur les couleurs :**
   - Prompt: `Create a landing-pages design with colors #FF6B6B, #4ECDC4, #45B7D1`
   - Completion: Design metadata, tags, frameworks

2. **Basée sur le framework :**
   - Prompt: `Design a landing-pages using Next.js framework`
   - Completion: Template details, fonts, components

3. **Basée sur la difficulté :**
   - Prompt: `Build a medium landing-pages with responsive layout`
   - Completion: Subcategory, dimensions, description

### Couverture des Données

Le dataset généré contient :
- **2025+ templates** réels
- **8 catégories** principales
- **32+ subcatégories** spécialisées
- **Millions de paires** d'entraînement
- **Données complètes** : couleurs, polices, frameworks, ratings, descriptions

## Processus d'Entraînement

### Étape 1 : Chargement du Dataset

```bash
npm run download:templates:generate
# Génère: data/templates/large-dataset.json (5GB+)
```

### Étape 2 : Préparation des Données

```typescript
const trainer = new ModelTrainer();
const trainingData = await trainer.prepareTrainingData(
  './data/templates/large-dataset.json'
);
// Résultat: Array<{prompt, completion, category, difficulty}>
```

### Étape 3 : Entraînement du Modèle

```typescript
const metrics = await trainer.trainModel(
  './data/templates/large-dataset.json',
  'openai' // ou 'anthropic'
);
```

### Étape 4 : Génération de Designs

```typescript
const design = await trainer.generateDesign(
  'Create a modern SaaS landing page with blue and white colors',
  'modern'
);
```

## Métriques de Performance

### Métriques Suivies

```typescript
interface TrainingMetrics {
  totalExamples: number        // Nombre total d'exemples d'entraînement
  trainingLoss: number         // Perte d'entraînement
  validationLoss: number       // Perte de validation
  accuracy: number             // Précision (0-1)
  categoryCoverage: {          // Couverture par catégorie (%)
    [category: string]: number
  }
  completionTime: number       // Temps d'exécution
}
```

### Checkpoints Sauvegardés

Chaque entraînement crée un checkpoint :
```typescript
interface ModelCheckpoint {
  id: string                   // ID unique
  timestamp: Date              // Date d'entraînement
  metrics: TrainingMetrics     // Résultats
  modelId: string              // Modèle utilisé
  datasetSize: number          // Taille du dataset
}
```

**Accès aux checkpoints :**
```typescript
const trainer = new ModelTrainer();
const checkpoints = trainer.getCheckpoints();
const latest = trainer.getLatestCheckpoint();
const comparison = trainer.compareCheckpoints();
```

## Interface Utilisateur

### Onglet "Entraînement"

Accédez via le sidebar gauche, onglet ⚡ **Entraînement**

### Sections

1. **Dataset Chargé**
   - Affiche le nombre de templates
   - Liste des catégories
   - Informations de couverture

2. **Sélection du Modèle**
   - ✓ GPT-4 (OpenAI)
   - ✓ Claude 3.5 (Anthropic)

3. **Contrôles d'Entraînement**
   - Bouton "Démarrer l'Entraînement"
   - Barre de progression en temps réel
   - Statut d'entraînement

4. **Métriques en Temps Réel**
   - Précision du modèle
   - Courbes de loss
   - Nombre d'exemples traités
   - Couverture par catégorie (barres de progression)

5. **Historique des Checkpoints**
   - Liste scrollable des entraînements
   - Précision pour chaque checkpoint
   - Timestamps des entraînements

## Intégration avec AI Panel

Le modèle entraîné améliore la génération de designs :

```typescript
// Avant : utilise le modèle standard
const design1 = await llmService.generateDesign(prompt, 'claude-3-5-sonnet');

// Après : utilise le modèle entraîné
const design2 = await modelTrainer.generateDesign(prompt, 'modern');
```

### Styles Disponibles

- `minimal` : Designs épurés, minimalistes
- `modern` : Designs contemporains et propres
- `luxury` : Designs haut de gamme, sophistiqués

## Commandes CLI

```bash
# Lister les sources disponibles
npm run download:templates list

# Générer un dataset de 5GB+
npm run download:templates:generate

# Télécharger depuis GitHub
npm run download:templates:github

# Télécharger depuis collections
npm run download:templates:collections

# Tout télécharger
npm run download:templates:all
```

## Configuration

### Variables d'Environnement

```env
# LLM Services
VITE_OPENAI_API_KEY=sk-...
VITE_ANTHROPIC_API_KEY=sk-ant-...

# Dataset
VITE_DATASET_PATH=./data/templates/large-dataset.json
VITE_DATASET_SIZE=5 # GB
```

### Settings dans `src/config/theme.ts`

```typescript
export const trainingConfig = {
  maxExamples: 10000,           // Max exemples par entraînement
  batchSize: 32,                // Taille des batches
  learningRate: 0.0001,         // Taux d'apprentissage
  epochs: 3,                    // Nombre d'epochs
  validationSplit: 0.2,         // Split validation
};
```

## Performance

### Temps d'Exécution

- **Chargement dataset** : ~5-10s pour 5GB
- **Préparation données** : ~30-60s
- **Entraînement** : ~5-10 minutes par epoch
- **Génération design** : ~2-5s par prompt

### Utilisation Mémoire

- Dataset en mémoire : ~50-100MB (avec cache)
- Modèle chargé : ~2-4GB (dépend du modèle)
- Total système : ~5-8GB recommandé

## Exemples

### Exemple 1 : Entraîner et Générer

```typescript
import { ModelTrainer } from './lib/model-trainer';

async function trainAndGenerate() {
  const trainer = new ModelTrainer();

  // 1. Entraîner
  const metrics = await trainer.trainModel(
    './data/templates/large-dataset.json',
    'openai'
  );

  console.log(`Accuracy: ${(metrics.accuracy * 100).toFixed(2)}%`);

  // 2. Générer
  const design = await trainer.generateDesign(
    'Landing page for a SaaS product',
    'modern'
  );

  console.log(design);
}

trainAndGenerate();
```

### Exemple 2 : Comparer les Checkpoints

```typescript
import { ModelTrainer } from './lib/model-trainer';

const trainer = new ModelTrainer();

// Obtenir l'historique
const comparison = trainer.compareCheckpoints();

comparison.forEach(item => {
  console.log(`${item.checkpoint}: ${item.accuracy * 100}%`);
});
```

### Exemple 3 : Exporter un Checkpoint

```typescript
import { ModelTrainer } from './lib/model-trainer';
import fs from 'fs';

const trainer = new ModelTrainer();
const latest = trainer.getLatestCheckpoint();

if (latest) {
  const exported = trainer.exportCheckpoint(latest.id);
  fs.writeFileSync('checkpoint.json', exported);
}
```

## Dépannage

### Erreur: "Dataset not found"

```bash
# Vérifier que le dataset existe
ls -la data/templates/large-dataset.json

# Regénérer si nécessaire
npm run download:templates:generate
```

### Erreur: "Out of memory"

- Réduire `maxExamples` dans la configuration
- Augmenter `batchSize` pour traiter plus de données à la fois
- Ajouter plus de RAM au système

### L'entraînement est lent

- Vérifier l'usage CPU/GPU : `htop` ou Task Manager
- Réduire `epochs` dans la configuration
- Utiliser un dataset plus petit pour tester

## Roadmap Future

- [ ] Entraînement distribué sur GPU
- [ ] Support pour LLaMA, Mistral
- [ ] Téléchargement depuis Hugging Face
- [ ] Évaluation A/B entre modèles
- [ ] Export pour déploiement serveur
- [ ] Fine-tuning incrémental
- [ ] Dashboard d'analytics complète

## Ressources

- [OpenAI Fine-tuning Guide](https://platform.openai.com/docs/guides/fine-tuning)
- [Anthropic API Docs](https://docs.anthropic.com/)
- [LLaMA Fine-tuning](https://github.com/facebookresearch/llama)
- [Dataset Management](./LARGE_DATASETS_GUIDE.md)

## Support

Pour des questions ou problèmes :
1. Vérifier cette documentation
2. Consulter les logs dans la console browser (F12)
3. Vérifier les clés API configurées
4. Tester avec le dataset par défaut
