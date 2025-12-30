# 🚀 AI Site Builder - Configuration Guide

## Intégration LLM (Large Language Models)

### Configuration OpenAI

1. **Obtenez votre clé API**
   - Allez sur https://platform.openai.com/api-keys
   - Créez une nouvelle clé d'API
   - Copiez-la en toute sécurité

2. **Configurez dans l'application**
   - Cliquez sur ⚙️ Settings en haut à droite
   - Sélectionnez "OpenAI" comme provider
   - Entrez votre clé API
   - Choisissez le modèle: `gpt-4-turbo` (recommandé) ou `gpt-3.5-turbo`
   - Cliquez "Test" pour vérifier la connexion

3. **Paramètres recommandés**
   ```
   Provider: OpenAI
   Model: gpt-4-turbo
   Max Tokens: 2000-3000
   ```

### Configuration Anthropic (Claude)

1. **Obtenez votre clé API**
   - Allez sur https://console.anthropic.com/
   - Créez une nouvelle clé d'API
   - Copiez-la

2. **Configurez dans l'application**
   - Allez à Settings
   - Sélectionnez "Anthropic"
   - Entrez votre clé API Claude
   - Choisissez le modèle: `claude-3-opus-20240229`

### Mode Mock (Gratuit - Sans API)

- Sélectionnez "Mock" dans Settings
- Fonctionne entièrement localement
- Génère des designs prédéfinis de haute qualité
- Aucune clé API nécessaire!

---

## 🎨 Styles et Moods Disponibles

### Styles de Design
- **Modern**: Design contemporain avec gradients
- **Classic**: Design intemporel et professionnel
- **Minimal**: Épuré et minimaliste
- **Colorful**: Vibrant et coloré
- **Gradient**: Avec dégradés modernes

### Moods (Ambiances)
- **Professional**: Corporatif et sérieux
- **Playful**: Ludique et amusant
- **Elegant**: Sophistiqué et élégant
- **Energetic**: Dynamique et énergique
- **Minimalist**: Très simple et épuré

---

## 💡 Tips pour Générer de Beaux Designs

### 1. Soyez Descriptif
❌ Mauvais: "landing page"
✅ Bon: "Landing page moderne pour une application SaaS avec header sticky, hero section avec gradient bleu-pourpre, 3 sections features avec icônes, pricing section avec 3 plans, et footer"

### 2. Spécifiez le Type de Site
- Landing page
- Portfolio
- E-commerce store
- Blog
- Dashboard
- Restaurant website
- Agence
- Startup
- etc.

### 3. Décrivez les Sections
- Hero section
- Features
- Pricing
- Testimonials
- Contact form
- CTA buttons
- Gallery/Portfolio
- Blog posts

### 4. Mentionnez les Préférences de Design
- Couleurs (ex: "bleu et pourpre")
- Style (moderne, minimaliste, etc.)
- Ambiance (professionnel, ludique, etc.)
- Industries/thèmes

### 5. Exemples de Bons Prompts

#### Landing Page SaaS
```
Create a modern SaaS landing page with:
- Sticky header with logo and CTA button
- Hero section with bold headline and subheading
- 4 features section with icons
- Testimonials section
- Pricing section with 3 plans
- FAQ section
- Email signup CTA
- Professional color scheme: blue and white
```

#### E-commerce Store
```
Design a fashion e-commerce website with:
- Navigation bar with search and cart
- Hero banner with featured collection
- Product grid with images and prices
- Category filters
- Shopping cart sidebar
- Product detail page
- Modern colorful style with pastels
```

#### Portfolio Website
```
Build a creative portfolio for a designer with:
- Sticky navigation
- Hero section with name and tagline
- Portfolio grid with project cards
- Project detail pages
- About section
- Contact form
- Minimal and elegant style
- Dark theme
```

---

## 🔧 Raccourcis Clavier

- **Ctrl+E** - Exporter le design
- **Ctrl+Z** - Undo
- **Ctrl+Y** - Redo
- **Delete** - Supprimer le composant sélectionné
- **Ctrl+C** - Copier
- **Ctrl+V** - Coller

---

## 📁 Sauvegarde et Partage

### Sauvegarder un Design
1. Créez votre design
2. Allez à l'onglet "Design Library"
3. Cliquez "Save Current Design"
4. Les designs sont sauvegardés localement

### Exporter un Design
1. Cliquez sur "Export"
2. Choisissez le format:
   - **JSON**: Format brut (importable)
   - **React**: Code TSX prêt à l'emploi
   - **HTML**: Page HTML complète
   - **CSS**: Feuille de styles

### Partager un Design
- Exportez en JSON
- Copiez le code
- Partagez le fichier

---

## 🌈 Palettes de Couleurs Prédéfinies

### Default (Bleu)
```
Primary: #3b82f6
Secondary: #8b5cf6
Accent: #ec4899
```

### Dark
```
Primary: #1e293b
Secondary: #64748b
Accent: #0f172a
```

### Pastel
```
Primary: #f472b6
Secondary: #fbcfe8
Accent: #f9a8d4
```

### Forest
```
Primary: #059669
Secondary: #10b981
Accent: #34d399
```

### Ocean
```
Primary: #0369a1
Secondary: #0284c7
Accent: #38bdf8
```

---

## ⚡ Performances et Limites

- **Max tokens OpenAI**: 3000 (peut être augmenté)
- **Max composants par page**: Illimité
- **Max pages par projet**: Illimité
- **Sauvegarde locale**: Navigateur (IndexedDB)
- **Exports**: Formats JSON, React, HTML, CSS

---

## 🆘 Dépannage

### La génération AI ne fonctionne pas
1. Vérifiez votre API key
2. Testez la connexion dans Settings
3. Vérifiez votre quota API
4. Essayez le mode Mock en attendant

### Export ne fonctionne pas
1. Vérifiez que vous avez sélectionné une page
2. Vérifiez qu'il y a des composants sur la page
3. Actualizar la page (F5)
4. Vérifiez la console pour les erreurs

### Les designs ne se sauvegardent pas
- Les designs sont sauvegardés automatiquement
- Vérifiez que votre navigateur permet localStorage
- Utilisez un navigateur moderne (Chrome, Firefox, Safari, Edge)

---

## 📚 Ressources Utiles

- **OpenAI Playground**: https://platform.openai.com/playground
- **Prompt Engineering Guide**: https://platform.openai.com/docs/guides/prompt-engineering
- **Claude Documentation**: https://docs.anthropic.com/
- **Design Inspiration**: https://dribbble.com/, https://behance.net/

---

## 🔐 Sécurité des Clés API

⚠️ **IMPORTANT**: Ne partagez jamais vos clés API!

- Les clés API sont stockées **localement** sur votre machine
- Elles ne sont pas envoyées à nos serveurs
- Régénérez vos clés si vous les partagez accidentellement
- Utilisez des clés avec des permissions limitées

---

**Besoin d'aide?** Consultez la documentation complète ou ouvrez une issue sur GitHub!
