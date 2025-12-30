# 📦 Exemples de Datasets Pré-configurés

## 🎯 Contenu des Datasets par Défaut

### 1. Landing Pages Collection (28+ designs)

#### SaaS Landing Pages
```json
{
  "prompt": "Créer une landing page SaaS complète avec:",
  "details": [
    "- Header sticky avec navigation",
    "- Hero section avec CTA principal",
    "- 3-4 sections de features avec icônes",
    "- Pricing avec 3 plans (Starter, Pro, Enterprise)",
    "- Testimonials de clients",
    "- FAQ collapsible",
    "- Footer avec liens et social"
  ],
  "style": "modern",
  "mood": "professional",
  "tags": ["saas", "startup", "modern", "features", "pricing"],
  "difficulty": "medium"
}
```

#### Startup Landing
```json
{
  "prompt": "Design une landing page de startup tech avec:",
  "details": [
    "- Couleurs vibrantes (bleu, violet, rose)",
    "- Animations et transitions",
    "- Hero avec grande image",
    "- Avantages principaux",
    "- Section partenaires/clients",
    "- Appel à l'action prominent",
    "- Responsive mobile-first"
  ],
  "style": "colorful",
  "mood": "energetic",
  "tags": ["startup", "tech", "vibrant", "modern"],
  "difficulty": "medium"
}
```

#### Minimal Landing
```json
{
  "prompt": "Page minimaliste et épurée pour:",
  "details": [
    "- Palette couleur simple (noir, blanc, gris)",
    "- Beaucoup d'espace blanc",
    "- Typographie élégante",
    "- Contenu brève et percutant",
    "- CTA subtil mais efficace",
    "- Grid/Flex layout strict"
  ],
  "style": "minimal",
  "mood": "professional",
  "tags": ["minimal", "clean", "elegant", "simple"],
  "difficulty": "easy"
}
```

#### Luxury Landing
```json
{
  "prompt": "Page de luxe haut de gamme avec:",
  "details": [
    "- Fond sombre (noir, gris foncé)",
    "- Accents dorés ou argentés",
    "- Images haute résolution",
    "- Espacement généreux",
    "- Typo sophistiquée (serif)",
    "- Animations smooth et subtiles",
    "- Ambiance exclusive et premium"
  ],
  "style": "minimal",
  "mood": "elegant",
  "tags": ["luxury", "premium", "dark", "elegant"],
  "difficulty": "hard"
}
```

### 2. E-Commerce Designs (14+ designs)

#### Fashion Store
```json
{
  "prompt": "E-commerce de mode avec:",
  "details": [
    "- Grid produits 3-4 colonnes",
    "- Filtres par catégorie/prix/taille",
    "- Images produits haute qualité",
    "- Ratings et avis clients",
    "- Wishlist/Favoris",
    "- Panier shopping",
    "- Checkout rapide",
    "- Couleurs trendy"
  ],
  "style": "modern",
  "mood": "playful",
  "tags": ["fashion", "ecommerce", "shop", "products"],
  "difficulty": "hard"
}
```

#### Electronics Store
```json
{
  "prompt": "Boutique électronique moderne avec:",
  "details": [
    "- Recherche produits avancée",
    "- Catégories claires (Téléphones, Laptops, etc)",
    "- Comparateur produits",
    "- Specs techniques affichées",
    "- Promotions mises en avant",
    "- Livraison info visible",
    "- Support client accessible"
  ],
  "style": "modern",
  "mood": "professional",
  "tags": ["electronics", "tech", "ecommerce"],
  "difficulty": "hard"
}
```

### 3. Portfolio Designs (8+ designs)

#### Creative Portfolio
```json
{
  "prompt": "Portfolio créatif pour designer/artiste:",
  "details": [
    "- Galerie d'images/projets en masonry",
    "- Filtres par catégorie (Web, Print, 3D)",
    "- Page projet détaillée",
    "- Animations visuelles",
    "- Section 'À propos' personnelle",
    "- Contact prominent",
    "- Social links",
    "- Dark mode ou couleurs audacieuses"
  ],
  "style": "colorful",
  "mood": "playful",
  "tags": ["portfolio", "creative", "gallery", "designer"],
  "difficulty": "hard"
}
```

#### Developer Portfolio
```json
{
  "prompt": "Portfolio développeur avec:",
  "details": [
    "- Présentation des skills/langages",
    "- Showcase projets GitHub",
    "- Timeline d'expérience",
    "- Blog technique optionnel",
    "- Open source contributions",
    "- Contact et social links",
    "- Code snippets",
    "- Design tech/moderne"
  ],
  "style": "modern",
  "mood": "professional",
  "tags": ["portfolio", "developer", "tech", "projects"],
  "difficulty": "medium"
}
```

### 4. Blog Designs (12+ designs)

#### Magazine Blog
```json
{
  "prompt": "Blog style magazine avec:",
  "details": [
    "- Article featured en grand",
    "- Grid articles récents",
    "- Sidebar avec categorie/tags",
    "- Pagination ou infinite scroll",
    "- Images couverture attrayantes",
    "- Métadonnées article (date, auteur)",
    "- Commentaires section",
    "- Newsletter signup"
  ],
  "style": "modern",
  "mood": "professional",
  "tags": ["blog", "magazine", "content", "articles"],
  "difficulty": "medium"
}
```

#### Personal Blog
```json
{
  "prompt": "Blog personnel minimaliste:",
  "details": [
    "- Liste articles simple",
    "- Archive par date",
    "- Tags nuage",
    "- Recherche articles",
    "- RSS feed optionnel",
    "- About page",
    "- Typo soignée",
    "- Thème clair et lisible"
  ],
  "style": "minimal",
  "mood": "elegant",
  "tags": ["blog", "minimal", "personal", "writing"],
  "difficulty": "easy"
}
```

