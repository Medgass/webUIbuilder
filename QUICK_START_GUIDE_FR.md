# 🚀 Guide Complet - Système d'IA pour Builder Web

## 📌 Résumé Exécutif

Vous avez maintenant un **système complet de création de designs web avec IA** incluant:

✅ **Génération IA** - OpenAI, Anthropic ou Mock
✅ **Entraînement du Modèle** - Fine-tuning avec vos datasets
✅ **Gestion des Datasets** - 100+ designs pré-configurés
✅ **Interface Complète** - UI moderne et intuitive
✅ **Export Multiformat** - JSON, React, HTML, CSS

---

## 🎯 1. CONFIGURATION INITIALE

### 1.1 Configuration du Modèle LLM

#### Option A: OpenAI (Recommandé)
```typescript
// src/components/sidebar/LLMSettings.tsx
1. Ouvrir "Settings" dans l'app
2. Choisir "OpenAI" comme provider
3. Entrer votre API key (sk-...)
4. Choisir le modèle (gpt-4-turbo)
5. Cliquer "Save"
```

**Obtenir une clé API:**
- Allez sur https://platform.openai.com/api-keys
- Créez une nouvelle clé
- Gardez-la secrète et sécurisée

#### Option B: Anthropic (Claude)
```typescript
1. Choisir "Anthropic" comme provider
2. Entrer votre API key Claude (sk-ant-...)
3. Choisir le modèle (claude-3-opus)
4. Sauvegarder
```

#### Option C: Mock (Local - Sans API)
```typescript
1. Choisir "Mock" comme provider
2. Aucune clé API requise
3. Génération locale sans coûts
4. Idéal pour le développement
```

### 1.2 Configuration de Base

Créer un fichier `.env.local`:
```bash
VITE_OPENAI_API_KEY=sk-your-key-here
VITE_ANTHROPIC_API_KEY=sk-ant-your-key-here
VITE_DEFAULT_PROVIDER=openai
```

---

## 🤖 2. UTILISER L'IA POUR GÉNÉRER DES DESIGNS

### 2.1 Génération Simple

```typescript
// Via l'interface
1. Ouvrir le panneau "AI Designer"
2. Entrer un prompt:
   "Créer une landing page SaaS moderne avec hero, features et pricing"
3. Choisir le style (modern, minimal, colorful, etc.)
4. Choisir l'ambiance (professional, elegant, playful, etc.)
5. Cliquer "Generate"
```

### 2.2 Prompts Efficaces

**Mauvais prompt:**
```
Faire une landing page
```

**Bon prompt:**
```
Créer une landing page SaaS pour un outil de productivité avec:
- Header sticky avec logo et CTA
- Section héro avec titre accrocheur et image
- 3 sections de features avec icônes
- Section pricing avec 3 plans
- Testimonials de clients
- CTA final
- Footer avec liens
Style: moderne, couleurs bleu et violet, responsive
```

### 2.3 Options de Génération

- **Style:** modern | classic | minimal | colorful | gradient
- **Mood:** professional | playful | elegant | energetic | minimalist
- **Responsive:** Automatique
- **Animations:** Incluses

---

## 📊 3. GESTION DES DATASETS

### 3.1 Datasets Pré-chargés

```
Landing Pages Collection (28+ designs)
├── SaaS Landing Pages
├── Startup Pages
├── Minimal Landing
└── Luxury Pages

E-Commerce Stores (14+ designs)
├── Fashion Stores
└── Electronics Stores

Portfolios & Creative (8+ designs)
├── Designer Portfolios
└── Developer Portfolios

Blog & Content (12+ designs)
├── Magazine Blogs
└── Personal Blogs
```

### 3.2 Importer un Dataset

```typescript
// Via l'interface
1. Ouvrir "Dataset Manager"
2. Cliquer "Add Example"
3. Entrer le prompt de design
4. Sélectionner la catégorie
5. Ajouter des tags (comma-separated)
6. Choisir le niveau de difficulté
7. Cliquer "Add Example"
```

### 3.3 Via le CLI

```bash
# Télécharger tous les datasets gratuits
npm run download:datasets

# Télécharger un dataset spécifique
npm run download:dataset -- landing-pages

# Importer votre dataset
npm run import:dataset -- ./my-dataset.json

# Lister les datasets
npm run dataset list

# Informations sur un dataset
npm run dataset info landing-pages

# Combiner plusieurs datasets
npm run dataset combine landing-pages portfolios ecommerce

# Exporter un dataset
npm run dataset export landing-pages jsonl
```

---

## 🎓 4. ENTRAÎNER LE MODÈLE

### 4.1 Processus d'Entraînement

