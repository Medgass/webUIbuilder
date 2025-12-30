# 🎨 Guide Complet - Utilisation du AI Site Builder

## 📖 Table des Matières
1. [Introduction](#introduction)
2. [Configuration Rapide](#configuration-rapide)
3. [Génération de Designs](#génération-de-designs)
4. [Personnalisation Avancée](#personnalisation-avancée)
5. [Intégration LLM](#intégration-llm)
6. [Exemples Pratiques](#exemples-pratiques)
7. [Astuces et Bonnes Pratiques](#astuces-et-bonnes-pratiques)

---

## Introduction

**AI Site Builder** est un outil de création de sites web propulsé par l'IA. Il vous permet de:

✨ **Générer des designs** à partir de simples descriptions textuelles
🎨 **Personnaliser** chaque élément en temps réel
📱 **Créer des mises en page** responsive et modernes
💾 **Exporter** en React, HTML, CSS ou JSON
🔄 **Itérer rapidement** avec des suggestions IA

---

## Configuration Rapide

### Étape 1: Première Connexion
```
1. Ouvrez http://localhost:5173/
2. Vous verrez l'interface avec:
   - Canvas central (zone blanche)
   - Sidebar gauche (AI, Composants, Calques, Pages)
   - Toolbar haut (Export, Paramètres)
   - Sidebar droit (Propriétés du composant sélectionné)
```

### Étape 2: Configurer l'IA (Optionnel)
```
1. Cliquez sur ⚙️ Settings en haut à droite
2. Choisissez votre préférence:
   - Mock (gratuit, local, recommandé pour tester)
   - OpenAI (gpt-4-turbo, puissant)
   - Anthropic (Claude, très créatif)
3. Si vous choisissez OpenAI/Anthropic:
   - Entrez votre clé API
   - Cliquez "Test" pour vérifier
4. Cliquez "Save"
```

### Étape 3: Créer Votre Premier Design
```
1. Onglet "AI Designer" (à gauche)
2. Entrez une description, ex:
   "Créer une landing page moderne pour une app fitness"
3. Choisissez un Style et une Ambiance
4. Cliquez la flèche pour générer
5. Observez le design générer sur le canvas!
```

---

## Génération de Designs

### Onglet AI Designer

L'onglet "AI Designer" vous permet de:

```
┌─────────────────────────────┐
│ 🎨 AI Designer              │
│ ───────────────────────────│
│ Que voulez-vous créer?     │
│ [                        → ] │
│                             │
│ Style: [moderne]            │
│ ✨ ⚪ 🎨 🌈 📖           │
│                             │
│ Ambiance: [professionnel]   │
│ 💼 🎭 ✨ ⚡ ⚪           │
│                             │
│ Exemples rapides:           │
│ 🚀 Landing page moderne     │
│ 🛍️ Design e-commerce        │
│ 🎨 Portfolio créatif        │
│ 📝 Blog homepage            │
│                             │
│ [Configurer l'IA]           │
└─────────────────────────────┘
```

### Paramètres de Génération

#### Styles Disponibles
| Style | Description | Meilleur pour |
|-------|-------------|---------------|
| **Modern** | Contemporain, avec gradients | Startups, SaaS |
| **Classic** | Intemporel et professionnel | Entreprises, Agences |
| **Minimal** | Épuré et simple | Portfolios, Blogs |
| **Colorful** | Vibrant et ludique | Créatifs, Jeunesse |
| **Gradient** | Avec dégradés modernes | Mode, Design |

#### Ambiances (Moods)
| Ambiance | Description | Cas d'usage |
|----------|-------------|-----------|
| **Professional** | Corporatif, sérieux | B2B, Services |
| **Playful** | Ludique, amusant | Gaming, Divertissement |
| **Elegant** | Sophistiqué, haut de gamme | Luxe, Mode |
| **Energetic** | Dynamique, énergique | Sport, Startup |
| **Minimalist** | Très épuré | Technologie, Art |

---

## Personnalisation Avancée

### Ajouter des Composants Manuellement

```
1. Onglet "Composants" (gauche)
2. Catégories:
   - Layout: Container, Section, Row, Column
   - Basique: Text, Button, Image, Input
   - Avancé: Card, Navbar, Hero, Pricing
3. Drag & drop sur le canvas
```

### Éditer les Propriétés

Quand vous sélectionnez un composant:

```
Sidebar droit → 3 onglets:
┌─────────────────────┐
│ Props | Styles | Code │
├─────────────────────┤
│ Title:    [Texte]   │
│ Size:     [sm|md|lg]│
│ Color:    [#3b82f6] │
│ Disabled: [☐]       │
└─────────────────────┘
```

### Éditer les Styles

```
Onglet "Styles" propose:
- Layout: display, flex, grid, gap
- Dimensions: width, height, padding
- Couleurs: bg, text, border
- Typographie: fontSize, weight, align
- Effets: shadow, opacity, radius
- Position: absolute, fixed, sticky
```

### Gestion des Calques

```
Onglet "Calques":
├── Page 1
│   ├── 🔒 Navbar
│   ├── Hero Section
│   │   ├── Heading
│   │   └── Button
│   ├── Features Section
│   └── Footer
```

---

## Intégration LLM

### Mode Mock (Recommandé pour Débuter)

- ✅ Totalement gratuit
- ✅ Pas de compte API nécessaire
- ✅ Fonctionne 100% localement
- ✅ Génère des designs réalistes
- ⏱️ Temps de génération: 1-2 secondes

### Configuration OpenAI (GPT-4)

**Avantages:**
- Génération très créative
- Comprend des prompts complexes
- Support complet de la langue naturelle

**Coût:** ~$0.05-0.10 par génération (dépend du prompt)

**Setup:**
```
1. https://platform.openai.com/api-keys
2. Générez une nouvelle clé
3. Dans Settings → OpenAI
4. Collez votre clé
5. Modèle: gpt-4-turbo
6. Testez!
```

### Configuration Anthropic (Claude)

**Avantages:**
- Très bon en design
- Génération stable
- Excellente compréhension

**Setup:**
```
1. https://console.anthropic.com/
2. Générez une clé API
3. Dans Settings → Anthropic
4. Collez votre clé
5. Modèle: claude-3-opus-20240229
6. Testez!
```

---

## Exemples Pratiques

### Exemple 1: Landing Page SaaS

```
Prompt:
"Create a modern SaaS landing page with:
- Sticky header with navigation and login button
- Hero section with gradient background, headline, subheading, and CTA
- 4 feature cards with icons
- Testimonials section with 3 customer quotes
- Pricing section with 3 tiers and comparison table
- FAQ section
- Email signup footer
- Color scheme: blue and purple with white background"

Paramètres:
- Style: Modern
- Ambiance: Professional
- Max Tokens: 3000
```

**Résultat:** Génère une page complète prête à être personnalisée

### Exemple 2: E-commerce Store

```
Prompt:
"Design a fashion e-commerce website:
- Navigation with search bar and shopping cart
- Hero banner showing featured collection
- Product grid displaying 12 items with images and prices
- Category sidebar with filters
- Product detail modal
- Checkout form
- Customer reviews section
- Style: Modern and colorful with pastel tones"

Paramètres:
- Style: Colorful
- Ambiance: Playful
```

### Exemple 3: Portfolio Créatif

```
Prompt:
"Create a creative portfolio website:
- Dark header with navigation
- Hero section with profile and CTA
- Portfolio grid with project thumbnails
- Project detail pages
- About section with skills
- Contact form
- Social links footer
- Elegant and dark theme with accent colors"

Paramètres:
- Style: Minimal
- Ambiance: Elegant
```

### Exemple 4: Blog Magazine

```
Prompt:
"Design a magazine-style blog:
- Featured article at top with large image
- Latest posts grid
- Category navigation
- Search functionality
- Subscribe newsletter section
- Related articles widget
- Comment section
- Modern and clean typography"

Paramètres:
- Style: Classic
- Ambiance: Professional
```

---

## Astuces et Bonnes Pratiques

### 🎯 Prompts Efficaces

❌ **À Éviter:**
- "Faire un site" (trop vague)
- "Un truc cool" (manque de détails)
- "Landing page classique" (pas d'inspiration)

✅ **Recommandé:**
- Être **spécifique** sur le type
- Mentionner les **sections** clairement
- Décrire le **style** et l'**ambiance**
- Inclure les **éléments clés**
- Utiliser des **repères** (ex: "comme Airbnb")

### 💡 Structure d'un Bon Prompt

```
[TYPE DE SITE] pour [INDUSTRIE/PUBLIC]:
- Section 1: [description détaillée]
- Section 2: [description détaillée]
- Section 3: [description détaillée]
- Style: [style visuel]
- Couleurs: [palette suggérée]
- Tone: [ton/ambiance]
```

### 🔄 Workflow Recommandé

```
1. Générer un design brut avec l'IA
   ↓
2. Éditer les textes et images
   ↓
3. Ajuster les couleurs et styles
   ↓
4. Ajouter des pages supplémentaires
   ↓
5. Tester la responsivité (desktop/tablet/mobile)
   ↓
6. Exporter en React ou HTML
   ↓
7. Intégrer dans votre projet
```

### 📱 Responsive Design

Pour tester la responsivité:
```
Toolbar → Icons de device:
🖥️ Desktop (full width)
📱 Tablet (768px)
📵 Mobile (375px)

Ou manuellement:
- Redimensionnez la fenêtre
- Inspecter avec DevTools (F12)
```

### 💾 Sauvegarder Vos Designs

```
1. Onglet "Design Library"
2. Cliquez le bouton + pour sauvegarder
3. Nommez votre design
4. Marquez comme favori ❤️
5. Chargez-le plus tard!
```

### 📤 Export et Déploiement

```
1. Cliquez "Export" (haut droit)
2. Choisissez le format:

   JSON → Pour importer dans un autre projet
   
   React → Code TSX prêt à intégrer
   ```jsx
   import styles from './styles.css';
   
   export function Page() {
     return (
       // Votre structure HTML
     );
   }
   ```
   
   HTML → Fichier HTML complet standalone
   
   CSS → Feuille de styles seule

3. Téléchargez le fichier
4. Utilisez-le dans votre projet!
```

### 🎨 Conseils de Design

1. **Cohérence:** Utilisez la même palette de couleurs partout
2. **Espace blanc:** Ne surcharger pas le design
3. **Typographie:** Maximum 2-3 polices différentes
4. **Images:** Utilisez des images de haute qualité
5. **Contraste:** Assurez lisibilité du texte
6. **CTA Buttons:** Rendez-les visibles et cliquables
7. **Mobile First:** Commencez par mobile

### 🚀 Optimisation

- **Taille des images:** Compressez avant d'exporter
- **CSS:** Le système génère du Tailwind optimisé
- **Performance:** Utilisez le dégroupement lazy loading
- **SEO:** Ajoutez metas et descriptions

---

## Raccourcis Clavier

```
Ctrl+Z          Undo
Ctrl+Y          Redo
Ctrl+E          Export
Ctrl+C          Copier sélection
Ctrl+V          Coller
Delete          Supprimer sélection
Escape          Désélectionner
```

---

## FAQ

**Q: Combien ça coûte?**
R: Gratuit en mode Mock! OpenAI coûte ~$0.05-0.10/génération.

**Q: Puis-je exporter en Next.js?**
R: Oui! Exportez en React et intégrez dans votre projet Next.js.

**Q: Les designs sont-ils responsive?**
R: Oui! Tous les designs générés sont responsifs par défaut.

**Q: Comment partager un design?**
R: Exportez en JSON et partagez le fichier ou copiez le code.

**Q: Puis-je modifier après l'export?**
R: Oui! Le code généré est entièrement modifiable.

---

## Besoin d'Aide?

📚 Consultez la documentation
💬 Posez une question
🐛 Signalez un bug
💡 Suggérez une feature

**Bon design!** ✨
