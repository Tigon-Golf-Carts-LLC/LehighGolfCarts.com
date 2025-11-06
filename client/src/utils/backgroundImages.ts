
// Hero background images for Lehigh County Golf Carts
export const HERO_BACKGROUND_IMAGES = [
  'https://lehighgolfcarts.com/attached_assets/a-photograph-of-a-modern-golf-cart-deale_ZRR9v1kzQfaMthBOokf58A_20B5vOAmSkGHA5p1f5W9rQ_1753729066545.png',
  'https://lehighgolfcarts.com/attached_assets/a-photograph-of-a-modern-golf-cart-deale_QWZMkdU-T1G1R0gIQj27Ig_20B5vOAmSkGHA5p1f5W9rQ_1753729066546.png',
  'https://lehighgolfcarts.com/attached_assets/a-photograph-of-a-bright-and-modern-golf_ygMA1CzxR2i0uIyVxAfxjQ_ZqW2atbRQBmR7FYMnoTMSA_1753729066546.png',
  'https://lehighgolfcarts.com/attached_assets/a-photograph-of-a-modern-golf-cart-deale_Y7yKhWLXRMumrUjs_hxvAA_ZqW2atbRQBmR7FYMnoTMSA_1753729066546.png',
  'https://lehighgolfcarts.com/attached_assets/a-photograph-of-a-modern-golf-cart-deale_7Njsr0XSQESldJLCA09jRQ_ZqW2atbRQBmR7FYMnoTMSA_1753729066546.png',
  'https://lehighgolfcarts.com/attached_assets/a-photograph-of-a-modern-golf-cart-deale_4Zm8GRf0Tq-PhiXkQeyN0w_ZqW2atbRQBmR7FYMnoTMSA_1753729066547.png'
];

/**
 * Get a random hero background image
 * Uses a simple hash of the page path to ensure consistent selection per page
 * but different images across different pages
 */
export function getRandomHeroBackground(seed?: string): string {
  if (seed) {
    // Use seed to ensure consistent selection for the same page
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      const char = seed.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    const index = Math.abs(hash) % HERO_BACKGROUND_IMAGES.length;
    return HERO_BACKGROUND_IMAGES[index];
  }
  
  // Random selection if no seed provided
  const randomIndex = Math.floor(Math.random() * HERO_BACKGROUND_IMAGES.length);
  return HERO_BACKGROUND_IMAGES[randomIndex];
}

/**
 * Get a random background image with CSS gradient overlay
 */
export function getHeroBackgroundStyle(seed?: string): React.CSSProperties {
  const backgroundImage = getRandomHeroBackground(seed);
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.8), rgba(29, 78, 216, 0.8)), url('${backgroundImage}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
}