```
┌─────────────────────────────────────┐
│ 1. Sélectionner Dataset             │
│    (Landing Pages, E-Commerce, etc) │
└────────────┬────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│ 2. Nommer l'Entraînement            │
│    (ex: "Landing v2")               │
└────────────┬────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│ 3. Cliquer "Start Training"         │
│    L'entraînement commence          │
└────────────┬────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│ 4. Monitorer la progression         │
│    Loss, Validation, Accuracy       │
└────────────┬────────────────────────┘
             ↓
┌─────────────────────────────────────┐
│ 5. Modèle Prêt!                     │
│    Utiliser pour générer            │
└─────────────────────────────────────┘
```

### 4.2 Étapes Détaillées

```typescript
1. Ouvrir "Model Training" panel
2. Sélectionner "Landing Pages Collection"
3. Entrer le nom: "SaaS v1"
4. Cliquer "Start Training"
   - Epoch 1/3: Loss 1.9234 → Val Loss 2.1432
   - Epoch 2/3: Loss 0.8432 → Val Loss 0.9234
   - Epoch 3/3: Loss 0.2345 → Val Loss 0.2876
5. Cliquer "Export Metrics" pour télécharger
6. Modèle entraîné → ft:gpt-4:yourorg:saas-v1
```

### 4.3 Métriques à Surveiller

| Métrique | Bon | Signification |
|----------|------|--|
| Loss Final | < 0.3 | Modèle a bien appris |
| Val Loss | > Loss | Normal, validation plus stricte |
| Improvement | > 80% | Significative réduction de loss |
| Temps | 2-5 min | Selon la taille du dataset |

### 4.4 Quand Réentraîner?

✅ **Réentraîner quand:**
- Ajouter 20+ nouveaux exemples
- Les générations ne matchent pas vos attentes
- Changer le style ou ambiance cible

❌ **Ne pas réentraîner:**
- Si le modèle génère bien
- Petit nombre d'exemples (<10)

---

## 💻 5. EXEMPLES DE CODE

### 5.1 Générer un Design via API

```typescript
import { llmService } from '@/lib/llm';

// Configuration
llmService.setConfig({
  apiKey: 'sk-...',
  provider: 'openai',
  model: 'gpt-4-turbo',
});

// Générer
const result = await llmService.generateDesign(
  'Créer une landing page SaaS',
  {
    style: 'modern',
    mood: 'professional',
    includeAnimations: true,
  }
);

console.log(result.nodes); // DesignNode[]
```

### 5.2 Créer et Entraîner un Dataset

```typescript
import { datasetManager, modelTrainingService } from '@/lib';

// Créer un dataset
const dataset = datasetManager.createDataset(
  'Mes Designs Personnalisés',
  'Collection de mes meilleurs designs'
);

// Ajouter des exemples
datasetManager.addExample(dataset.id, {
  id: uuid(),
  prompt: 'Créer une landing page restaurant',
  design: [...], // DesignNode[]
  category: 'restaurant',
  tags: ['food', 'modern'],
  difficulty: 'medium',
  createdAt: new Date().toISOString(),
});

// Entraîner le modèle
const job = await modelTrainingService.createFineTuneJob(
  'Restaurant v1',
  dataset
);

// Monitorer
const metrics = modelTrainingService.getMetrics(job.id);
console.log(metrics); // TrainingMetrics[]
```

### 5.3 Utiliser un Modèle Entraîné

```typescript
// Récupérer la config du modèle entraîné
const modelConfig = modelTrainingService.getModelConfig(jobId);

// Configurer pour l'utiliser
llmService.setConfig({
  model: modelConfig.model, // ft:gpt-4:yourorg:custom
  provider: 'openai',
  apiKey: 'sk-...',
});

// Générer avec le modèle spécialisé
const result = await llmService.generateDesign('Nouveau prompt');
```

---

## 📈 6. BONNES PRATIQUES

### 6.1 Qualité des Exemples d'Entraînement

```typescript
// ✅ BON EXEMPLE
{
  prompt: "Créer une landing page SaaS avec hero, features et pricing",
  category: "landing",
  tags: ["saas", "modern", "features", "pricing"],
  difficulty: "medium"
}

// ❌ MAUVAIS EXEMPLE
{
  prompt: "Faire une page",
  category: "landing",
  tags: ["page"],
  difficulty: "easy"
}
```

### 6.2 Optimisation de l'Entraînement

1. **Petit dataset, haute qualité** (10 exemples parfaits > 100 moyens)
2. **Variété importante** (mélanger styles et domaines)
3. **Prompts détaillés** (inclure composants, couleurs, section)
4. **Tags pertinents** (faciliter le filtrage futur)

