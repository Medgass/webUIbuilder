// ============================================
// AI UI Builder - AI Service
// ============================================

import { v4 as uuid } from 'uuid';
import type { DesignNode, AIPrompt, AIGenerationResult, Theme } from '../types';

// Simulated AI response - In production, this would call OpenAI/Claude API
export async function generateDesignFromPrompt(
  prompt: AIPrompt,
  apiKey?: string
): Promise<AIGenerationResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const text = prompt.text.toLowerCase();
  const theme = prompt.context?.theme;
  
  // Parse intent from prompt
  const isLandingPage = text.includes('landing') || text.includes('accueil') || text.includes('home');
  const isEcommerce = text.includes('boutique') || text.includes('shop') || text.includes('store') || text.includes('vêtements');
  const isRestaurant = text.includes('restaurant') || text.includes('menu') || text.includes('food');
  const isDarkTheme = text.includes('dark') || text.includes('sombre');
  const isPastel = text.includes('pastel');
  const isMinimalist = text.includes('minimal') || text.includes('clean') || text.includes('simple');
  const hasHero = text.includes('hero') || isLandingPage;
  const hasFeatures = text.includes('feature') || text.includes('caractéristique') || isLandingPage;
  const hasPricing = text.includes('pricing') || text.includes('tarif') || text.includes('prix');
  const hasTestimonials = text.includes('testimonial') || text.includes('avis') || text.includes('review');
  const hasContact = text.includes('contact') || text.includes('formulaire');
  
  // Build nodes based on analysis
  const nodes: DesignNode[] = [];
  
  // Determine colors
  const primaryColor = isPastel ? '#f472b6' : (theme?.colors.primary || '#3b82f6');
  const bgColor = isDarkTheme ? '#0f172a' : '#ffffff';
  const textColor = isDarkTheme ? '#f8fafc' : '#0f172a';
  
  // Always add navbar
  nodes.push(createNavbar(isEcommerce, primaryColor, bgColor, textColor));
  
  // Add hero section
  if (hasHero || isLandingPage || isEcommerce) {
    nodes.push(createHeroSection(text, primaryColor, bgColor, textColor, isEcommerce, isRestaurant));
  }
  
  // Add features section
  if (hasFeatures) {
    nodes.push(createFeaturesSection(primaryColor, bgColor, textColor));
  }
  
  // Add products for ecommerce
  if (isEcommerce) {
    nodes.push(createProductsSection(primaryColor, bgColor, textColor));
  }
  
  // Add menu for restaurant
  if (isRestaurant) {
    nodes.push(createMenuSection(primaryColor, bgColor, textColor));
  }
  
  // Add testimonials
  if (hasTestimonials) {
    nodes.push(createTestimonialsSection(primaryColor, bgColor, textColor));
  }
  
  // Add pricing
  if (hasPricing) {
    nodes.push(createPricingSection(primaryColor, bgColor, textColor));
  }
  
  // Add contact form
  if (hasContact) {
    nodes.push(createContactSection(primaryColor, bgColor, textColor));
  }
  
  // Add CTA section
  nodes.push(createCTASection(primaryColor, bgColor, textColor));
  
  // Add footer
  nodes.push(createFooter(primaryColor, bgColor, textColor));
  
  // Generate suggestions
  const suggestions = [
    'Ajouter une section témoignages',
    'Modifier les couleurs pour plus de contraste',
    'Ajouter des animations au scroll',
    'Inclure une section FAQ',
    'Optimiser pour mobile',
  ];
  
  return { nodes, suggestions };
}

// ============================================
// Node Generators
// ============================================

