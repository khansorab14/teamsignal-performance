import commonStyles from '@/app/components/style.module.scss';
import SectionBannerCard from '@/app/components/sectionBannerCard/SectionBannerCard';
import CustomAnimation from '@/app/components/customAnimation';

export interface StartTeamSignalData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  hasBtn: boolean;
  btnText: string;
  btnLink: string;
  contentType: "center" | "left" | "right";
  backgroundColor: string; // e.g., "#003D82"
}

interface StartTeamSignalProps {
  data: StartTeamSignalData;
}

function SectionBanner({data}:StartTeamSignalProps) {

    const {headingNormal, headingBold, description, hasBtn, btnText, btnLink} = data;

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.testimonialSection}`}>
        <div className='cm-container'>
            <div className={commonStyles.secCont}>
              <CustomAnimation>
                <SectionBannerCard
                    headingNormal={headingNormal}
                    headingBold={headingBold}
                    description={description}
                    hasBtn={hasBtn}
                    btnText={btnText}
                    btnLink={btnLink}
                />
              </CustomAnimation>
            </div>
        </div>
    </div>
  )
}

export default SectionBanner