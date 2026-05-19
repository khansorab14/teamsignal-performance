export interface Option {
  value: string;
  label: string;
}

export interface Question {
  _id: string;
  questionId: string;
  version: number;
  questionText: string;
  type: "singleSelect" | string; // Extended if other types like 'multiSelect' exist
  options: Option[];
  sectionType: "organization" | "team";
  order: number;
  isRequired: boolean;
  isActive: boolean;
  createdBy: string;
  createdAt: string; // Could also use Date if pre-parsed
  __v: number;
}

export interface Organization {
  id: string | null;
  name: string;
  description: string | null;
  isActive: boolean;
}

export interface RootObject {
  organization: Organization;
  organizationQuestions: Question[];
  teamQuestions: Question[];
}

export interface OnboardingQuestionsProps {
  data: RootObject;
}