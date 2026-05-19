import SectionBanner from '@/app/components/sectionBanner/SectionBanner';

export interface StrengthenExecutionData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  ctaText: string;
  ctaLink: string;
}

interface StrengthenExecutionProps {
  data: StrengthenExecutionData;
}

function SectionContentBanner({data} : StrengthenExecutionProps) {
  return (
    <SectionBanner data={data} />
  )
}

export default SectionContentBanner