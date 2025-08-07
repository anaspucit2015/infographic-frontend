
import { ParsedContent } from './contentParser';

export interface TemplateConfig {
  layout: 'grid' | 'vertical' | 'horizontal' | 'mixed';
  columns: number;
  showNumbers: boolean;
  showIcons: boolean;
  colorScheme: 'gradient' | 'solid' | 'alternating';
}

export const generateTemplateConfig = (content: ParsedContent): TemplateConfig => {
  const totalItems = content.sections.length + content.keyPoints.length;
  
  switch (content.contentType) {
    case 'steps':
      return {
        layout: totalItems <= 6 ? 'grid' : 'vertical',
        columns: totalItems <= 4 ? 2 : totalItems <= 9 ? 3 : 4,
        showNumbers: true,
        showIcons: true,
        colorScheme: 'gradient'
      };
      
    case 'tips':
      return {
        layout: 'grid',
        columns: totalItems <= 4 ? 2 : totalItems <= 9 ? 3 : 4,
        showNumbers: false,
        showIcons: true,
        colorScheme: 'alternating'
      };
      
    case 'comparison':
      return {
        layout: 'horizontal',
        columns: 2,
        showNumbers: false,
        showIcons: false,
        colorScheme: 'solid'
      };
      
    case 'breakdown':
      return {
        layout: 'mixed',
        columns: 2,
        showNumbers: false,
        showIcons: true,
        colorScheme: 'gradient'
      };
      
    case 'list':
      return {
        layout: 'grid',
        columns: totalItems <= 6 ? 2 : totalItems <= 12 ? 3 : 4,
        showNumbers: false,
        showIcons: false,
        colorScheme: 'solid'
      };
      
    default:
      return {
        layout: 'vertical',
        columns: 1,
        showNumbers: false,
        showIcons: false,
        colorScheme: 'solid'
      };
  }
};

export const getIconForSection = (heading: string, index: number): string => {
  const headingLower = heading.toLowerCase();
  
  // Icon mapping based on common keywords
  if (/profile|user|account/i.test(headingLower)) return '👤';
  if (/content|post|write/i.test(headingLower)) return '📝';
  if (/engage|comment|like/i.test(headingLower)) return '💬';
  if (/network|connect|follow/i.test(headingLower)) return '🤝';
  if (/analytic|metric|data/i.test(headingLower)) return '📊';
  if (/growth|increase|boost/i.test(headingLower)) return '📈';
  if (/strategy|plan|goal/i.test(headingLower)) return '🎯';
  if (/time|schedule|timing/i.test(headingLower)) return '⏰';
  if (/visual|image|video/i.test(headingLower)) return '🎨';
  if (/hashtag|tag/i.test(headingLower)) return '#️⃣';
  
  // Fallback icons
  const fallbackIcons = ['💡', '⭐', '🚀', '🔥', '💎', '🌟', '⚡', '🎪', '🔑', '🎁'];
  return fallbackIcons[index % fallbackIcons.length];
};

export const getColorForIndex = (index: number, total: number, baseColor: string, scheme: TemplateConfig['colorScheme']): string => {
  if (scheme === 'solid') return baseColor;
  
  // Generate color variations
  const hue = parseInt(baseColor.slice(1), 16);
  const hueNumber = (hue >> 16) & 255; // Extract red component as base hue
  
  if (scheme === 'gradient') {
    const variation = (index / Math.max(total - 1, 1)) * 60 - 30; // ±30 degree variation
    return `hsl(${(hueNumber + variation) % 360}, 70%, 75%)`;
  }
  
  if (scheme === 'alternating') {
    const colors = [baseColor, `hsl(${(hueNumber + 40) % 360}, 70%, 75%)`, `hsl(${(hueNumber + 80) % 360}, 70%, 75%)`];
    return colors[index % colors.length];
  }
  
  return baseColor;
};
