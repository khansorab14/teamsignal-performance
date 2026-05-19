export interface LeadersReceiveItem {
  stepNumber: string;
  stepTitle: string;
  stepDescription: string;
  icon: string;
  stepBoldDescription?: string;
  stepBreadcrumb?: string[]; 
}

export interface LeadersReceiveData {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  itemsHeader: string;
  items: LeadersReceiveItem[];
}

export interface LeadersReceiveProps {
  data: LeadersReceiveData;
}