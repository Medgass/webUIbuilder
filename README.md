# 🎨 AI Site Builder

> **Un éditeur de design web propulsé par l'IA - Générez des sites magnifiques en quelques mots!**

## ✨ Fonctionnalités

- 🤖 **Génération AI** - Créez des designs à partir de descriptions textuelles
- 🎨 **Édition en temps réel** - Modifiez chaque élément visuellement
- 📱 **Design Responsive** - Tous les designs sont automatiquement responsifs
- 📦 **Exportation Complète** - React, HTML, CSS, JSON
- 🎯 **Composants Riches** - 25+ composants pré-configurés
- 💾 **Sauvegarde Locale** - Vos designs restent sur votre machine
- 🔄 **Undo/Redo** - Modifiez sans peur
- 🌈 **Thèmes Multiples** - 5 thèmes de design intégrés

## 🚀 Démarrage Rapide

### Installation

```bash
npm install
npm run dev
```

L'application s'ouvre sur `http://localhost:5173/`

### Premiers Pas

1. **Onglet AI Designer** → Décrivez votre site
2. **Choisissez Style & Ambiance** → Sélectionnez votre préférence
3. **Générez** → Regardez l'IA créer votre design
4. **Personnalisez** → Éditez chaque détail
5. **Exportez** → Téléchargez votre code

## 📚 Documentation

- **[Guide Complet en Français](./GUIDE_COMPLET_FR.md)** - Guide d'utilisation détaillé
- **[Configuration LLM](./LLM_SETUP.md)** - Setup OpenAI/Claude/Mock

## 🔧 Technologies

### Frontend Stack
```
Vite 5.4        - Build tool ultra-rapide
React 18.3      - UI framework
TypeScript 5.4  - Type safety
Tailwind 3.4    - Styling
Lucide Icons    - 2000+ icônes
Zustand 5.x     - State management
DnD Kit         - Drag & drop
```

### Services AI
```
OpenAI (GPT-4)     - Génération créative
Anthropic (Claude) - Designs sophistiqués
Mock Service       - Mode gratuit local
```

## 🎯 Cas d'Usage

✅ **Landing Pages** - SaaS, startups, produits
✅ **E-commerce** - Boutiques, catalogues
✅ **Portfolios** - Designers, agences
✅ **Blogs** - Contenu, publications
✅ **Dashboards** - Admin, analytics
✅ **Prototypes Rapides** - MVP, démos
✅ **Inspiration** - Idées de design

## 📸 Architecture

```
src/
├── components/          # Composants React
│   ├── canvas/         # Éditeur de design
│   ├── sidebar/        # Panneaux latéraux
│   ├── properties/     # Éditeur de propriétés
│   └── toolbar/        # Barre d'outils
├── store/              # Zustand store
├── lib/                # Services (AI, Export)
├── types/              # TypeScript types
├── config/             # Configuration (thèmes)
└── App.tsx             # App principale
```

## 🤖 Intégration LLM

### Mode Mock (Gratuit)
Fonctionne 100% localement, aucune API nécessaire:
```bash
npm run dev
# Sélectionnez "Mock" dans Settings
# Commencez à concevoir!
```

### OpenAI GPT-4
```
1. Clé API: https://platform.openai.com/api-keys
2. Settings → OpenAI
3. Entrez votre clé → Test
4. Générez des designs créatifs!
```

### Anthropic Claude
```
1. Clé API: https://console.anthropic.com/
2. Settings → Anthropic
3. Entrez votre clé → Test
4. Désormais prêt à concevoir!
```

## 💡 Exemples de Prompts

### Landing Page SaaS
```
"Create a modern SaaS landing page with sticky header, hero section with gradient, 
4 feature cards, testimonials, pricing section, and CTA footer. Blue and purple colors."
```

### E-commerce
```
"Design a fashion e-commerce store with navigation, featured collection banner, 
product grid with filters, shopping cart sidebar, and checkout form. Modern style."
```

