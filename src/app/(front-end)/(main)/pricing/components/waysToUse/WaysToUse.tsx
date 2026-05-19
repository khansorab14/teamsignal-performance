import CustomAnimation from '@/app/components/customAnimation';
import commonStyles from '@/app/components/style.module.scss';
import { PricingDataProps } from '@/app/types/pricingCard';
import PricingContainer from '@/app/components/pricingCard/PricingContainer';

export interface TwoWaysUseData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  offerings: PricingDataProps[];
}

interface TwoWaysUseProps {
  data: TwoWaysUseData;
}

function WaysToUse({data}:TwoWaysUseProps) {

    const {headingNormal, headingBold, description, offerings} = data;

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.typPricing}`}>
        <div className={commonStyles.secHead}>
            <CustomAnimation>
                <h2 className={commonStyles.secTitle}>
                    {headingNormal}{' '}<span className='cm-bold cm-line-break'>{headingBold}</span>
                </h2>
            </CustomAnimation>
            {description.map((desc, index) => <CustomAnimation delay={index * 0.1} key={index}><p className={commonStyles.secSubTitle}>{desc}</p></CustomAnimation>)}
        </div>
        <div className={commonStyles.secCont}>
            <div className='cm-container'>
              {offerings && offerings.length > 0 ? (
                  <PricingContainer pricingCards={offerings} showDivider={true}/>
                ) : (
                  <p>No cards found</p> // If you see this, the data is missing
                )}
            </div>
        </div>
    </div>
  )

}

export default WaysToUse