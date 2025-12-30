import { DesignNode, ComponentProps } from '../types/design';
import { v4 as uuid } from 'uuid';

export interface LLMConfig {
  apiKey: string;
  provider: 'openai' | 'anthropic' | 'mock';
  model: string;
  maxTokens: number;
}

export interface GenerationOptions {
  style?: 'modern' | 'classic' | 'minimal' | 'colorful' | 'gradient';
  mood?: 'professional' | 'playful' | 'elegant' | 'energetic' | 'minimalist';
  colorPalette?: string[];
  includeAnimations?: boolean;
  responsiveDesign?: boolean;
  language?: 'en' | 'fr' | 'ar';
}

class LLMService {
  private config: LLMConfig = {
    apiKey: '',
    provider: 'mock',
    model: 'gpt-4-turbo',
    maxTokens: 3000,
  };

  setConfig(config: Partial<LLMConfig>) {
    this.config = { ...this.config, ...config };
  }

  getConfig() {
    return this.config;
  }

  isConfigured() {
    return this.config.apiKey && this.config.provider !== 'mock';
  }

  async generateDesign(
    prompt: string,
    options: GenerationOptions = {}
  ): Promise<{ nodes: DesignNode[]; metadata: Record<string, any> }> {
    if (this.config.provider === 'openai' && this.isConfigured()) {
      return this.generateWithOpenAI(prompt, options);
    } else if (this.config.provider === 'anthropic' && this.isConfigured()) {
      return this.generateWithAnthropic(prompt, options);
    } else {
      return this.generateWithMock(prompt, options);
    }
  }

