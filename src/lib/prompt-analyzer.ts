/**
 * Advanced Prompt Analysis System
 * Analyzes user prompts to understand intent, extract features, and match templates
 */

export interface PromptAnalysis {
  category: string;
  confidence: number;
  keywords: string[];
  features: string[];
  style: string;
  colors: string[];
  framework?: string;
  language: string;
  purpose: string;
  targetAudience: string;
  complexity: 'simple' | 'medium' | 'complex';
}

// Dictionnaire étendu pour la compréhension multilingue
const CATEGORY_KEYWORDS = {
  ecommerce: {
    fr: ['boutique', 'shop', 'magasin', 'vendre', 'vente', 'produit', 'commerce', 'ecommerce', 'e-commerce', 'panier', 'acheter', 'store', 'marketplace'],
    en: ['shop', 'store', 'ecommerce', 'e-commerce', 'sell', 'product', 'cart', 'buy', 'marketplace', 'retail', 'purchase'],
    context: ['catalogue', 'prix', 'stock', 'commande', 'livraison', 'paiement']
  },
  dashboard: {
    fr: ['dashboard', 'tableau de bord', 'analytics', 'analytique', 'statistique', 'métrique', 'données', 'admin', 'gestion', 'monitoring'],
    en: ['dashboard', 'analytics', 'statistics', 'metrics', 'admin', 'management', 'monitoring', 'data visualization', 'kpi'],
    context: ['graphique', 'chart', 'rapport', 'report', 'widget', 'panel']
  },
  portfolio: {
    fr: ['portfolio', 'portfoli', 'travaux', 'projet', 'réalisation', 'œuvre', 'galerie', 'showcase', 'présentation'],
    en: ['portfolio', 'works', 'projects', 'gallery', 'showcase', 'presentation', 'creative'],
    context: ['photo', 'image', 'design', 'art', 'créatif']
  },
  blog: {
    fr: ['blog', 'article', 'contenu', 'publication', 'magazine', 'journal', 'actualité', 'news', 'post'],
    en: ['blog', 'article', 'content', 'post', 'magazine', 'journal', 'news', 'publication'],
    context: ['commentaire', 'auteur', 'catégorie', 'tag', 'rédaction']
  },
  'landing-pages': {
    fr: ['landing', 'page d\'atterrissage', 'promotion', 'campagne', 'marketing', 'conversion', 'capture', 'lead'],
    en: ['landing', 'landing page', 'promotion', 'campaign', 'marketing', 'conversion', 'lead capture'],
    context: ['cta', 'call-to-action', 'formulaire', 'inscription', 'témoignage']
  },
  saas: {
    fr: ['saas', 'logiciel', 'application', 'plateforme', 'service', 'cloud', 'abonnement', 'solution'],
    en: ['saas', 'software', 'application', 'platform', 'service', 'cloud', 'subscription', 'solution'],
    context: ['pricing', 'plan', 'feature', 'api', 'integration']
  },
  mobile: {
    fr: ['mobile', 'application mobile', 'app', 'téléphone', 'responsive', 'ios', 'android'],
    en: ['mobile', 'mobile app', 'app', 'phone', 'responsive', 'ios', 'android'],
    context: ['touch', 'swipe', 'notification', 'native']
  },
  marketplace: {
    fr: ['marketplace', 'marché', 'place de marché', 'multi-vendeur', 'plateforme', 'échange'],
    en: ['marketplace', 'multi-vendor', 'platform', 'exchange', 'trading'],
    context: ['vendeur', 'seller', 'commission', 'transaction']
  }
};