---

## 🔧 Créer Votre Propre Dataset

### Structure JSON

```json
{
  "id": "my-dataset-001",
  "name": "Mon Dataset Personnalisé",
  "description": "Collection de designs customisés pour mon entreprise",
  "version": "1.0.0",
  "createdAt": "2024-12-30T00:00:00Z",
  "updatedAt": "2024-12-30T00:00:00Z",
  "examples": [
    {
      "id": "ex-001",
      "prompt": "Description complète du design souhaité",
      "design": [
        {
          "id": "node-1",
          "type": "navbar",
          "name": "Navigation",
          "props": { "items": ["Home", "About", "Contact"] },
          "styles": {
            "display": "flex",
            "backgroundColor": "#ffffff",
            "padding": "1rem 2rem"
          },
          "children": []
        }
      ],
      "category": "landing",
      "tags": ["custom", "brand", "modern"],
      "difficulty": "medium",
      "createdAt": "2024-12-30T00:00:00Z"
    }
  ]
}
```

### Catégories Recommandées

```
- landing          Landing pages
- ecommerce        Boutiques en ligne
- portfolio        Sites portfolio
- blog             Blogs et contenus
- dashboard        Tableaux de bord
- restaurant       Sites restaurants
- agency           Agences digitales
- corporate        Sites d'entreprises
- education        Plateformes éducation
- saas             Applications SaaS
```

### Tags Utiles

```
# Style
modern, minimal, colorful, gradient, luxury, elegant

# Domaine
saas, startup, tech, fashion, food, real-estate, agency

# Fonctionnalités
features, pricing, testimonials, faq, gallery, shop, blog

# Design
dark, light, responsive, animated, minimalist, bold

# Audience
b2b, b2c, enterprise, startup, creative, corporate
```

### Niveaux de Difficulté

```
easy (Débutant)
├── Layouts simples
├── 2-3 sections
├── Peu de détails
└── Styles basiques

medium (Intermédiaire)
├── Layouts complexes
├── 4-6 sections
├── Détails moyens
└── Styles avancés

hard (Avancé)
├── Designs sophistiqués
├── 6+ sections
├── Beaucoup de détails
└── Animations/interactions
```

---

## 💾 Combiner Datasets

### Exemple: Créer un Dataset E-Commerce Complet

```bash
# Télécharger les datasets de base
npm run download:dataset -- landing-pages
npm run download:dataset -- ecommerce
npm run download:dataset -- portfolios

# Importer un dataset custom
npm run import:dataset -- ./my-designs.json

# Combiner tout
npm run dataset combine landing-pages ecommerce portfolios my-designs-001

# Résultat: 50+ exemples pour entraînement
```

---

## 🎯 Cas d'Usage par Secteur

### Immobilier
```json
{
  "datasets": [
    "Real Estate Landing Pages",
    "Property Listings Templates",
    "Team Portfolio Pages"
  ],
  "recommended_tags": [
    "property", "listing", "virtual-tour",
    "agent", "location", "price"
  ]
}
```

### E-Commerce de Luxe
```json
{
  "datasets": [
    "Luxury Landing Pages",
    "Premium Product Showcases",
    "High-end Portfolio Designs"
  ],
  "recommended_tags": [
    "luxury", "premium", "exclusive",
    "high-end", "designer", "limited-edition"
  ]
}
```

### SaaS B2B
```json
{
  "datasets": [
    "SaaS Landing Pages",
    "Feature Comparison Templates",
    "Pricing Page Designs"
  ],
  "recommended_tags": [
    "saas", "b2b", "enterprise",
    "features", "pricing", "integration"
  ]
}
```

### Créatif/Agence
```json
{
  "datasets": [
    "Creative Portfolios",
    "Agency Showcase Pages",
    "Project Case Studies"
  ],
  "recommended_tags": [
    "creative", "portfolio", "showcase",
    "case-study", "agency", "design"
  ]
}
```

---

## 📊 Statistiques des Datasets

### Récapitulatif
```
Total Designs:        100+
Total Categories:     12+
Total Examples:       500+
Formats Supported:    JSON, JSONL, CSV
Difficulty Spread:    Easy 30%, Medium 50%, Hard 20%
Languages:            FR, EN
Responsive:           100%
Mobile-friendly:      100%
```

### Par Dataset
| Dataset | Exemples | Categories | Size |
|---------|----------|-----------|------|
| Landing Pages | 28 | 4 | 2.5 MB |
| E-Commerce | 14 | 2 | 1.8 MB |
| Portfolios | 8 | 2 | 1.2 MB |
| Blogs | 12 | 3 | 1.5 MB |
| Custom | Variable | - | Variable |

---

## 🚀 Exporting vos Designs

### Exporter un Design en Dataset Format

```typescript
// Depuis l'app
1. Créer et personnaliser un design
2. Cliquer "Save as Dataset Example"
3. Ajouter description et tags
4. Sauvegarder

// Résultat: Design ajouté à votre dataset personnel
```

### Batch Export

```bash
# Exporter tous en JSON
npm run dataset export my-dataset json

# Exporter en JSONL (pour OpenAI)
npm run dataset export my-dataset jsonl

# Exporter en CSV (pour spreadsheet)
npm run dataset export my-dataset csv
```

---

## 💡 Bonnes Pratiques

1. **Diversifier**: Mélanger styles et domaines
2. **Nettoyer**: Vérifier validité avant entraînement
3. **Organiser**: Utiliser catégories/tags pertinents
4. **Documenter**: Ajouter descriptions claires
5. **Versionner**: Garder historique des versions
6. **Tester**: Valider avant gros entraînement

---

**Ready to train? Let's build something amazing! 🚀**
