export interface BaseSection {
  type: string;
  sectionOrder: number;
  isEnabled: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
}
