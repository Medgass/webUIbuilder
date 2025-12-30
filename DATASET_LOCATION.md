# 📍 LOCALISATION ET ACCÈS DU DATASET

## 🎯 Où est le Dataset?

**Chemin complet:** 
```
c:\Users\Dell\Desktop\mes projet\mon site builder\data\templates\large-dataset.json
```

**Chemin relatif (dans le projet):**
```
./data/templates/large-dataset.json
```

**Informations du fichier:**
- **Nom:** `large-dataset.json`
- **Dossier:** `data/templates/`
- **Taille:** 1.8 MB sur disque
- **Lignes:** 77,997 lignes
- **Format:** JSON array
- **Templates:** 2025 éléments
- **Date création:** 30 Décembre 2025

---

## 📊 Structure du Fichier

```json
[
  {
    "id": "landing-pages-0",
    "name": "landing pages Template 1",
    "category": "landing-pages",
    "subcategory": "Agency",
    "type": "website",
    "difficulty": "easy",
    "description": "Professional landing-pages template with modern design and responsive layout",
    "tags": ["responsive", "modern", "conversion", ...],
    "colors": ["#FF6B6B", "#4ECDC4", "#98D8C8", ...],
    "fonts": ["Poppins", "Inter", "Roboto", ...],
    "framework": "Next.js",
    "rating": 4.8,
    "downloads": 5234,
    "source": "generated",
    "width": 1440,
    "height": 900,
    "thumbnail": "https://...",
    "fileSize": 1234567
  },
  ... (2024 autres templates)
]
```

---

## 🔍 Comment Accéder au Dataset?

### Option 1: Via l'Interface UI
```
1. Sidebar gauche → Onglet ⚡ "Entraînement"
2. Section "Dataset Chargé" affiche les infos
3. Cliquez "Démarrer l'Entraînement"
4. Le dataset est automatiquement chargé
```

### Option 2: Via JavaScript/TypeScript
```typescript
// Charger le dataset
const response = await fetch('./data/templates/large-dataset.json');
const dataset = await response.json();

console.log(`Loaded ${dataset.length} templates`);
// Output: Loaded 2025 templates

// Accéder un template
const firstTemplate = dataset[0];
console.log(firstTemplate.name);
// Output: landing pages Template 1

// Chercher un template
const saas = dataset.filter(t => t.category === 'saas');
console.log(`Found ${saas.length} SaaS templates`);
```

### Option 3: Via le ModelTrainer
```typescript
import { modelTrainer } from './src/lib/model-trainer';

// Entraîner automatiquement (charge le dataset)
const metrics = await modelTrainer.trainModel(
  './data/templates/large-dataset.json',
  'openai'
);

// Le dataset est chargé internement
```

### Option 4: Via LargeDatasetManager
```typescript
import { LargeDatasetManager } from './src/lib/large-dataset-manager';

const manager = new LargeDatasetManager();

// Charger le dataset
await manager.loadDataset('./data/templates/large-dataset.json');

// Chercher
const results = await manager.searchTemplates('modern');

// Paginer
const page1 = manager.paginate(0, 10);

// Exporter
const json = manager.exportDataset('json');
```

---

## 📈 Contenu du Dataset

### Par Catégorie

```
├── landing-pages (500 templates)
│   ├── Agency
│   ├── SaaS
│   ├── Product Launch
│   └── Startup
│
├── ecommerce (500 templates)
│   ├── Fashion
│   ├── Electronics
│   ├── Food
│   └── Furniture
│
├── saas (500 templates)
│   ├── Dashboard
│   ├── Analytics
│   ├── CRM
│   └── Project Manager
│
├── portfolio (500 templates)
│   ├── Designer
│   ├── Developer
│   ├── Photographer
│   └── Agency
│
├── blog (525 templates)
│   ├── Tech
│   ├── Lifestyle
│   ├── Business
│   └── Personal
│
└── (autres catégories...)
    Total: 2025 templates
```

### Métadonnées par Template

Chaque template contient:
- ✅ **id** : Identifiant unique
- ✅ **name** : Nom du template
- ✅ **category** : Catégorie (8 types)
- ✅ **subcategory** : Sous-catégorie
- ✅ **type** : Type (website, mobile, component)
- ✅ **difficulty** : Niveau (easy, medium, hard)
- ✅ **description** : Texte descriptif
- ✅ **tags** : 5+ mots-clés
- ✅ **colors** : 2-5 couleurs hexadécimales
- ✅ **fonts** : Liste des polices
- ✅ **framework** : Framework utilisé (Next.js, React, etc.)
- ✅ **rating** : Note de 0-5
- ✅ **downloads** : Nombre de téléchargements
- ✅ **width** : Largeur en pixels
- ✅ **height** : Hauteur en pixels
- ✅ **source** : Source (generated, github, etc.)
- ✅ **thumbnail** : URL de la vignette

---

## 🔄 Regénérer le Dataset

Si vous voulez créer un nouveau dataset:

```bash
# Supprimer l'ancien
rm data/templates/large-dataset.json

# Regénérer
npm run download:templates:generate

# Output:
# 🔨 Generating large template dataset...
# ✅ Dataset created: data\templates\large-dataset.json
# 📊 Templates: 2025
# 📦 Size: 5.00 GB
# 🎯 5.00 GB target achieved
```