// Styles et designs
const STYLE_KEYWORDS = {
  modern: ['moderne', 'modern', 'contemporain', 'actuel', 'trendy', 'épuré'],
  minimalist: ['minimaliste', 'minimalist', 'simple', 'épuré', 'clean', 'sobre'],
  elegant: ['élégant', 'elegant', 'raffiné', 'sophistiqué', 'chic', 'luxueux', 'luxury'],
  bold: ['audacieux', 'bold', 'vibrant', 'éclatant', 'coloré', 'dynamique'],
  professional: ['professionnel', 'professional', 'corporate', 'business', 'formel'],
  creative: ['créatif', 'creative', 'artistique', 'original', 'innovant'],
  dark: ['sombre', 'dark', 'noir', 'dark mode', 'night'],
  light: ['clair', 'light', 'lumineux', 'blanc', 'bright']
};

// Frameworks et technologies
const FRAMEWORK_KEYWORDS = {
  react: ['react', 'reactjs', 'jsx', 'react.js'],
  vue: ['vue', 'vuejs', 'vue.js'],
  angular: ['angular', 'angularjs'],
  nextjs: ['next', 'nextjs', 'next.js'],
  svelte: ['svelte', 'sveltejs'],
  tailwind: ['tailwind', 'tailwindcss', 'tailwind css'],
  bootstrap: ['bootstrap', 'bs'],
  html: ['html', 'html5', 'css', 'vanilla']
};

// Couleurs
const COLOR_KEYWORDS = {
  blue: ['bleu', 'blue', 'azur', 'cyan'],
  red: ['rouge', 'red', 'crimson'],
  green: ['vert', 'green', 'émeraude', 'emerald'],
  purple: ['violet', 'purple', 'mauve', 'lavande'],
  orange: ['orange', 'orangé', 'amber'],
  yellow: ['jaune', 'yellow', 'gold', 'or'],
  pink: ['rose', 'pink', 'magenta'],
  black: ['noir', 'black', 'sombre'],
  white: ['blanc', 'white', 'clair'],
  gray: ['gris', 'gray', 'grey', 'neutral']
};

// Fonctionnalités spécifiques
const FEATURE_KEYWORDS = {
  authentication: ['authentification', 'login', 'connexion', 'register', 'inscription', 'signup', 'auth'],
  payment: ['paiement', 'payment', 'stripe', 'paypal', 'checkout', 'billing'],
  search: ['recherche', 'search', 'filter', 'filtre', 'tri', 'sort'],
  chat: ['chat', 'messaging', 'message', 'discussion', 'messagerie'],
  notification: ['notification', 'alert', 'alerte', 'toast'],
  calendar: ['calendrier', 'calendar', 'agenda', 'date', 'schedule'],
  map: ['carte', 'map', 'geolocation', 'géolocalisation', 'location'],
  social: ['social', 'partage', 'share', 'like', 'commentaire', 'comment'],
  upload: ['upload', 'téléchargement', 'fichier', 'file', 'image'],
  form: ['formulaire', 'form', 'input', 'champ'],
  table: ['table', 'tableau', 'liste', 'list', 'grid', 'grille'],
  chart: ['graphique', 'chart', 'graph', 'diagramme', 'visualization'],
  video: ['video', 'vidéo', 'youtube', 'player'],
  animation: ['animation', 'animé', 'transition', 'effet', 'effect']
};

/**
 * Analyse un prompt utilisateur et extrait les informations clés
 */
export function analyzePrompt(prompt: string): PromptAnalysis {
  const lowerPrompt = prompt.toLowerCase();
  const words = lowerPrompt.split(/\s+/);
  
  // Détection de la catégorie avec score de confiance
  const categoryScores = detectCategory(lowerPrompt, words);
  const topCategory = Object.entries(categoryScores)
    .sort(([, a], [, b]) => b - a)[0];
  
  // Détection du style
  const style = detectStyle(lowerPrompt);
  
  // Détection des couleurs
  const colors = detectColors(lowerPrompt);
  
  // Détection du framework
  const framework = detectFramework(lowerPrompt);
  
  // Détection des fonctionnalités
  const features = detectFeatures(lowerPrompt);
  
  // Détection de la langue
  const language = detectLanguage(lowerPrompt);
  
  // Extraction des mots-clés importants
  const keywords = extractKeywords(lowerPrompt, words);
  
  // Détermination du but/objectif
  const purpose = detectPurpose(lowerPrompt, topCategory[0]);
  
  // Audience cible
  const targetAudience = detectAudience(lowerPrompt);
  
  // Complexité
  const complexity = detectComplexity(lowerPrompt, features.length);
  
  return {
    category: topCategory[0],
    confidence: topCategory[1],
    keywords,
    features,
    style,
    colors,
    framework,
    language,
    purpose,
    targetAudience,
    complexity
  };
}

