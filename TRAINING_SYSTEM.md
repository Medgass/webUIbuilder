# 🤖 Système d'Entraînement du Modèle IA

## 📋 Vue d'Ensemble

Le système d'entraînement permet de fine-tuner le modèle LLM avec des datasets de designs web personnalisés pour générer des designs plus précis et adaptés à vos besoins.

## 🏗️ Architecture

### Composants Principaux

```
┌─────────────────────────────────────────────┐
│         AI Builder Application              │
├─────────────────────────────────────────────┤
│                                             │
│  ┌──────────────────────────────────────┐  │
│  │   UI Components                      │  │
│  │  - ModelTrainingPanel                │  │
│  │  - DatasetManager                    │  │
│  │  - AIPanel                           │  │
│  └──────────────────────────────────────┘  │
│                   ↓                         │
│  ┌──────────────────────────────────────┐  │
│  │   Services (src/lib/)                │  │
│  │  - llmService (LLM API)              │  │
│  │  - modelTrainingService (Training)   │  │
│  │  - datasetManager (Datasets)         │  │
│  └──────────────────────────────────────┘  │
│                   ↓                         │
│  ┌──────────────────────────────────────┐  │
│  │   External APIs                      │  │
│  │  - OpenAI API (GPT-4)                │  │
│  │  - Anthropic API (Claude)            │  │
│  └──────────────────────────────────────┘  │
│                                             │
└─────────────────────────────────────────────┘
```

## 📁 Structure des Fichiers

```
src/
├── lib/
│   ├── llm.ts              # Service LLM (OpenAI, Anthropic)
│   ├── training.ts         # Service d'entraînement du modèle
│   ├── dataset.ts          # Gestion des datasets
│   └── index.ts            # Exports des services
│
├── components/
│   └── sidebar/
│       ├── AIPanel.tsx              # Génération avec AI
│       ├── ModelTrainingPanel.tsx   # Interface d'entraînement
│       └── DatasetManager.tsx       # Gestion des datasets
│
├── store/
│   └── builderStore.ts     # État global Zustand
│
└── types/
    └── design.ts           # Types pour designs et nœuds

scripts/
└── dataset-manager.js      # CLI pour gérer datasets

docs/
├── MODEL_TRAINING_GUIDE_FR.md
└── DATASETS_DOWNLOAD.md
```

## 🔄 Flux de Travail

### 1️⃣ Préparer le Dataset

```typescript
// Créer des exemples d'entraînement
const example: TrainingExample = {
  id: uuid(),
  prompt: "Créer une landing page SaaS...",
  design: [/* DesignNode[] */],
  category: 'landing',
  tags: ['saas', 'modern'],
  difficulty: 'medium',
  createdAt: new Date().toISOString(),
};

// Ajouter au dataset
datasetManager.addExample(datasetId, example);
```

### 2️⃣ Démarrer l'Entraînement

```typescript
// Créer un job d'entraînement
const job = await modelTrainingService.createFineTuneJob(
  'Mon Entraînement',
  dataset,
  {
    apiKey: 'your-api-key',
    provider: 'openai',
    model: 'gpt-4-turbo',
  }
);

// Monitorer la progression
const metrics = modelTrainingService.getMetrics(job.id);
```

### 3️⃣ Utiliser le Modèle Entraîné

```typescript
// Récupérer la configuration du modèle entraîné
const modelConfig = modelTrainingService.getModelConfig(jobId);

// Configurer le LLM Service
llmService.setConfig({
  model: modelConfig.model,
  provider: 'openai',
  apiKey: 'your-api-key',
});

// Générer des designs avec le modèle entraîné
const result = await llmService.generateDesign(
  'Créer une landing page SaaS',
  { style: 'modern', mood: 'professional' }
);
```

## 📊 Datasets par Défaut

### Landing Pages
- 28+ exemples
- Catégories: SaaS, Startup, Minimal, Luxury
- Difficultés variées

### E-Commerce
- 14+ exemples
- Catégories: Fashion, Electronics
- Designs modernes

### Portfolios
- 8+ exemples
- Catégories: Creative, Professional
- Styles variés

### Blogs
- 12+ exemples
- Catégories: Magazine, News, Personal
- Layouts diversifiés

## ⚙️ Configuration LLM

### OpenAI Configuration

```typescript
llmService.setConfig({
  apiKey: 'sk-...',
  provider: 'openai',
  model: 'gpt-4-turbo',
  maxTokens: 3000,
});
```

### Anthropic Configuration

```typescript
llmService.setConfig({
  apiKey: 'sk-ant-...',
  provider: 'anthropic',
  model: 'claude-3-opus',
  maxTokens: 3000,
});
```

### Configuration Mock (Local)

```typescript
llmService.setConfig({
  provider: 'mock',
  model: 'gpt-4',
  maxTokens: 3000,
});
// Aucune clé API requise, génération locale
```

