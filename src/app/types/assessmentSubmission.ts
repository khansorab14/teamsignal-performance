export interface AssessmentScoring {
  submissionId: string;
  scoring: {
    scores: number[];
    avg: number;
    min: number;
    n1: number;
    n2: number;
    n3: number;
    n4: number;
    n5: number;
    nLow: number;
    nHigh: number;
    band: 'at_risk' | 'stable' | 'optimal'; // Extend based on your logic
    bandLabel: string;
  };
}

export interface ResultSection {
  title: string;
  description: string;
  /** Contains HTML string content */
  content: string;
}

export interface CrackCard {
  icon: string;
  title: string;
}

export interface InsightCard {
  number: string;
  title: string;
  description: string;
}

export interface SectionImage {
  alt: string;
  imageUrl?: string;
  mobileUrl: string;
}

export interface ResultPageContent {
  _id: string;
  band: "A" | "B" | "C" | "D"; // Assuming standard band levels
  bandName: string;
  heroSection: {
    headingNormal: string;
    headingBold: string;
    subtitle: string;
  };
  descriptionBox: {
    headingNormal: string;
    headingBold: string;
    content: string;
    backgroundColor: string;
  };
  crackCardsSection: {
    headingNormal: string;
    headingBold: string;
    cards: CrackCard[];
  };
  ctaSection: {
    heading: string;
    description: string;
    buttonText: string;
    buttonColor: string;
  };
  costSection: {
    headingNormal: string;
    headingBold: string;
    description: string[];
    image: SectionImage;
    highlightQuote: string;
    bulletPoints: string[];
    bottomDescription: string;
  };
  limitationsSection: {
    headingNormal: string;
    headingBold: string;
    content: string[];
    image: SectionImage;
    highlightedNote: string;
  };
  insightSection: {
    headingNormal: string;
    headingBold: string;
    description: string;
    cardDescription: string;
    cards: InsightCard[];
    contentDescription: string[];
    bottomCallout: string;
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentSubmissionResponse extends AssessmentScoring {
  resultPageContent: ResultPageContent;
}

// Prop interface for the results component
export interface AssessmentResultProps {
  data: AssessmentSubmissionResponse;
}