/**
 * Détecte la catégorie avec système de scoring
 */
function detectCategory(prompt: string, words: string[]): Record<string, number> {
  const scores: Record<string, number> = {};
  
  Object.entries(CATEGORY_KEYWORDS).forEach(([category, keywords]) => {
    let score = 0;
    
    // Mots-clés français
    keywords.fr.forEach(keyword => {
      if (prompt.includes(keyword)) {
        score += 10;
        // Bonus si le mot est au début de la phrase
        if (prompt.startsWith(keyword)) score += 5;
      }
    });
    
    // Mots-clés anglais
    keywords.en.forEach(keyword => {
      if (prompt.includes(keyword)) {
        score += 10;
      }
    });
    
    // Contexte
    keywords.context.forEach(keyword => {
      if (prompt.includes(keyword)) {
        score += 3;
      }
    });
    
    scores[category] = score;
  });
  
  return scores;
}

/**
 * Détecte le style visuel
 */
function detectStyle(prompt: string): string {
  for (const [style, keywords] of Object.entries(STYLE_KEYWORDS)) {
    for (const keyword of keywords) {
      if (prompt.includes(keyword)) {
        return style;
      }
    }
  }
  return 'modern'; // Style par défaut
}

/**
 * Détecte les couleurs mentionnées
 */
function detectColors(prompt: string): string[] {
  const colors: string[] = [];
  
  for (const [color, keywords] of Object.entries(COLOR_KEYWORDS)) {
    for (const keyword of keywords) {
      if (prompt.includes(keyword)) {
        colors.push(color);
        break;
      }
    }
  }
  
  return colors;
}

/**
 * Détecte le framework souhaité
 */
function detectFramework(prompt: string): string | undefined {
  for (const [framework, keywords] of Object.entries(FRAMEWORK_KEYWORDS)) {
    for (const keyword of keywords) {
      if (prompt.includes(keyword)) {
        return framework;
      }
    }
  }
  return undefined;
}

/**
 * Détecte les fonctionnalités demandées
 */
function detectFeatures(prompt: string): string[] {
  const features: string[] = [];
  
  for (const [feature, keywords] of Object.entries(FEATURE_KEYWORDS)) {
    for (const keyword of keywords) {
      if (prompt.includes(keyword)) {
        features.push(feature);
        break;
      }
    }
  }
  
  return features;
}

/**
 * Détecte la langue du prompt
 */
function detectLanguage(prompt: string): string {
  const frenchWords = ['le', 'la', 'un', 'une', 'de', 'avec', 'pour', 'site', 'créer'];
  const englishWords = ['the', 'a', 'an', 'with', 'for', 'create', 'make', 'build'];
  
  let frenchScore = 0;
  let englishScore = 0;
  
  frenchWords.forEach(word => {
    if (prompt.includes(` ${word} `)) frenchScore++;
  });
  
  englishWords.forEach(word => {
    if (prompt.includes(` ${word} `)) englishScore++;
  });
  
  return frenchScore > englishScore ? 'fr' : 'en';
}

/**
 * Extrait les mots-clés significatifs
 */