## 🎯 Cas d'Usage

### Cas 1: Fine-tuning pour un Domaine Spécifique

```bash
# Créer un dataset personnalisé
1. Ouvrir Dataset Manager
2. Créer un nouveau dataset "Real Estate"
3. Ajouter 20-30 exemples de sites immobiliers
4. Entraîner le modèle
```

### Cas 2: Amélioration Continue

```bash
# Après chaque utilisation
1. Exporter les meilleurs designs générés
2. Les ajouter au dataset d'entraînement
3. Réentraîner le modèle
4. Évaluer les améliorations
```

### Cas 3: Production avec Modèle Personnalisé

```typescript
// Déployer un modèle entraîné
const fineTunedModel = 'ft:gpt-4:yourorg:custom-designer:123456';

llmService.setConfig({
  model: fineTunedModel,
  provider: 'openai',
  apiKey: process.env.OPENAI_API_KEY,
});

// Utiliser en production
const designs = await llmService.generateDesign(
  'Créer une landing page immobilière',
  { style: 'luxury', mood: 'elegant' }
);
```

## 📈 Métriques et Monitoring

### Métriques d'Entraînement

```typescript
const stats = modelTrainingService.getTrainingStats(jobId);
// {
//   totalSteps: 72,
//   finalLoss: 0.1234,
//   bestValidationLoss: 0.1456,
//   averageLoss: 0.5678,
//   improvementRate: "94.23%"
// }
```

### Exporter les Métriques

```typescript
// CSV avec tous les détails d'entraînement
const csv = modelTrainingService.exportMetricsAsCSV(jobId);
// Epoch,Step,Loss,Validation Loss,Accuracy,Time Elapsed
// 0,1,1.9856,2.1843,0.001,1703870123000
// 0,2,1.8234,1.9456,0.002,1703870124000
```

## 🔌 APIs Externes

### OpenAI Fine-Tuning
- Documentation: https://platform.openai.com/docs/guides/fine-tuning
- Modèles disponibles: gpt-4, gpt-3.5-turbo
- Coûts: ~$0.08-$0.24 par 1K tokens

### Anthropic Fine-Tuning
- Documentation: https://docs.anthropic.com
- Modèles disponibles: Claude 3 Opus, Sonnet
- Statut: À venir

## 🛠️ Outils CLI

```bash
# Télécharger datasets
npm run download:datasets

# Télécharger un dataset spécifique
npm run download:dataset -- landing-pages

# Importer un dataset JSON
npm run import:dataset -- ./dataset.json

# Lister les datasets locaux
npm run dataset list

# Informations sur un dataset
npm run dataset info landing-pages

# Combiner plusieurs datasets
npm run dataset combine landing-pages portfolios ecommerce

# Exporter un dataset
npm run dataset export landing-pages jsonl
```

## 💡 Bonnes Pratiques

### Pour l'Entraînement

1. **Qualité plutôt que Quantité**
   - 50 exemples de haute qualité > 500 exemples médiocres
   - Nettoyer les données avant l'entraînement

2. **Diversité des Données**
   - Inclure différents styles et domaines
   - Varier les niveaux de difficulté

3. **Hyperparamètres**
   - Learning rate: 0.0001 - 0.001
   - Epochs: 2 - 5
   - Batch size: 8 - 16

4. **Validation**
   - Garder 20% des données pour la validation
   - Monitorer la validation loss
   - Arrêter si l'overfitting se produit

### Pour la Production

1. **Versionning**
   - Garder l'historique des modèles entraînés
   - Tagger les versions performantes

2. **Monitoring**
   - Surveiller la qualité des générations
   - Collecter les feedback utilisateurs

3. **Optimisation**
   - Utiliser le caching quand possible
   - Batch les requêtes d'API

## 🐛 Dépannage

### L'entraînement est lent
- ✅ Réduire la taille du dataset
- ✅ Diminuer le nombre d'epochs
- ✅ Utiliser un batch size plus grand

### Modèle génère mal
- ✅ Augmenter la qualité des exemples
- ✅ Ajouter plus de diversité
- ✅ Vérifier les prompts

### Loss n'améliore pas
- ✅ Les données ne sont pas assez variées
- ✅ Augmenter le learning rate
- ✅ Modifier les hyperparamètres

## 📚 Ressources

- [OpenAI Fine-tuning Docs](https://platform.openai.com/docs/guides/fine-tuning)
- [Anthropic API Docs](https://docs.anthropic.com)
- [Zustand Store](https://github.com/pmndrs/zustand)
- [TypeScript Types](https://www.typescriptlang.org)

## 🚀 Prochaines Étapes

- [ ] Intégration OpenAI réelle
- [ ] Webhooks pour notifications
- [ ] Dashboard de monitoring
- [ ] Export vers Hugging Face
- [ ] Multi-language support
- [ ] Collaborative training
