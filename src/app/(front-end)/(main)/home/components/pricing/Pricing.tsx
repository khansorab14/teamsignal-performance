import styles from './pricing.module.scss';
import commonStyles from "@/app/components/style.module.scss";
import { PricingDataProps } from '@/app/types/pricingCard';
import PricingContainer from '@/app/components/pricingCard/PricingContainer';
import CustomAnimation from '@/app/components/customAnimation';

export interface UnderPressureData {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  pricingCards: PricingDataProps[];
}

interface UnderPressureProps {
  data: UnderPressureData;
}

export default function Pricing({ data }: UnderPressureProps) {
  const { headingNormal, headingBold, subheading, pricingCards } = data;

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.typPricing}`}>
      <div className="cm-container">
        <div className={styles.bsPricing}>
          
          <div className={commonStyles.secHead}>
            <CustomAnimation>
              <h2 className={commonStyles.secTitle}>
                {headingNormal} <span className="cm-bold cm-line-break">{headingBold}</span>
              </h2>
            </CustomAnimation>
            <CustomAnimation delay={0.1}>
              <p className={commonStyles.secSubTitle}>
                {subheading}
              </p>
            </CustomAnimation>
          </div>

          <div className={`${commonStyles.secCont}`}>
            {pricingCards && pricingCards.length > 0 ? (
              <PricingContainer pricingCards={pricingCards} showDivider={false}/>
            ) : (
              <p>No cards found</p> // If you see this, the data is missing
            )}
          </div>
        </div>
      </div>
    </div>
  );
}