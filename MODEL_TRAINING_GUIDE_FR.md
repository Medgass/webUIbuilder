# Guide d'Entraînement du Modèle AI

## 🎯 Objectif
Entraîner le modèle LLM pour générer des designs web professionnels adaptés à vos besoins spécifiques.

## 📊 Datasets Disponibles

### 1. Landing Pages (28+ exemples)
- Pages d'accueil SaaS
- Landing pages de startups
- Pages minimalistes
- Pages de luxe

### 2. E-Commerce (14+ exemples)
- Boutiques de mode
- Magasins d'électronique
- Boutiques spécialisées

### 3. Portfolios (8+ exemples)
- Portfolios créatifs
- Portfolios professionnels
- Galeries d'images

### 4. Blogs (12+ exemples)
- Blogs de magazines
- Blogs minimalistes
- Blogs d'entreprises

## 🚀 Comment Entraîner le Modèle

### Étape 1: Sélectionner un Dataset
1. Ouvrir le panneau "Model Training"
2. Choisir un dataset parmi les collections disponibles
3. Vérifier les statistiques (nombre d'exemples, catégories, tags)

### Étape 2: Configurer l'Entraînement
```
- Nom de l'entraînement: "Landing Pages v2"
- Dataset: Landing Pages Collection
- Epochs: 3
- Batch Size: 8
```

### Étape 3: Démarrer l'Entraînement
1. Cliquer sur "Start Training"
2. L'entraînement commence automatiquement
3. Suivre la progression en temps réel

### Étape 4: Analyser les Résultats
- **Loss**: Doit diminuer au fil du temps
- **Validation Loss**: Indique la généralisation
- **Accuracy**: Augmente avec l'entraînement
- **Improvement Rate**: Pourcentage d'amélioration

## 📈 Métriques d'Entraînement

### Perte (Loss)
- Initiale: ~2.0
- Finale attendue: 0.1-0.3
- Plus bas = mieux

### Validation Loss
- Reste légèrement supérieure au loss
- Indique l'overfitting si trop élevée

### Taux d'Amélioration
- Viser minimum 75% d'amélioration
- Bon modèle: > 90%

## 🎓 Créer des Exemples Personnalisés

### Structure d'un Exemple d'Entraînement
```json
{
  "prompt": "Créer une landing page SaaS moderne avec héro, features et pricing",
  "design": [/* Design nodes */],
  "category": "landing",
  "tags": ["saas", "modern", "features", "pricing"],
  "difficulty": "medium"
}
```

### Bonnes Pratiques
1. **Être Spécifique**: Inclure le type de site et les caractéristiques
2. **Ajouter des Tags**: Faciliter le filtrage et l'apprentissage
3. **Varier les Niveaux**: Mélanger easy, medium et hard
4. **Diversifier**: Couvrir différents domaines et styles

### Exemple de Bon Prompt
```
"Créer une page de pricing SaaS avec:
- Header attractif
- 3 plans de tarification
- Comparaison des features
- CTA de conversion
- FAQ collapsible"
```

## 📥 Importer des Datasets Externes

### Format JSONL (OpenAI)
```jsonl
{"prompt": "...", "completion": "..."}
{"prompt": "...", "completion": "..."}
```

### Format JSON
```json
{
  "id": "dataset-id",
  "name": "Mon Dataset",
  "examples": [...]
}
```

## 🔧 Configuration Avancée

### Hyperparamètres Recommandés
- **Learning Rate**: 0.0001 - 0.001
- **Batch Size**: 8 - 16
- **Epochs**: 2 - 5
- **Validation Split**: 0.2 (20%)

### Optimisation du Modèle
1. Commencer avec un dataset petit
2. Augmenter graduellement la taille
3. Ajuster les hyperparamètres si nécessaire
4. Valider sur des exemples réels

## 💾 Exporter et Utiliser le Modèle Entraîné

### Exporter les Métriques
```
1. Cliquer sur "Export Metrics"
2. CSV téléchargé avec loss, validation loss, etc.
```

### Utiliser le Modèle Entraîné
```typescript
// Une fois entraîné, le modèle est disponible dans llmService
const fineTunedModel = modelTrainingService.getModelConfig(jobId);
await llmService.setConfig({
  model: fineTunedModel.model
});
```

## ⚠️ Conseils Importants

### Éviter l'Overfitting
- Ne pas trop former sur un petit dataset
- Garder un bon ratio train/validation
- Monitorer la validation loss

### Qualité des Données
- Nettoyer les exemples invalides
- Assurer une bonne diversité
- Vérifier la cohérence des prompts

### Gestion des Ressources
- Formation plus longue = plus de tokens utilisés
- Vérifier l'API key OpenAI avant de démarrer
- Monitorer les coûts d'API

## 🎯 Cas d'Usage Recommandés

### Pour Débutants
- Commencer avec Landing Pages
- 10-20 exemples personnalisés
- Epochs: 2-3

### Pour Utilisateurs Avancés
- Créer des datasets spécialisés
- 50+ exemples par catégorie
- Fine-tuning multi-étapes

### Pour Production
- Datasets très grands (1000+)
- Validation stricte
- Monitoring continu

## 📞 Support et Dépannage

### Problèmes Courants

**L'entraînement est trop lent**
→ Réduire la taille du dataset
→ Diminuer le nombre d'epochs

**Loss n'améliore pas**
→ Vérifier la qualité des données
→ Augmenter le learning rate

**Modèle génère mal**
→ Augmenter la taille du dataset
→ Ajouter plus d'exemples variés
→ Ajuster les hyperparamètres

## 📚 Ressources Complémentaires

- Documentation OpenAI: https://platform.openai.com/docs
- Guide Fine-tuning: https://platform.openai.com/docs/guides/fine-tuning
- Best Practices: https://openai.com/blog/fine-tuning-gpt-3/