function extractKeywords(prompt: string, words: string[]): string[] {
  const stopWords = ['le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'et', 'ou', 'pour', 'avec', 'dans', 'sur', 'the', 'a', 'an', 'and', 'or', 'for', 'with', 'in', 'on', 'je', 'veux', 'voudrais', 'créer', 'faire', 'i', 'want', 'create', 'make'];
  
  return words
    .filter(word => word.length > 3)
    .filter(word => !stopWords.includes(word))
    .slice(0, 10);
}

/**
 * Détecte le but/objectif du site
 */
function detectPurpose(prompt: string, category: string): string {
  const purposes: Record<string, string> = {
    ecommerce: 'Vendre des produits en ligne',
    dashboard: 'Visualiser et gérer des données',
    portfolio: 'Présenter des travaux et projets',
    blog: 'Publier du contenu et des articles',
    'landing-pages': 'Convertir des visiteurs en clients',
    saas: 'Fournir un service logiciel',
    mobile: 'Application mobile responsive',
    marketplace: 'Connecter acheteurs et vendeurs'
  };
  
  return purposes[category] || 'Site web polyvalent';
}

/**
 * Détecte l'audience cible
 */
function detectAudience(prompt: string): string {
  const audiences = {
    'b2b': ['entreprise', 'business', 'professionnel', 'corporate', 'b2b'],
    'b2c': ['client', 'consommateur', 'utilisateur', 'public', 'b2c'],
    'artiste': ['artiste', 'créatif', 'designer', 'photographe'],
    'développeur': ['développeur', 'developer', 'tech', 'startup'],
    'e-learning': ['formation', 'cours', 'éducation', 'learning', 'étudiant']
  };
  
  for (const [audience, keywords] of Object.entries(audiences)) {
    for (const keyword of keywords) {
      if (prompt.includes(keyword)) {
        return audience;
      }
    }
  }
  
  return 'grand public';
}

/**
 * Détecte la complexité du projet
 */
function detectComplexity(prompt: string, featureCount: number): 'simple' | 'medium' | 'complex' {
  const complexWords = ['complexe', 'complet', 'avancé', 'full', 'complete', 'advanced', 'professional'];
  const simpleWords = ['simple', 'basique', 'basic', 'minimal', 'quick'];
  
  let complexity = 'medium';
  
  if (simpleWords.some(word => prompt.includes(word))) {
    complexity = 'simple';
  } else if (complexWords.some(word => prompt.includes(word)) || featureCount > 5) {
    complexity = 'complex';
  } else if (featureCount > 3) {
    complexity = 'medium';
  } else {
    complexity = 'simple';
  }
  
  return complexity as 'simple' | 'medium' | 'complex';
}

/**
 * Génère une description enrichie du prompt
 */
export function generateEnrichedDescription(analysis: PromptAnalysis): string {
  const parts = [
    `Un site ${analysis.category}`,
    analysis.style !== 'modern' ? `de style ${analysis.style}` : '',
    analysis.colors.length > 0 ? `avec des couleurs ${analysis.colors.join(', ')}` : '',
    analysis.framework ? `développé en ${analysis.framework}` : '',
    analysis.features.length > 0 ? `incluant: ${analysis.features.slice(0, 3).join(', ')}` : ''
  ];
  
  return parts.filter(p => p).join(' ');
}

/**
 * Score la pertinence d'un template par rapport à l'analyse
 */
export function scoreTemplateMatch(template: any, analysis: PromptAnalysis): number {
  let score = 0;
  
  // Correspondance de catégorie (poids élevé)
  if (template.category === analysis.category) {
    score += 50 * analysis.confidence;
  }
  
  // Correspondance de framework
  if (template.framework && analysis.framework && 
      template.framework.toLowerCase() === analysis.framework.toLowerCase()) {
    score += 20;
  }
  
  // Correspondance des tags avec keywords
  if (template.tags) {
    analysis.keywords.forEach(keyword => {
      if (template.tags.some((tag: string) => tag.toLowerCase().includes(keyword))) {
        score += 5;
      }
    });
  }
  
  // Correspondance des features
  if (template.features) {
    analysis.features.forEach(feature => {
      if (template.features.some((f: string) => f.toLowerCase().includes(feature))) {
        score += 8;
      }
    });
  }
  
  return score;
}