### Portfolio
```
"Build a creative portfolio website with dark header, hero section, project grid, 
about section, and contact form. Minimal and elegant design."
```

## 📤 Exportation

Tous les designs peuvent être exportés dans:

- **React TSX** - Code prêt à intégrer
- **HTML** - Page HTML complète
- **CSS** - Feuille de styles Tailwind
- **JSON** - Format de réimportation

Exemple d'export React:
```jsx
export function Page() {
  return (
    <div className="flex flex-col min-h-screen">
      <nav className="sticky top-0 bg-blue-600 text-white">
        {/* Générée automatiquement */}
      </nav>
      {/* ... plus de contenu */}
    </div>
  );
}
```

## ⌨️ Raccourcis Clavier

| Raccourci | Action |
|-----------|--------|
| `Ctrl+Z` | Undo |
| `Ctrl+Y` | Redo |
| `Ctrl+E` | Export |
| `Ctrl+C` | Copier |
| `Ctrl+V` | Coller |
| `Delete` | Supprimer |

## 🎨 Styles et Ambiances

### Styles Disponibles
- **Modern** - Contemporain avec gradients
- **Classic** - Intemporel et pro
- **Minimal** - Épuré et simple
- **Colorful** - Vibrant et ludique
- **Gradient** - Dégradés modernes

### Ambiances
- **Professional** - Corporatif
- **Playful** - Ludique
- **Elegant** - Sophistiqué
- **Energetic** - Dynamique
- **Minimalist** - Ultra simple

## 📊 Performance

- **Build:** 1.7k modules → 91 kB gzip
- **Génération AI:** 1-2 secondes (mock) à 10-30s (API)
- **Édition:** <16ms frame time (60 FPS)
- **Stockage Local:** Illimité (IndexedDB)

## 🔐 Sécurité

✅ **Clés API stockées localement** - Jamais envoyées à nos serveurs
✅ **Pas de compte requis** - Utilisez-le anonymement
✅ **Open Source** - Vérifiez le code vous-même
✅ **HTTPS recommandé** - Pour les déploiements en production

## 🛠️ Développement

### Commandes

```bash
npm run dev      # Démarrer le serveur dev
npm run build    # Build pour la production
npm run preview  # Prévisualiser le build
```

### Structure du Projet

```
ai-site-builder/
├── public/              # Fichiers statiques
├── src/
│   ├── components/      # Composants React
│   ├── lib/             # Fonctions utilitaires
│   ├── store/           # État global
│   ├── types/           # Types TypeScript
│   ├── config/          # Configuration
│   ├── App.tsx          # Composant racine
│   ├── main.tsx         # Point d'entrée
│   └── index.css        # Styles globaux
├── package.json         # Dépendances
└── tsconfig.json        # Configuration TypeScript
```

## 🐛 Dépannage

**La génération ne fonctionne pas:**
- Mode Mock activé? Pas besoin d'API key
- API key valide? Testez dans Settings
- Limite API atteinte? Attendez ou changez de clé

**Export ne fonctionne pas:**
- Page sélectionnée? Vérifiez l'onglet Pages
- Composants ajoutés? Canvas doit avoir du contenu
- Actualizer la page (F5)

**Design ne se sauvegarde pas:**
- localStorage activé? Vérifiez les paramètres du navigateur
- Navigateur moderne? Chrome, Firefox, Safari, Edge
- Espace disque disponible?

## 📄 Licence

MIT - Utilisez librement dans vos projets!

## 🤝 Contribution

Les PRs sont bienvenues!

## 📧 Support

Besoin d'aide?
- 📖 Voir [GUIDE_COMPLET_FR.md](./GUIDE_COMPLET_FR.md)
- ⚙️ Voir [LLM_SETUP.md](./LLM_SETUP.md)
- 💬 Ouvrez une issue
- 🐛 Reportez les bugs

---

**Créé avec ❤️ pour les designers et développeurs**

[⭐ Mettez une étoile sur GitHub](#)


