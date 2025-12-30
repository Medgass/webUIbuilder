# ⚡ Commandes Rapides - UIHut Integration

## 🎯 Commandes Essentielles

### Voir les Templates UIHut
```bash
npm run download:templates uihut
```
**Résultat:** Affiche 8 templates UIHut avec ratings et infos

---

### Lancer l'Application
```bash
npm run dev
```
**Résultat:** Ouvre http://localhost:5173

---

### Régénérer le Dataset
```bash
npm run download:templates:generate
```
**Résultat:** Crée 2,108 templates (8 UIHut + 2,100 générés)

---

### Lister les Sources Disponibles
```bash
npm run download:templates list
```
**Résultat:** Affiche UIHut et autres sources disponibles

---

## 🔧 Commandes Avancées

### Gérer les Sources de Templates
```bash
node scripts/template-sources.js list
```
Affiche toutes les sources (UIHut, Dribbble, GitHub, Figma)

```bash
node scripts/template-sources.js stats
```
Affiche statistiques par source

```bash
node scripts/template-sources.js config
```
Affiche configuration complète

```bash
node scripts/template-sources.js add dribbble 100
```
Ajouter 100 templates de Dribbble

```bash
node scripts/template-sources.js enable dribbble
```
Activer une source

```bash
node scripts/template-sources.js disable dribbble
```
Désactiver une source

---

## 📖 Documentation Rapide

### Point de Départ
```bash
# Lire ceci d'abord (5 min)
cat WHATS_NEW_UIHUT.md
```

### Démarrage Complet
```bash
# Démarrage en 2 minutes
cat UIHUT_QUICKSTART.md
```

### Tous les Détails
```bash
# Documentation index
cat UIHUT_DOCS_INDEX.md
```

### État Complet du Projet
```bash
# État du projet
cat PROJECT_STATUS_UIHUT.md
```

### Technique (Développeurs)
```bash
# Documentation API
cat UIHUT_API_DOCUMENTATION.md
```

---

## 🎮 Workflow Standard

### 1. Voir Templates UIHut
```bash
npm run download:templates uihut
```

### 2. Lancer Application
```bash
npm run dev
```

### 3. Entraîner Modèle
```
Interface → Onglet "Entraînement" → Cliquez "Start Training"
```

### 4. Générer Designs
```
Interface → Onglet "AI" → Entrez votre prompt → Cliquez "Generate"
```

### 5. Exporter
```
Interface → Cliquez "Export" → Choisissez format → Téléchargez
```

---

## 📊 Vérifier l'État

### Voir les Templates Chargés
```bash
npm run download:templates list
```

### Voir Statistiques Dataset
```bash
node scripts/template-sources.js stats
```

### Vérifier Build
```bash
npm run build
```

### Lancer Tests
```bash
npm test
```

---

## 🎨 Exemples Rapides

### Générer Landing Page
```
1. npm run download:templates uihut
2. npm run dev
3. Interface → Entraînement → Start
4. Interface → AI
5. Prompt: "Modern landing page for tech startup"
6. Generate → Export → HTML
```

### Créer Mobile App
```
1. npm run dev
2. Onglet "Entraînement" → Voir 2,108 templates
3. "Start Training" (apprend de 4 mobile apps UIHut)
4. Onglet "AI"
5. Prompt: "E-commerce mobile shopping app"
6. Generate → Export → React Native
```

### Explorer Designs
```
1. npm run download:templates uihut
   → Voir 8 templates UIHut
2. npm run dev
3. Onglet "Mobile Templates" ou "Template Gallery"
4. Browse and search
```

---

## 🐛 Dépannage Rapide

### Dataset Non Chargé
```bash
npm run download:templates:generate
npm run dev
```

### Commande Non Reconnue
```bash
npm install
npm run build
npm run dev
```

### Port 5173 Occupé
```bash
# Utiliser port différent
npm run dev -- --port 3000
```

### Vider Cache
```bash
rm -rf node_modules dist
npm install
npm run build
npm run dev
```

---

## 📦 Fichiers Clés