### 6.3 Gestion des Coûts OpenAI

```
Coûts approx par entraînement:
- 50 exemples × 100 tokens = 5,000 tokens
- OpenAI: ~$0.0008 = très bon marché
- 10 entraînements = ~$0.08 (1 café)

Conseils économies:
- Commencer avec Mock (gratuit)
- Utiliser un petit dataset
- Batch multiple trainings
- Monitorer les utilisations
```

---

## 🔌 7. INTÉGRATION APIS

### 7.1 OpenAI Fine-Tuning

```typescript
// Requête
POST /v1/fine_tuning/jobs
{
  "training_file": "file-...",
  "model": "gpt-4-turbo",
  "hyperparameters": {
    "n_epochs": 3
  }
}

// Réponse
{
  "id": "ftjob-abc123",
  "status": "queued",
  "fine_tuned_model": "ft:gpt-4:yourorg:custom",
  ...
}
```

### 7.2 Anthropic API

```typescript
// Configuration
const response = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: {
    'x-api-key': 'sk-ant-...',
    'anthropic-version': '2023-06-01',
  },
  body: JSON.stringify({
    model: 'claude-3-opus',
    max_tokens: 3000,
    messages: [...]
  })
});
```

---

## 🐛 8. DÉPANNAGE

### 8.1 "API key not configured"

```typescript
// Solution:
1. Ouvrir Settings
2. Choisir le provider (OpenAI/Anthropic)
3. Entrer la clé API
4. Cliquer Save
```

### 8.2 "Training too slow"

```bash
# Réduire la taille du dataset
npm run dataset combine dataset1 dataset2 | head -10

# Ou diminuer epochs dans l'UI
```

### 8.3 "Model generates poorly"

```typescript
// Ajouter plus d'exemples d'entraînement
// Vérifier la qualité des prompts
// Augmenter le learning rate (0.0001 → 0.0005)
// Réentraîner le modèle
```

---

## 📚 9. RESSOURCES

### Documentation Officielle
- [OpenAI API Docs](https://platform.openai.com/docs)
- [OpenAI Fine-tuning Guide](https://platform.openai.com/docs/guides/fine-tuning)
- [Anthropic API Docs](https://docs.anthropic.com)

### Fichiers de Documentation Locaux
- `MODEL_TRAINING_GUIDE_FR.md` - Guide complet entraînement
- `DATASETS_DOWNLOAD.md` - Télécharger datasets
- `TRAINING_SYSTEM.md` - Architecture système
- `GUIDE_COMPLET_FR.md` - Guide complet original
- `ADVANCED_FEATURES.md` - Features avancées

### Fichiers Importants
- `src/lib/llm.ts` - Service LLM (OpenAI, Anthropic, Mock)
- `src/lib/training.ts` - Service d'entraînement
- `src/lib/dataset.ts` - Gestion datasets avec 100+ exemples
- `src/components/sidebar/ModelTrainingPanel.tsx` - UI entraînement
- `src/components/sidebar/DatasetManager.tsx` - Gestion datasets
- `scripts/dataset-manager.js` - CLI pour datasets

---

## 🎯 10. PROCHAINES ÉTAPES

### Immédiat (Jour 1)
1. ✅ Configurer une clé OpenAI API
2. ✅ Tester la génération avec AI Panel
3. ✅ Essayer les quick prompts

### Court Terme (Semaine 1)
1. ✅ Télécharger les datasets
2. ✅ Créer 5-10 exemples personnalisés
3. ✅ Entraîner le premier modèle
4. ✅ Comparer les résultats

### Moyen Terme (Mois 1)
1. ✅ Créer un dataset spécialisé pour votre domaine
2. ✅ Entraîner plusieurs versions
3. ✅ Optimiser les hyperparamètres
4. ✅ Déployer en production

---

## 💡 11. CONSEILS PRO

1. **Start Local** - Commencer avec Mock pour expérimenter
2. **Backup Datasets** - Sauvegarder vos datasets précieux
3. **Version Models** - Tagger les bonnes versions
4. **Monitor Costs** - Surveiller usage OpenAI
5. **Collect Feedback** - Améliorer continuellement
6. **Automate Export** - Scripts pour batch export
7. **A/B Testing** - Comparer modèles

---

## 📞 SUPPORT

**Questions?** Consultez la documentation locale ou:
- Lire les commentaires dans le code
- Vérifier les types TypeScript
- Tester en local avec Mock
- Consulter les guides détaillés

**Prêt à créer?** Lancez le serveur:
```bash
npm run dev
# Ouvrez http://localhost:5173
```

---

**Bonne création! 🚀**