function createNavbar(isEcommerce: boolean, primary: string, bg: string, text: string): DesignNode {
  return {
    id: uuid(),
    type: 'navbar',
    name: 'Navigation',
    props: {},
    styles: {
      display: 'flex',
      justifyContent: 'between',
      alignItems: 'center',
      padding: '16px 32px',
      backgroundColor: bg,
      borderWidth: '1px',
      borderColor: bg === '#ffffff' ? '#e2e8f0' : '#334155',
    },
    children: [
      {
        id: uuid(),
        type: 'text',
        name: 'Logo',
        props: { content: 'MonSite', tag: 'span' },
        styles: { fontSize: '24px', fontWeight: '700', color: primary },
        children: [],
      },
      {
        id: uuid(),
        type: 'row',
        name: 'Nav Links',
        props: {},
        styles: { display: 'flex', gap: '32px', alignItems: 'center' },
        children: [
          createNavLink('Accueil', text),
          createNavLink('Services', text),
          createNavLink('À propos', text),
          createNavLink('Contact', text),
          ...(isEcommerce ? [{
            id: uuid(),
            type: 'button' as const,
            name: 'Cart Button',
            props: { label: '🛒 Panier', variant: 'outline' },
            styles: { 
              padding: '8px 16px', 
              borderRadius: '8px', 
              borderWidth: '1px',
              borderColor: primary,
              color: primary,
              backgroundColor: 'transparent',
            },
            children: [],
          }] : []),
          {
            id: uuid(),
            type: 'button',
            name: 'CTA Button',
            props: { label: 'Commencer', variant: 'primary' },
            styles: { 
              padding: '10px 20px', 
              borderRadius: '8px', 
              backgroundColor: primary,
              color: '#ffffff',
              fontWeight: '600',
            },
            children: [],
          },
        ],
      },
    ],
  };
}

function createNavLink(label: string, color: string): DesignNode {
  return {
    id: uuid(),
    type: 'text',
    name: `Nav: ${label}`,
    props: { content: label, tag: 'span' },
    styles: { fontSize: '14px', color, cursor: 'pointer' },
    children: [],
  };
}

