# 📊 Téléchargement des Datasets

## Datasets Disponibles

### 1. Landing Pages Collection (Gratuit)
- **Taille**: ~2.5 MB
- **Exemples**: 28+
- **Catégories**: SaaS, Startup, Minimal, Luxury
- **Format**: JSON

```bash
# Télécharger
curl -O https://datasets.example.com/landing-pages.json
```

### 2. E-Commerce Designs (Gratuit)
- **Taille**: ~1.8 MB
- **Exemples**: 14+
- **Catégories**: Fashion, Electronics, General
- **Format**: JSON

```bash
curl -O https://datasets.example.com/ecommerce.json
```

### 3. Portfolio & Creative (Gratuit)
- **Taille**: ~1.2 MB
- **Exemples**: 8+
- **Catégories**: Designer, Developer, Artist
- **Format**: JSON

```bash
curl -O https://datasets.example.com/portfolios.json
```

### 4. Blog & Content (Gratuit)
- **Taille**: ~1.5 MB
- **Exemples**: 12+
- **Catégories**: Magazine, News, Personal
- **Format**: JSON

```bash
curl -O https://datasets.example.com/blogs.json
```

### 5. Dashboard & Admin UI (Premium)
- **Taille**: ~3.2 MB
- **Exemples**: 20+
- **Catégories**: Analytics, Admin, Management
- **Format**: JSON
- **Prix**: $9.99

### 6. Restaurant & Food (Premium)
- **Taille**: ~2.8 MB
- **Exemples**: 18+
- **Catégories**: Modern, Elegant, Casual
- **Format**: JSON
- **Prix**: $9.99

## 🚀 Téléchargement Automatique

### Via l'Application

1. Ouvrir le panneau "Dataset Manager"
2. Cliquer sur "Download Datasets"
3. Sélectionner les datasets souhaitées
4. L'importation commence automatiquement

### Via CLI

```bash
# Télécharger tous les datasets gratuits
npm run download:datasets

# Télécharger un dataset spécifique
npm run download:dataset -- landing-pages

# Importer un dataset JSON
npm run import:dataset -- ./path/to/dataset.json
```

## 📦 Format des Datasets

### Structure JSON
```json
{
  "id": "landing-pages",
  "name": "Landing Pages Collection",
  "description": "Curated collection of modern landing page designs",
  "version": "1.0.0",
  "createdAt": "2024-12-30T00:00:00Z",
  "examples": [
    {
      "id": "ex-1",
      "prompt": "Create a modern SaaS landing page...",
      "design": [ /* DesignNode[] */ ],
      "category": "landing",
      "tags": ["saas", "modern"],
      "difficulty": "medium",
      "createdAt": "2024-12-30T00:00:00Z"
    }
  ]
}
```

## 💾 Importer Vos Propres Datasets

### Étape 1: Préparer le JSON

```json
{
  "id": "my-dataset",
  "name": "Mon Dataset Personnalisé",
  "description": "Designs créés par moi",
  "version": "1.0.0",
  "examples": [
    {
      "prompt": "Your design description",
      "category": "landing",
      "tags": ["tag1", "tag2"],
      "difficulty": "medium"
    }
  ]
}
```

### Étape 2: Importer

```bash
# Via l'application
1. Ouvrir "Dataset Manager"
2. Cliquer "Import Dataset"
3. Sélectionner le fichier JSON

# Via CLI
npm run import:dataset -- ./my-dataset.json
```

## 🔄 Combiner Plusieurs Datasets

```typescript
import { datasetManager } from '@/lib/dataset';

// Importer dataset 1
const dataset1 = datasetManager.importDataset(json1);

// Importer dataset 2
const dataset2 = datasetManager.importDataset(json2);

// Combiner les exemples
dataset1.examples.push(...dataset2.examples);
```

## 🌐 Ressources Recommandées

### Sites de Designs Web
- [Dribbble](https://dribbble.com) - Designs professionnels
- [Behance](https://behance.net) - Portfolio designs
- [Awwwards](https://awwwards.com) - Design awards
- [UI8](https://ui8.net) - UI kits et designs

### Generateurs de Données
- [Figma Community](https://figma.com/community) - Designs gratuits
- [UI Faces](https://www.uifaces.co) - Mock data
- [Pexels](https://pexels.com) - Images gratuites

## ⚙️ Configuration des Datasets

### settings.json
```json
{
  "datasets": {
    "autoDownload": true,
    "cachePath": "./datasets",
    "maxSize": 100,
    "updateInterval": 86400
  }
}
```

## 📊 Statistiques des Datasets

| Dataset | Exemples | Taille | Catégories | Gratuit |
|---------|----------|--------|-----------|---------|
| Landing Pages | 28+ | 2.5 MB | 4 | ✅ |
| E-Commerce | 14+ | 1.8 MB | 3 | ✅ |
| Portfolios | 8+ | 1.2 MB | 3 | ✅ |
| Blogs | 12+ | 1.5 MB | 3 | ✅ |
| Dashboards | 20+ | 3.2 MB | 5 | ❌ |
| Restaurants | 18+ | 2.8 MB | 3 | ❌ |
| **Total** | **100+** | **12.9 MB** | **21** | - |

## 🎯 Bonnes Pratiques

1. **Diversifier les Sources**
   - Combiner plusieurs datasets
   - Inclure différents styles et domaines

2. **Nettoyer les Données**
   - Vérifier la validité des designs
   - Supprimer les doublons

3. **Organiser par Catégorie**
   - Grouper par type de site
   - Ajouter des tags pertinents

4. **Validator les Exemples**
   - Tester la génération avant l'entraînement
   - Vérifier la cohérence des prompts

## 💡 Conseils pour Créer Vos Datasets

1. **Exporter depuis Figma**
   - Exporter les designs en JSON
   - Mapper vers les types DesignNode

2. **Générer Programmatiquement**
   - Utiliser les APIs Figma/Webflow
   - Convertir les designs au format JSON

3. **Utiliser les Templates**
   - Commencer par les designs existants
   - Créer des variations

## 🔗 Liens Utiles

- [Télécharger tous les datasets](https://datasets.example.com/all.zip)
- [Documentation API Datasets](https://api.example.com/docs)
- [Forum de la Communauté](https://community.example.com)
- [Partager vos datasets](https://github.com/yourusername/ai-builder-datasets)