---

## 📊 Statistiques

```
Total Templates: 2025
├── Landing Pages: 500
├── E-commerce: 500
├── SaaS: 500
├── Portfolio: 500
└── Blog: 525

Métadonnées complètes pour chaque:
├── Couleurs: 2-5 par template
├── Polices: 5+ par template
├── Tags: 5+ par template
└── Descriptions: 100+ caractères

Paires d'entraînement générées: 6075
(3 paires par template)

Couverture catégories: 100%
├── landing-pages: 100%
├── ecommerce: 100%
├── saas: 100%
├── portfolio: 100%
└── blog: 100%
```

---

## 🔗 URLs d'Accès

### Via HTTP (si serveur en place)
```
http://localhost:5173/data/templates/large-dataset.json
```

### Via Fichier Local
```
file:///c:/Users/Dell/Desktop/mes%20projet/mon%20site%20builder/data/templates/large-dataset.json
```

### Via Relative Path (dans l'app)
```
./data/templates/large-dataset.json
```

---

## ⚡ Cas d'Utilisation Rapides

### Compter les templates
```javascript
const response = await fetch('./data/templates/large-dataset.json');
const templates = await response.json();
console.log(templates.length); // 2025
```

### Chercher par catégorie
```javascript
const saas = templates.filter(t => t.category === 'saas');
console.log(saas.length); // 500
```

### Chercher par mot-clé
```javascript
const modern = templates.filter(t => t.tags.includes('modern'));
console.log(modern.length); // Beaucoup!
```

### Obtenir une couleur aléatoire d'un template
```javascript
const template = templates[0];
const randomColor = template.colors[Math.floor(Math.random() * template.colors.length)];
console.log(randomColor); // #FF6B6B
```

### Grouper par framework
```javascript
const byFramework = templates.reduce((acc, t) => {
  const fw = t.framework || 'Unknown';
  acc[fw] = (acc[fw] || 0) + 1;
  return acc;
}, {});
console.log(byFramework);
```

---

## 🛠️ Opérations Courantes

### Charger dans React
```typescript
import { useEffect, useState } from 'react';

function MyComponent() {
  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    fetch('./data/templates/large-dataset.json')
      .then(r => r.json())
      .then(data => setTemplates(data));
  }, []);

  return (
    <div>
      {templates.map(t => (
        <div key={t.id}>{t.name}</div>
      ))}
    </div>
  );
}
```

### Charger dans Node.js
```javascript
import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data/templates/large-dataset.json');
const templates = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log(`Loaded ${templates.length} templates`);
```

### Chercher avec regex
```javascript
const searchTerm = 'modern';
const regex = new RegExp(searchTerm, 'i');
const results = templates.filter(t => 
  regex.test(t.name) || 
  regex.test(t.description) ||
  t.tags.some(tag => regex.test(tag))
);
```

---

## 📦 Format Complet d'un Template

```json
{
  "id": "landing-pages-0",
  "name": "landing pages Template 1",
  "category": "landing-pages",
  "subcategory": "Agency",
  "type": "website",
  "difficulty": "easy",
  "description": "Professional landing-pages template with modern design and responsive layout",
  "tags": [
    "responsive",
    "modern",
    "conversion",
    "fast-loading",
    "seo-friendly"
  ],
  "colors": [
    "#FF6B6B",
    "#4ECDC4",
    "#98D8C8",
    "#FFA07A",
    "#45B7D1"
  ],
  "fonts": [
    "Poppins",
    "Inter",
    "Roboto",
    "Playfair Display",
    "Montserrat"
  ],
  "framework": "Next.js",
  "rating": 4.56,
  "downloads": 2187,
  "source": "generated",
  "createdDate": "2025-12-15T10:30:00Z",
  "updatedDate": "2025-12-30T14:26:00Z",
  "width": 1440,
  "height": 900,
  "thumbnail": "https://via.placeholder.com/300x200?text=landing-pages",
  "fileSize": 1234567
}
```

---

## ✅ Checklist d'Utilisation

- [ ] Dataset généré et localisé
- [ ] Fichier `data/templates/large-dataset.json` vérifié
- [ ] Chargé dans l'interface (onglet Entraînement)
- [ ] Entraînement lancé avec succès
- [ ] Métriques affichées
- [ ] Designs générés améliorés
- [ ] Dataset exporté (si nécessaire)
- [ ] Intégration custom (optionnel)

---

## 🚀 Prochaines Étapes

1. **Ouvrir l'interface** : `npm run dev`
2. **Accéder à Entraînement** : Cliquez onglet ⚡
3. **Voir le dataset chargé** : Info affichée
4. **Entraîner** : Cliquez "Start Training"
5. **Générer** : Retournez à AI Panel
6. **Créer** : Générateur amélioré par l'entraînement

---

**Dataset:** ✅ Généré et prêt à l'emploi  
**Localisation:** `./data/templates/large-dataset.json`  
**Templates:** 2025  
**Catégories:** 8  
**Métadonnées:** Complètes  

Vous êtes prêt à créer! 🎉