function createHeroSection(
  prompt: string, 
  primary: string, 
  bg: string, 
  text: string,
  isEcommerce: boolean,
  isRestaurant: boolean
): DesignNode {
  let title = 'Bienvenue sur notre site';
  let subtitle = 'Découvrez nos services exceptionnels et transformez votre expérience.';
  let ctaLabel = 'Découvrir';
  
  if (isEcommerce) {
    title = 'Nouvelle Collection';
    subtitle = 'Découvrez les dernières tendances mode avec notre sélection exclusive.';
    ctaLabel = 'Voir la collection';
  } else if (isRestaurant) {
    title = 'Saveurs Authentiques';
    subtitle = 'Une expérience culinaire unique avec des ingrédients frais et locaux.';
    ctaLabel = 'Réserver une table';
  }
  
  return {
    id: uuid(),
    type: 'hero',
    name: 'Hero Section',
    props: {},
    styles: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '100px 32px',
      backgroundColor: bg,
      textAlign: 'center',
      minHeight: '600px',
    },
    children: [
      {
        id: uuid(),
        type: 'heading',
        name: 'Hero Title',
        props: { content: title, tag: 'h1' },
        styles: { 
          fontSize: '56px', 
          fontWeight: '800', 
          color: text,
          lineHeight: '1.1',
          maxWidth: '800px',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'paragraph',
        name: 'Hero Subtitle',
        props: { content: subtitle, tag: 'p' },
        styles: { 
          fontSize: '20px', 
          color: bg === '#ffffff' ? '#64748b' : '#94a3b8',
          maxWidth: '600px',
          marginTop: '24px',
          lineHeight: '1.6',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'row',
        name: 'Hero Buttons',
        props: {},
        styles: { display: 'flex', gap: '16px', marginTop: '40px' },
        children: [
          {
            id: uuid(),
            type: 'button',
            name: 'Primary CTA',
            props: { label: ctaLabel, variant: 'primary' },
            styles: { 
              padding: '16px 32px', 
              borderRadius: '12px', 
              backgroundColor: primary,
              color: '#ffffff',
              fontWeight: '600',
              fontSize: '16px',
            },
            children: [],
          },
          {
            id: uuid(),
            type: 'button',
            name: 'Secondary CTA',
            props: { label: 'En savoir plus', variant: 'outline' },
            styles: { 
              padding: '16px 32px', 
              borderRadius: '12px', 
              backgroundColor: 'transparent',
              borderWidth: '2px',
              borderColor: primary,
              color: primary,
              fontWeight: '600',
              fontSize: '16px',
            },
            children: [],
          },
        ],
      },
    ],
  };
}

function createFeaturesSection(primary: string, bg: string, text: string): DesignNode {
  const features = [
    { icon: '🚀', title: 'Rapide', desc: 'Performance optimale garantie' },
    { icon: '🔒', title: 'Sécurisé', desc: 'Protection de vos données' },
    { icon: '💡', title: 'Innovant', desc: 'Technologies de pointe' },
    { icon: '🎯', title: 'Précis', desc: 'Résultats mesurables' },
  ];
  
  return {
    id: uuid(),
    type: 'section',
    name: 'Features Section',
    props: {},
    styles: {
      padding: '80px 32px',
      backgroundColor: bg === '#ffffff' ? '#f8fafc' : '#1e293b',
    },
    children: [
      {
        id: uuid(),
        type: 'heading',
        name: 'Features Title',
        props: { content: 'Nos Avantages', tag: 'h2' },
        styles: { 
          fontSize: '40px', 
          fontWeight: '700', 
          color: text,
          textAlign: 'center',
          marginBottom: '48px',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'row',
        name: 'Features Grid',
        props: {},
        styles: { 
          display: 'flex', 
          gap: '24px', 
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
        },
        children: features.map(f => createFeatureCard(f.icon, f.title, f.desc, primary, bg, text)),
      },
    ],
  };
}

function createFeatureCard(icon: string, title: string, desc: string, primary: string, bg: string, text: string): DesignNode {
  return {
    id: uuid(),
    type: 'card',
    name: `Feature: ${title}`,
    props: {},
    styles: {
      padding: '32px',
      backgroundColor: bg,
      borderRadius: '16px',
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      width: '280px',
    },
    children: [
      {
        id: uuid(),
        type: 'text',
        name: 'Icon',
        props: { content: icon, tag: 'span' },
        styles: { fontSize: '48px', marginBottom: '16px' },
        children: [],
      },
      {
        id: uuid(),
        type: 'heading',
        name: 'Title',
        props: { content: title, tag: 'h3' },
        styles: { fontSize: '20px', fontWeight: '600', color: text, marginBottom: '8px' },
        children: [],
      },
      {
        id: uuid(),
        type: 'paragraph',
        name: 'Description',
        props: { content: desc, tag: 'p' },
        styles: { fontSize: '14px', color: bg === '#ffffff' ? '#64748b' : '#94a3b8' },
        children: [],
      },
    ],
  };
}

function createProductsSection(primary: string, bg: string, text: string): DesignNode {
  const products = [
    { name: 'T-Shirt Premium', price: '39€', img: 'https://via.placeholder.com/300x400/f8fafc/64748b?text=T-Shirt' },
    { name: 'Jean Slim', price: '79€', img: 'https://via.placeholder.com/300x400/f8fafc/64748b?text=Jean' },
    { name: 'Veste Élégante', price: '129€', img: 'https://via.placeholder.com/300x400/f8fafc/64748b?text=Veste' },
    { name: 'Sneakers Urban', price: '99€', img: 'https://via.placeholder.com/300x400/f8fafc/64748b?text=Sneakers' },
  ];
  
  return {
    id: uuid(),
    type: 'section',
    name: 'Products Section',
    props: {},
    styles: { padding: '80px 32px', backgroundColor: bg },
    children: [
      {
        id: uuid(),
        type: 'heading',
        name: 'Products Title',
        props: { content: 'Nos Produits', tag: 'h2' },
        styles: { 
          fontSize: '40px', 
          fontWeight: '700', 
          color: text,
          textAlign: 'center',
          marginBottom: '48px',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'row',
        name: 'Products Grid',
        props: {},
        styles: { 
          display: 'flex', 
          gap: '24px', 
          flexWrap: 'wrap',
          justifyContent: 'center',
        },
        children: products.map(p => ({
          id: uuid(),
          type: 'card' as const,
          name: `Product: ${p.name}`,
          props: {},
          styles: {
            width: '280px',
            backgroundColor: bg,
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          },
          children: [
            {
              id: uuid(),
              type: 'image' as const,
              name: 'Product Image',
              props: { src: p.img, alt: p.name, objectFit: 'cover' },
              styles: { width: '100%', height: '320px' },
              children: [],
            },
            {
              id: uuid(),
              type: 'column' as const,
              name: 'Product Info',
              props: {},
              styles: { padding: '16px' },
              children: [
                {
                  id: uuid(),
                  type: 'text' as const,
                  name: 'Product Name',
                  props: { content: p.name, tag: 'h3' },
                  styles: { fontSize: '16px', fontWeight: '600', color: text },
                  children: [],
                },
                {
                  id: uuid(),
                  type: 'text' as const,
                  name: 'Product Price',
                  props: { content: p.price, tag: 'span' },
                  styles: { fontSize: '18px', fontWeight: '700', color: primary },
                  children: [],
                },
              ],
            },
          ],
        })),
      },
    ],
  };
}

function createMenuSection(primary: string, bg: string, text: string): DesignNode {
  const dishes = [
    { name: 'Entrée du Chef', desc: 'Salade fraîche aux herbes', price: '12€' },
    { name: 'Plat Principal', desc: 'Filet de bœuf sauce béarnaise', price: '28€' },
    { name: 'Dessert Maison', desc: 'Fondant au chocolat', price: '10€' },
  ];
  
  return {
    id: uuid(),
    type: 'section',
    name: 'Menu Section',
    props: {},
    styles: { padding: '80px 32px', backgroundColor: bg },
    children: [
      {
        id: uuid(),
        type: 'heading',
        name: 'Menu Title',
        props: { content: 'Notre Menu', tag: 'h2' },
        styles: { 
          fontSize: '40px', 
          fontWeight: '700', 
          color: text,
          textAlign: 'center',
          marginBottom: '48px',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'column',
        name: 'Menu Items',
        props: {},
        styles: { maxWidth: '600px', margin: '0 auto', gap: '24px', display: 'flex', flexDirection: 'column' },
        children: dishes.map(d => ({
          id: uuid(),
          type: 'row' as const,
          name: `Dish: ${d.name}`,
          props: {},
          styles: { 
            display: 'flex', 
            justifyContent: 'between', 
            alignItems: 'center',
            padding: '16px',
            backgroundColor: bg === '#ffffff' ? '#f8fafc' : '#1e293b',
            borderRadius: '8px',
          },
          children: [
            {
              id: uuid(),
              type: 'column' as const,
              name: 'Dish Info',
              props: {},
              styles: {},
              children: [
                {
                  id: uuid(),
                  type: 'text' as const,
                  name: 'Dish Name',
                  props: { content: d.name, tag: 'h4' },
                  styles: { fontSize: '18px', fontWeight: '600', color: text },
                  children: [],
                },
                {
                  id: uuid(),
                  type: 'text' as const,
                  name: 'Dish Desc',
                  props: { content: d.desc, tag: 'p' },
                  styles: { fontSize: '14px', color: bg === '#ffffff' ? '#64748b' : '#94a3b8' },
                  children: [],
                },
              ],
            },
            {
              id: uuid(),
              type: 'text' as const,
              name: 'Dish Price',
              props: { content: d.price, tag: 'span' },
              styles: { fontSize: '20px', fontWeight: '700', color: primary },
              children: [],
            },
          ],
        })),
      },
    ],
  };
}

function createTestimonialsSection(primary: string, bg: string, text: string): DesignNode {
  const testimonials = [
    { name: 'Marie D.', text: 'Service exceptionnel, je recommande !', avatar: '👩' },
    { name: 'Pierre L.', text: 'Qualité au rendez-vous, équipe professionnelle.', avatar: '👨' },
    { name: 'Sophie M.', text: 'Une expérience inoubliable.', avatar: '👩‍🦰' },
  ];
  
  return {
    id: uuid(),
    type: 'section',
    name: 'Testimonials Section',
    props: {},
    styles: { padding: '80px 32px', backgroundColor: bg === '#ffffff' ? '#f8fafc' : '#1e293b' },
    children: [
      {
        id: uuid(),
        type: 'heading',
        name: 'Testimonials Title',
        props: { content: 'Ce que disent nos clients', tag: 'h2' },
        styles: { 
          fontSize: '40px', 
          fontWeight: '700', 
          color: text,
          textAlign: 'center',
          marginBottom: '48px',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'row',
        name: 'Testimonials Grid',
        props: {},
        styles: { display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' },
        children: testimonials.map(t => ({
          id: uuid(),
          type: 'card' as const,
          name: `Testimonial: ${t.name}`,
          props: {},
          styles: {
            padding: '32px',
            backgroundColor: bg,
            borderRadius: '16px',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            width: '320px',
            textAlign: 'center',
          },
          children: [
            {
              id: uuid(),
              type: 'text' as const,
              name: 'Avatar',
              props: { content: t.avatar, tag: 'span' },
              styles: { fontSize: '48px' },
              children: [],
            },
            {
              id: uuid(),
              type: 'paragraph' as const,
              name: 'Quote',
              props: { content: `"${t.text}"`, tag: 'p' },
              styles: { 
                fontSize: '16px', 
                color: text, 
                fontStyle: 'italic',
                margin: '16px 0',
              },
              children: [],
            },
            {
              id: uuid(),
              type: 'text' as const,
              name: 'Name',
              props: { content: t.name, tag: 'span' },
              styles: { fontSize: '14px', fontWeight: '600', color: primary },
              children: [],
            },
          ],
        })),
      },
    ],
  };
}

function createPricingSection(primary: string, bg: string, text: string): DesignNode {
  const plans = [
    { name: 'Starter', price: '9€', features: ['1 utilisateur', '10 projets', 'Support email'] },
    { name: 'Pro', price: '29€', features: ['5 utilisateurs', 'Projets illimités', 'Support prioritaire', 'API access'], popular: true },
    { name: 'Enterprise', price: '99€', features: ['Utilisateurs illimités', 'Tout inclus', 'Support 24/7', 'SLA garanti'] },
  ];
  
  return {
    id: uuid(),
    type: 'section',
    name: 'Pricing Section',
    props: {},
    styles: { padding: '80px 32px', backgroundColor: bg },
    children: [
      {
        id: uuid(),
        type: 'heading',
        name: 'Pricing Title',
        props: { content: 'Nos Tarifs', tag: 'h2' },
        styles: { 
          fontSize: '40px', 
          fontWeight: '700', 
          color: text,
          textAlign: 'center',
          marginBottom: '48px',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'row',
        name: 'Pricing Cards',
        props: {},
        styles: { display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'stretch' },
        children: plans.map(p => ({
          id: uuid(),
          type: 'card' as const,
          name: `Plan: ${p.name}`,
          props: {},
          styles: {
            padding: '32px',
            backgroundColor: p.popular ? primary : bg,
            borderRadius: '16px',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            width: '300px',
            textAlign: 'center',
            borderWidth: p.popular ? '0' : '1px',
            borderColor: bg === '#ffffff' ? '#e2e8f0' : '#334155',
          },
          children: [
            {
              id: uuid(),
              type: 'text' as const,
              name: 'Plan Name',
              props: { content: p.name, tag: 'h3' },
              styles: { 
                fontSize: '20px', 
                fontWeight: '600', 
                color: p.popular ? '#ffffff' : text,
                marginBottom: '8px',
              },
              children: [],
            },
            {
              id: uuid(),
              type: 'text' as const,
              name: 'Plan Price',
              props: { content: `${p.price}/mois`, tag: 'span' },
              styles: { 
                fontSize: '36px', 
                fontWeight: '700', 
                color: p.popular ? '#ffffff' : primary,
              },
              children: [],
            },
            {
              id: uuid(),
              type: 'column' as const,
              name: 'Features',
              props: {},
              styles: { marginTop: '24px', gap: '8px', display: 'flex', flexDirection: 'column' },
              children: p.features.map(f => ({
                id: uuid(),
                type: 'text' as const,
                name: 'Feature',
                props: { content: `✓ ${f}`, tag: 'span' },
                styles: { 
                  fontSize: '14px', 
                  color: p.popular ? 'rgba(255,255,255,0.9)' : (bg === '#ffffff' ? '#64748b' : '#94a3b8'),
                },
                children: [],
              })),
            },
            {
              id: uuid(),
              type: 'button' as const,
              name: 'Select Plan',
              props: { label: 'Choisir', variant: p.popular ? 'secondary' : 'primary' },
              styles: {
                marginTop: '24px',
                padding: '12px 24px',
                borderRadius: '8px',
                backgroundColor: p.popular ? '#ffffff' : primary,
                color: p.popular ? primary : '#ffffff',
                fontWeight: '600',
                width: '100%',
              },
              children: [],
            },
          ],
        })),
      },
    ],
  };
}

function createContactSection(primary: string, bg: string, text: string): DesignNode {
  return {
    id: uuid(),
    type: 'section',
    name: 'Contact Section',
    props: {},
    styles: { padding: '80px 32px', backgroundColor: bg === '#ffffff' ? '#f8fafc' : '#1e293b' },
    children: [
      {
        id: uuid(),
        type: 'heading',
        name: 'Contact Title',
        props: { content: 'Contactez-nous', tag: 'h2' },
        styles: { 
          fontSize: '40px', 
          fontWeight: '700', 
          color: text,
          textAlign: 'center',
          marginBottom: '48px',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'column',
        name: 'Contact Form',
        props: {},
        styles: { 
          maxWidth: '500px', 
          margin: '0 auto',
          gap: '16px',
          display: 'flex',
          flexDirection: 'column',
        },
        children: [
          {
            id: uuid(),
            type: 'input',
            name: 'Name Input',
            props: { placeholder: 'Votre nom', type: 'text', label: 'Nom' },
            styles: { 
              padding: '12px 16px', 
              borderRadius: '8px',
              borderWidth: '1px',
              borderColor: bg === '#ffffff' ? '#e2e8f0' : '#334155',
              backgroundColor: bg,
              color: text,
            },
            children: [],
          },
          {
            id: uuid(),
            type: 'input',
            name: 'Email Input',
            props: { placeholder: 'votre@email.com', type: 'email', label: 'Email' },
            styles: { 
              padding: '12px 16px', 
              borderRadius: '8px',
              borderWidth: '1px',
              borderColor: bg === '#ffffff' ? '#e2e8f0' : '#334155',
              backgroundColor: bg,
              color: text,
            },
            children: [],
          },
          {
            id: uuid(),
            type: 'textarea',
            name: 'Message Input',
            props: { placeholder: 'Votre message...' },
            styles: { 
              padding: '12px 16px', 
              borderRadius: '8px',
              borderWidth: '1px',
              borderColor: bg === '#ffffff' ? '#e2e8f0' : '#334155',
              backgroundColor: bg,
              color: text,
              minHeight: '120px',
            },
            children: [],
          },
          {
            id: uuid(),
            type: 'button',
            name: 'Submit Button',
            props: { label: 'Envoyer', variant: 'primary' },
            styles: { 
              padding: '14px 28px', 
              borderRadius: '8px',
              backgroundColor: primary,
              color: '#ffffff',
              fontWeight: '600',
            },
            children: [],
          },
        ],
      },
    ],
  };
}

function createCTASection(primary: string, bg: string, text: string): DesignNode {
  return {
    id: uuid(),
    type: 'section',
    name: 'CTA Section',
    props: {},
    styles: { 
      padding: '80px 32px', 
      backgroundColor: primary,
      textAlign: 'center',
    },
    children: [
      {
        id: uuid(),
        type: 'heading',
        name: 'CTA Title',
        props: { content: 'Prêt à commencer ?', tag: 'h2' },
        styles: { 
          fontSize: '40px', 
          fontWeight: '700', 
          color: '#ffffff',
          marginBottom: '16px',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'paragraph',
        name: 'CTA Subtitle',
        props: { content: 'Rejoignez des milliers d\'utilisateurs satisfaits.', tag: 'p' },
        styles: { 
          fontSize: '18px', 
          color: 'rgba(255,255,255,0.9)',
          marginBottom: '32px',
        },
        children: [],
      },
      {
        id: uuid(),
        type: 'button',
        name: 'CTA Button',
        props: { label: 'Démarrer gratuitement', variant: 'secondary' },
        styles: { 
          padding: '16px 32px', 
          borderRadius: '12px',
          backgroundColor: '#ffffff',
          color: primary,
          fontWeight: '700',
          fontSize: '16px',
        },
        children: [],
      },
    ],
  };
}

function createFooter(primary: string, bg: string, text: string): DesignNode {
  return {
    id: uuid(),
    type: 'footer',
    name: 'Footer',
    props: {},
    styles: { 
      padding: '48px 32px', 
      backgroundColor: bg === '#ffffff' ? '#0f172a' : '#020617',
      color: '#94a3b8',
    },
    children: [
      {
        id: uuid(),
        type: 'row',
        name: 'Footer Content',
        props: {},
        styles: { 
          display: 'flex', 
          justifyContent: 'between',
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
          flexWrap: 'wrap',
          gap: '24px',
        },
        children: [
          {
            id: uuid(),
            type: 'text',
            name: 'Copyright',
            props: { content: '© 2024 MonSite. Tous droits réservés.', tag: 'span' },
            styles: { fontSize: '14px' },
            children: [],
          },
          {
            id: uuid(),
            type: 'row',
            name: 'Footer Links',
            props: {},
            styles: { display: 'flex', gap: '24px' },
            children: [
              createNavLink('Confidentialité', '#94a3b8'),
              createNavLink('Conditions', '#94a3b8'),
              createNavLink('Contact', '#94a3b8'),
            ],
          },
        ],
      },
    ],
  };
}

// Export function to get AI suggestions for modifications
export async function getAISuggestions(node: DesignNode, context: string): Promise<string[]> {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const suggestions: string[] = [];
  
  if (node.type === 'button') {
    suggestions.push(
      'Ajouter une ombre portée',
      'Augmenter le padding',
      'Changer en bouton outline',
      'Ajouter une icône',
    );
  } else if (node.type === 'text' || node.type === 'heading') {
    suggestions.push(
      'Augmenter la taille de police',
      'Changer la couleur',
      'Ajouter un gradient',
      'Centrer le texte',
    );
  } else if (node.type === 'section') {
    suggestions.push(
      'Ajouter plus de padding',
      'Changer la couleur de fond',
      'Ajouter une image de fond',
      'Réduire l\'espacement',
    );
  }
  
  return suggestions;
}
