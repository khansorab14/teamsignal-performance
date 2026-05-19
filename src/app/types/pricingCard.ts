export interface PricingCardProps {
  isRecommended?: boolean;
  title?: string;
  badge?: string; // New field for custom badge text
  longDescription?: string[];
  priceHeader?: string;
  price?: string;
  priceDescription?: string;
  ctaText?: string;
  ctaLink?: string;
  whatsIncluded?: string[];
  customAction?: boolean;          // Add these
  customActionHandle?: () => void;
  showDivider?: boolean;   
  
  descRef?: (el: HTMLDivElement | null) => void;
  benefitRefs?: (el: HTMLDivElement | null) => void;
  forcedHeight?: number;
  forcedBenefitHeight?: number; 
}

// export interface PricingDataProps {
//   data: PricingCardProps;
//   customAction?: boolean;
//   customActionHandle?:() => void;
// }

export type PricingDataProps = PricingCardProps;