```
Templates:
└── data/templates/large-dataset.json (2,108 templates)

Scripts:
├── scripts/download-templates.js (CLI)
└── scripts/template-sources.js (Gestionnaire)

Config:
├── package.json (NPM scripts)
└── vite.config.js (Build config)

Source:
└── src/
    ├── components/sidebar/AdvancedTrainingPanel.tsx
    ├── lib/model-trainer.ts
    └── lib/large-dataset-manager.ts
```

---

## 🎯 Menus Interface

### Quand Application Est Ouverte

**Onglets Disponibles:**
```
1. Canvas          → Designer visuel
2. Components      → Bibliothèque de composants
3. Layers          → Hiérarchie éléments
4. Pages           → Gestion pages
5. Properties      → Éditeur propriétés
6. Mobile Templates → Browse 1000+ templates
7. Templates       → Galerie de templates
8. AI Panel        → Génération IA
9. Training        → Entraîner le modèle
10. LLM Settings   → Config des providers
11. Model Training → Monitoring
12. Advanced       → Entraînement avancé
13. Dataset Manager → Gérer dataset
```

**Menus:**
```
File     → New, Open, Save, Export
Edit     → Undo, Redo, Delete
View     → Zoom, Pan, Grid
Tools    → Color picker, etc.
Export   → HTML, CSS, React, Vue, etc.
```

---

## 💡 Pro Tips

### Tip 1: Raccourci Dataset
```bash
alias templates='npm run download:templates'
# Puis: templates uihut
```

### Tip 2: Build Rapide
```bash
npm run build -- --minify=false
# Plus rapide pour développement
```

### Tip 3: Vérifier Taille Build
```bash
npm run build
# Affiche taille: 96.56 kB gzipped
```

### Tip 4: Développement Mode
```bash
npm run dev
# Hot reload automatique
```

### Tip 5: Statistiques Dataset
```bash
node scripts/template-sources.js stats
# Voir composition complète
```

---

## 🔄 Commandes Fréquentes

```bash
# Démarrage
npm install
npm run dev

# Build production
npm run build
npm run preview

# Templates
npm run download:templates list
npm run download:templates uihut
npm run download:templates:generate

# Sources
node scripts/template-sources.js list
node scripts/template-sources.js stats

# Nettoyage
npm run clean    # Si disponible
rm -rf dist
npm run build
```

---

## 📱 Interface Rapide

### Depuis l'Interface (une fois lancée)

**Générer un Design:**
```
1. Cliquez "AI" (onglet)
2. Entrez description
3. Cliquez "Generate"
4. Design s'affiche sur canvas
5. Cliquez "Export" pour le code
```

**Entraîner le Modèle:**
```
1. Cliquez "Entraînement" (onglet)
2. Voyez "2,108 templates loaded"
3. Cliquez "Start Training"
4. Voyez progression
5. Cliquez "Save Checkpoint" pour sauvegarder
```

**Exporter Création:**
```
1. Designez sur le canvas
2. Cliquez "Export" (toolbar)
3. Choisissez format (HTML, React, Vue, etc.)
4. Cliquez "Download"
5. Code est téléchargé
```

---

## 🎊 Démarrage Complet en 3 Commandes

```bash
# 1. Installer
npm install

# 2. Lancer
npm run dev

# 3. Voir templates (dans nouveau terminal)
npm run download:templates uihut
```

Puis ouvrir http://localhost:5173 et commencer!

---

## ⚙️ Configuration Rapide

### Changer Provider LLM
```
Interface → LLM Settings
├── Mock (défaut, pas de clé)
├── OpenAI (besoin clé API)
└── Anthropic (besoin clé API)
```

### Changer Modèle Training
```
Interface → Training
└── Différents modèles disponibles
```

### Exporter Format
```
Interface → Export
├── HTML
├── React
├── Vue
├── Next.js
└── SVG
```

---

**Version:** 4.1  
**Dernière mise à jour:** 30 Décembre 2025  
**Status:** ✅ Production Ready

Pour plus de détails → **UIHUT_DOCS_INDEX.md**

Bon design! 🎨✨
