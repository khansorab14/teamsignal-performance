import SectionBanner from '@/app/components/sectionBanner/SectionBanner';

export interface TeamExecutionData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  bottomCard: string;
  hasBtn: boolean;
  btnText: string;
  btnLink: string;
  contentType: "center" | "left" | "right";
  backgroundColor: string;
}

interface TeamExecutionProps {
  data: TeamExecutionData;
}

function SectionContentBanner({data}: TeamExecutionProps) {
  return (
    <SectionBanner data={data} />
  )
}

export default SectionContentBanner