  private async generateWithOpenAI(
    prompt: string,
    options: GenerationOptions
  ): Promise<{ nodes: DesignNode[]; metadata: Record<string, any> }> {
    const systemPrompt = this.buildSystemPrompt(options);

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`,
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: prompt },
          ],
          temperature: 0.85,
          max_tokens: this.config.maxTokens,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'OpenAI API error');
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content || '{}';

      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('No valid JSON in response');

      const parsed = JSON.parse(jsonMatch[0]);
      return {
        nodes: parsed.nodes || [],
        metadata: {
          provider: 'openai',
          tokens: data.usage?.total_tokens,
          model: this.config.model,
        },
      };
    } catch (error) {
      console.error('OpenAI generation error:', error);
      throw error;
    }
  }

  private async generateWithAnthropic(
    prompt: string,
    options: GenerationOptions
  ): Promise<{ nodes: DesignNode[]; metadata: Record<string, any> }> {
    const systemPrompt = this.buildSystemPrompt(options);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.config.apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: this.config.model,
          max_tokens: this.config.maxTokens,
          system: systemPrompt,
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Anthropic API error');
      }

      const data = await response.json();
      const content = data.content[0]?.text || '{}';

      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('No valid JSON in response');

      const parsed = JSON.parse(jsonMatch[0]);
      return {
        nodes: parsed.nodes || [],
        metadata: {
          provider: 'anthropic',
          model: this.config.model,
        },
      };
    } catch (error) {
      console.error('Anthropic generation error:', error);
      throw error;
    }
  }

  private async generateWithMock(
    prompt: string,
    options: GenerationOptions
  ): Promise<{ nodes: DesignNode[]; metadata: Record<string, any> }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1200));

    const nodes = this.buildMockDesign(prompt, options);

    return {
      nodes,
      metadata: {
        provider: 'mock',
        timestamp: new Date().toISOString(),
        style: options.style || 'modern',
        mood: options.mood || 'professional',
      },
    };
  }

  private buildSystemPrompt(options: GenerationOptions): string {
    return `You are a web design expert. Generate a complete, production-ready web layout as JSON.

Return ONLY a valid JSON object with this structure:
{
  "nodes": [/* array of design nodes */],
  "metadata": {
    "name": "Design Name",
    "description": "Brief description"
  }
}

Design Node Requirements:
- Each node must have: id (uuid), type, name, props, styles, children (array)
- Component types: container, section, row, column, text, heading, button, image, input, card, navbar, hero, footer, feature, testimonial, pricing, cta, divider, spacer
- Styles: display, flexDirection, justifyContent, alignItems, gap, padding, margin, width, height, backgroundColor, color, fontSize, fontWeight, borderRadius, boxShadow, opacity

Style Preference: ${options.style || 'modern'}
Mood: ${options.mood || 'professional'}
Include Animations: ${options.includeAnimations !== false}
Responsive Design: ${options.responsiveDesign !== false}

Generate a complete, visually appealing design that meets these requirements.`;
  }

  private buildMockDesign(prompt: string, options: GenerationOptions): DesignNode[] {
    const text = prompt.toLowerCase();
    const isLanding = text.includes('landing') || text.includes('homepage');
    const isPortfolio = text.includes('portfolio') || text.includes('work');
    const isShop = text.includes('shop') || text.includes('store') || text.includes('ecommerce');
    const isBlog = text.includes('blog');
    const isDashboard = text.includes('dashboard');
    const colors = options.colorPalette || ['#3b82f6', '#8b5cf6', '#ec4899'];

    const nodes: DesignNode[] = [];

    // Navbar
    nodes.push({
      id: uuid(),
      type: 'navbar' as any,
      name: 'Navigation Bar',
      props: { items: ['Home', 'Services', 'Portfolio', 'Contact'] },
      styles: {
        display: 'flex',
        justifyContent: 'between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: options.style === 'minimal' ? '#ffffff' : colors[0],
        color: '#ffffff',
        position: 'sticky' as any,
      },
      children: [],
    });

    // Hero Section
    if (isLanding || isPortfolio) {
      nodes.push({
        id: uuid(),
        type: 'hero' as any,
        name: 'Hero Section',
        props: {
          title: this.extractTitle(prompt),
          subtitle: 'Create beautiful designs with AI',
          ctaText: 'Get Started',
        },
        styles: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '500px',
          padding: '4rem 2rem',
          backgroundColor: options.mood === 'elegant' ? '#1a1a2e' : colors[0],
          color: '#ffffff',
          textAlign: 'center' as any,
        },
        children: [],
      });
    }

    // Features Section
    if (isLanding) {
      nodes.push({
        id: uuid(),
        type: 'section' as any,
        name: 'Features',
        props: {},
        styles: {
          display: 'grid',
          gap: '2rem',
          padding: '4rem 2rem',
          backgroundColor: '#f8f9fa',
        },
        children: this.createFeatureCards(colors),
      });
    }

    // Products Grid (for shops)
    if (isShop) {
      nodes.push({
        id: uuid(),
        type: 'section' as any,
        name: 'Products',
        props: {},
        styles: {
          display: 'grid',
          gap: '1.5rem',
          padding: '4rem 2rem',
        },
        children: this.createProductCards(colors),
      });
    }

    // CTA Section
    nodes.push({
      id: uuid(),
      type: 'cta' as any,
      name: 'Call to Action',
      props: {
        heading: 'Ready to get started?',
        buttonText: 'Contact Us',
      },
      styles: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '3rem 2rem',
        backgroundColor: colors[1],
        color: '#ffffff',
        textAlign: 'center' as any,
      },
      children: [],
    });

    // Footer
    nodes.push({
      id: uuid(),
      type: 'footer' as any,
      name: 'Footer',
      props: {
        columns: ['Product', 'Company', 'Resources', 'Legal'],
      },
      styles: {
        display: 'grid',
        gap: '2rem',
        padding: '3rem 2rem',
        backgroundColor: '#1a1a1a',
        color: '#ffffff',
        borderWidth: '1px',
        borderColor: colors[0],
        borderStyle: 'solid',
      },
      children: [],
    });

    return nodes;
  }

  private extractTitle(prompt: string): string {
    const titleMatch = prompt.match(/(?:for|about|create|build|design)\s+([^.,!?]+)/i);
    return titleMatch ? titleMatch[1].trim() : 'Welcome';
  }

  private createFeatureCards(colors: string[]): DesignNode[] {
    const features = ['Fast', 'Reliable', 'Secure', 'Scalable'];
    return features.map((feature, idx) => ({
      id: uuid(),
      type: 'card' as any,
      name: `${feature} Card`,
      props: {
        title: feature,
        description: `${feature} and efficient solution for your needs`,
      },
      styles: {
        display: 'flex',
        flexDirection: 'column',
        padding: '2rem',
        backgroundColor: '#ffffff',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        borderColor: colors[idx % colors.length],
        borderWidth: '4px',
        borderStyle: 'solid',
      },
      children: [],
    }));
  }

  private createProductCards(colors: string[]): DesignNode[] {
    const products = ['Product 1', 'Product 2', 'Product 3', 'Product 4'];
    return products.map((product, idx) => ({
      id: uuid(),
      type: 'card' as any,
      name: product,
      props: {
        image: 'https://via.placeholder.com/280x200',
        title: product,
        price: `$${Math.floor(Math.random() * 1000) + 10}`,
        rating: '4.5',
      },
      styles: {
        display: 'flex',
        flexDirection: 'column',
        padding: '1rem',
        backgroundColor: colors[idx % colors.length],
        borderRadius: '0.75rem',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        overflow: 'hidden' as any,
      },
      children: [],
    }));
  }
}

export const llmService = new LLMService();
