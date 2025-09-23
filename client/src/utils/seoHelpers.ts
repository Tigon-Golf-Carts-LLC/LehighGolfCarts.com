/**
 * SEO utilities for extracting page metadata and generating optimized content
 */

/**
 * Generate a benefit-based meta description from a title
 */
export function generateMetaDescription(title: string): string {
  // Remove brand suffix if present
  const cleanTitle = title.replace(/ - Lehigh County Golf Carts?$/i, '').trim();
  
  // Generate benefit-based description based on page type
  if (cleanTitle.includes('EVOLUTION') || cleanTitle.includes('DENAGO')) {
    return `Experience premium ${cleanTitle} electric golf cart with advanced features and reliable performance. Call 1-844-844-6638.`;
  } else if (cleanTitle.toLowerCase().includes('rental')) {
    return `Rent premium golf carts in Lehigh County with flexible terms and full service support. Call 1-844-844-6638.`;
  } else if (cleanTitle.toLowerCase().includes('service')) {
    return `Professional golf cart maintenance and repair services in Lehigh County with expert technicians. Call 1-844-844-6638.`;
  } else if (cleanTitle.toLowerCase().includes('contact')) {
    return `Get in touch with Lehigh County Golf Carts for expert sales, service, and rental assistance. Call 1-844-844-6638.`;
  } else if (cleanTitle.toLowerCase().includes('about')) {
    return `Learn about Lehigh County's premier golf cart dealership with expert sales and service. Call 1-844-844-6638.`;
  } else if (cleanTitle.toLowerCase().includes('financing')) {
    return `Affordable golf cart financing options with competitive rates and flexible terms available. Call 1-844-844-6638.`;
  } else if (cleanTitle.toLowerCase().includes('inventory')) {
    return `Browse our extensive inventory of new and used golf carts from top brands like DENAGO and EVOLUTION. Call 1-844-844-6638.`;
  } else if (cleanTitle.toLowerCase().includes('policy') || cleanTitle.toLowerCase().includes('terms')) {
    return `Review our ${cleanTitle.toLowerCase()} for Lehigh County Golf Carts services and products. Call 1-844-844-6638.`;
  } else {
    return `Discover ${cleanTitle.toLowerCase()} at Lehigh County Golf Carts with premium quality and expert service. Call 1-844-844-6638.`;
  }
}

/**
 * Extract H1 text from page content or infer from props/filename
 */
export function extractPageTitle(
  h1Text?: string,
  pageTitle?: string,
  fileName?: string
): string {
  if (h1Text) {
    return h1Text;
  }
  
  if (pageTitle) {
    return pageTitle;
  }
  
  if (fileName) {
    // Convert filename to title case
    return fileName
      .replace(/([A-Z])/g, ' $1') // Add space before capital letters
      .replace(/^./, str => str.toUpperCase()) // Capitalize first letter
      .trim();
  }
  
  return 'Lehigh County Golf Carts';
}

/**
 * Extract hero background image from various sources
 */
export function extractHeroImage(
  heroImage?: string,
  backgroundImage?: string,
  defaultImage?: string
): string {
  // Priority order: explicit hero image > background image > default > fallback
  return heroImage || 
         backgroundImage || 
         defaultImage ||
         '/attached_assets/Lehigh County Golf Carts_1753721745051.png';
}

/**
 * Generate canonical URL for a page
 */
export function generateCanonicalUrl(path: string): string {
  // Remove any leading slash and ensure proper format
  const cleanPath = path.replace(/^\/+/, '');
  return `https://lehighgolfcarts.com/${cleanPath}`;
}

/**
 * Generate SEO-friendly keywords for a page
 */
export function generateKeywords(title: string, extraKeywords: string[] = []): string {
  const baseKeywords = [
    'golf carts',
    'Lehigh County',
    'electric golf carts',
    'golf cart sales',
    'golf cart service'
  ];
  
  // Add title-specific keywords
  const titleKeywords: string[] = [];
  if (title.includes('EVOLUTION')) {
    titleKeywords.push('EVOLUTION golf carts', 'EVOLUTION dealer');
  }
  if (title.includes('DENAGO')) {
    titleKeywords.push('DENAGO golf carts', 'DENAGO dealer');
  }
  if (title.toLowerCase().includes('rental')) {
    titleKeywords.push('golf cart rental', 'golf cart hire');
  }
  if (title.toLowerCase().includes('service')) {
    titleKeywords.push('golf cart maintenance', 'golf cart repair');
  }
  
  return [...baseKeywords, ...titleKeywords, ...extraKeywords].join(', ');
}

/**
 * Complete SEO metadata generation for a page
 */
export interface PageSEOData {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImage: string;
  ogType: string;
}

export function generatePageSEO(options: {
  h1Text?: string;
  pageTitle?: string;
  fileName?: string;
  path: string;
  heroImage?: string;
  backgroundImage?: string;
  extraKeywords?: string[];
  ogType?: string;
}): PageSEOData {
  const title = extractPageTitle(options.h1Text, options.pageTitle, options.fileName);
  const fullTitle = title.includes('Lehigh County Golf Carts') 
    ? title 
    : `${title} - Lehigh County Golf Carts`;
  
  return {
    title: fullTitle,
    description: generateMetaDescription(fullTitle),
    keywords: generateKeywords(title, options.extraKeywords),
    canonicalUrl: generateCanonicalUrl(options.path),
    ogImage: extractHeroImage(options.heroImage, options.backgroundImage),
    ogType: options.ogType || 'website'
  };
}