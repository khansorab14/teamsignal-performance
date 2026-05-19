import SectionBannerCard from '@/app/components/sectionBannerCard/SectionBannerCard';
import commonStyles from '@/app/components/style.module.scss';

export interface TeamSignalCTAData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  hasBtn: boolean;
  btnText: string;
  btnLink: string;
  contentType: "center" | "left" | "right"; 
  backgroundColor: string; 
}

interface TeamSignalCTAProps {
  data: TeamSignalCTAData;
}

function ActionBanner({ data }: TeamSignalCTAProps) {
  // Destructure all properties from the data object
  const { 
    headingNormal, 
    headingBold, 
    description, 
    hasBtn, 
    btnText, 
    btnLink, 
    contentType, 
    backgroundColor 
  } = data;

  return (
    <div className={`${commonStyles.bsSection} `}>
      <div className="cm-container">
        <SectionBannerCard 
          headingNormal={headingNormal}
          headingBold={headingBold}
          description={description}
          hasBtn={hasBtn}
          btnText={btnText}
          btnLink={btnLink}
        />
      </div>
    </div>
  );
}

export default ActionBanner;