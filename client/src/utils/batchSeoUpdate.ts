/**
 * Batch SEO update utility for systematically processing all pages
 */

import { generatePageSEO } from './seoHelpers';

export interface BatchSEOUpdate {
  filePath: string;
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogImage: string;
  ogType: string;
}

/**
 * Common SEO templates for different page types
 */
export const seoTemplates = {
  vehicle: {
    title: (vehicleName: string) => vehicleName,
    description: (vehicleName: string) => `Experience premium ${vehicleName} electric golf cart with advanced features and reliable performance. Call 1-844-844-6638.`,
    keywords: (vehicleName: string) => `${vehicleName}, electric golf cart, premium vehicle, Lehigh County golf carts`,
    ogType: 'product'
  },
  policy: {
    title: (policyName: string) => policyName,
    description: (policyName: string) => `Review our ${policyName.toLowerCase()} for Lehigh County Golf Carts services and products. Call 1-844-844-6638.`,
    keywords: (policyName: string) => `${policyName}, policy, terms, Lehigh County golf carts`,
    ogType: 'website'
  },
  town: {
    title: (townName: string) => `Golf Cart Sales & Service in ${townName}`,
    description: (townName: string) => `Professional golf cart sales, service, and rentals serving ${townName} and surrounding areas in Lehigh County, PA. Call 1-844-844-6638.`,
    keywords: (townName: string) => `golf carts ${townName}, ${townName} golf cart dealer, Lehigh County, Pennsylvania`,
    ogType: 'website'
  },
  rental: {
    title: (location: string) => `Golf Cart Rentals in ${location}`,
    description: (location: string) => `Rent premium golf carts in ${location} with flexible terms and full service support throughout Lehigh County, PA. Call 1-844-844-6638.`,
    keywords: (location: string) => `golf cart rental ${location}, ${location} golf cart hire, Lehigh County rentals`,
    ogType: 'website'
  }
};

/**
 * Vehicle model name mappings
 */
export const vehicleNameMap: Record<string, string> = {
  'DenagoEvCity': 'DENAGO® EV CITY',
  'DenagoEvNomad': 'DENAGO® EV NOMAD',
  'DenagoEvNomadXL': 'DENAGO® EV NOMAD XL',
  'DenagoEVRoverXL': 'DENAGO® EV ROVER XL',
  'DenagoEvRoverXL6': 'DENAGO® EV ROVER XL6',
  'DenagoEvRoverXXL': 'DENAGO® EV ROVER XXL',
  'EvolutionClassic2Plus': 'EVOLUTION® CLASSIC 2 PLUS',
  'EvolutionClassic2Pro': 'EVOLUTION® CLASSIC 2 PRO',
  'EvolutionClassic4Plus': 'EVOLUTION® CLASSIC 4 PLUS',
  'EvolutionCarrier6Plus': 'EVOLUTION® CARRIER 6 PLUS',
  'EvolutionCarrier8Plus': 'EVOLUTION® CARRIER 8 PLUS',
  'EvolutionD5Maverick4': 'EVOLUTION® D5 MAVERICK 4',
  'EvolutionD5Maverick4Plus': 'EVOLUTION® D5 MAVERICK 4 PLUS',
  'EvolutionD5Maverick6': 'EVOLUTION® D5 MAVERICK 6',
  'EvolutionD5Maverick6Plus': 'EVOLUTION® D5 MAVERICK 6 PLUS',
  'EvolutionD5Ranger22Plus': 'EVOLUTION® D5 RANGER 2+2 PLUS',
  'EvolutionD5Ranger6Plus': 'EVOLUTION® D5 RANGER 6 PLUS',
  'EvolutionD6MaxGT4': 'EVOLUTION® D6 MAX GT4',
  'EvolutionD6MaxGT6': 'EVOLUTION® D6 MAX GT6',
  'EvolutionD6MaxXT4': 'EVOLUTION® D6 MAX XT4',
  'EvolutionD6MaxXT6': 'EVOLUTION® D6 MAX XT6',
  'EvolutionForester4Plus': 'EVOLUTION® FORESTER 4 PLUS',
  'EvolutionTurfman1000': 'EVOLUTION® TURFMAN 1000'
};

/**
 * Policy name mappings
 */
export const policyNameMap: Record<string, string> = {
  'PrivacyPolicyPage': 'Privacy Policy',
  'TermsConditionsPage': 'Terms & Conditions',
  'ReturnPolicyPage': 'Return Policy',
  'DeliveryPolicyPage': 'Delivery Policy',
  'RentalPolicyPage': 'Rental Policy',
  'PublishingPolicyPage': 'Publishing Policy',
  'DiversityPolicyPage': 'Diversity Policy',
  'FeedbackPolicyPage': 'Feedback Policy',
  'StoragePolicyPage': 'Storage Policy',
  'EthicsPolicyPage': 'Ethics Policy',
  'CorrectionsPolicyPage': 'Corrections Policy',
  'StaffingReportPage': 'Staffing Report'
};

/**
 * Generate SEO update for a vehicle page
 */
export function generateVehicleSEO(fileName: string): BatchSEOUpdate {
  const cleanFileName = fileName.replace('.tsx', '').replace(/Page$/, '');
  const vehicleName = vehicleNameMap[cleanFileName] || cleanFileName.replace(/([A-Z])/g, ' $1').trim();
  
  return {
    filePath: `client/src/pages/vehicles/${fileName}`,
    title: seoTemplates.vehicle.title(vehicleName),
    description: seoTemplates.vehicle.description(vehicleName),
    keywords: seoTemplates.vehicle.keywords(vehicleName),
    canonicalUrl: `https://lehighgolfcarts.com/vehicles/${cleanFileName.toLowerCase()}`,
    ogImage: '/attached_assets/a-photograph-of-a-modern-golf-cart-deale_1Cnk505HSlGhjw-TPLFg9w_nDZV9Dn5QHiGR5OY8JPBgA_1753453234033.png',
    ogType: seoTemplates.vehicle.ogType
  };
}

/**
 * Generate SEO update for a policy page
 */
export function generatePolicySEO(fileName: string): BatchSEOUpdate {
  const cleanFileName = fileName.replace('.tsx', '');
  const policyName = policyNameMap[cleanFileName] || cleanFileName.replace(/([A-Z])/g, ' $1').replace(/Page$/, '').trim();
  
  return {
    filePath: `client/src/pages/policies/${fileName}`,
    title: seoTemplates.policy.title(policyName),
    description: seoTemplates.policy.description(policyName),
    keywords: seoTemplates.policy.keywords(policyName),
    canonicalUrl: `https://lehighgolfcarts.com/policies/${cleanFileName.toLowerCase().replace('page', '')}`,
    ogImage: '/attached_assets/Lehigh County Golf Carts_1753721745051.png',
    ogType: seoTemplates.policy.ogType
  };
}