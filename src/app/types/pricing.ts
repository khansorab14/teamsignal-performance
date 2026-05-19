export interface Offering {
    isRecommended: boolean;
    title: string;
    longDescription: string[];
    priceHeader: string;
    price: string;
    priceDescription: string;
    ctaText: string;
    ctaLink: string;
    whatsIncluded: string[];
}

export interface PricingData {
    headingNormal: string;
    headingBold: string;
    subheading: string;
    offerings: Offering[];
}

export interface StabilizeTeamProps {
  pricingData: PricingData | null;
  title: string;
  desc: string;
  parentStyle?: string; // Optional prop for custom styling
}