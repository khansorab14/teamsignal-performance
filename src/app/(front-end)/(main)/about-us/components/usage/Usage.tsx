import TriIconDataListCard from '@/app/components/triDataIconListCard/TriIconDataListCard';
import styles from './usage.module.scss';
import commonStyles from '@/app/components/style.module.scss';
import CustomAnimation from '@/app/components/customAnimation';
import TextDividerCard from '@/app/components/textDividerCard/TextDividerCard';

export interface UseCaseItem {
  icon: string;
  title: string;
  description: string;
}

export interface WhyLeadersUseData {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  useCases: UseCaseItem[];
  bottomCallout: string;
}

interface WhyLeadersUseProps {
  data: WhyLeadersUseData;
}

function Usage({data}:WhyLeadersUseProps) {

  const {headingNormal, headingBold, subheading, useCases, bottomCallout} = data;
 
  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.sectionLightBg}`}>
      <div className={commonStyles.secHead}>
          <CustomAnimation>
              <h2 className={commonStyles.secTitle}>
                  {headingNormal}
                  <span className='cm-bold cm-line-break'>{headingBold} </span>
              </h2>
              {subheading && <p className={commonStyles.secSubTitle}>{subheading}</p>}
          </CustomAnimation>
      </div>
      <div className={commonStyles.secCont}>
        <div className="cm-container">
          <CustomAnimation>
            <TriIconDataListCard data={useCases} isUsage/>
          </CustomAnimation>
          <CustomAnimation className='cm-martop-32'>
            <TextDividerCard text={bottomCallout} isSmallText/>
          </CustomAnimation>
        </div>
      </div>
    </div>
  )
}

export default Usage