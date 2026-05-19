import CustomAnimation from '@/app/components/customAnimation';
import styles from './whatHappensAfter.module.scss';
import commonStyles from '@/app/components/style.module.scss';
import IconTitleCard from '@/app/components/iconTitleCard/IconTitleCard';

export interface ProcessStepImage {
  mobileUrl: string;
  imageUrl: string;
  alt: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  icon: string;
  image: ProcessStepImage;
}

export interface AfterYouStartData {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  steps: ProcessStep[];
}

interface AfterYouStartProps {
  data: AfterYouStartData;
}

function WhatHappensAfter({data}:AfterYouStartProps) {

    const {headingNormal, headingBold, subheading, steps} = data;

  return (
    <div className={`${commonStyles.bsSection}`}>
        <div className={commonStyles.secHead}>
            <CustomAnimation>
                <h2 className={commonStyles.secTitle}>
                    {headingNormal}{' '}<span className='cm-bold cm-line-break'>{headingBold}</span>
                </h2>
            </CustomAnimation>
            {subheading && <CustomAnimation delay={0.1}><p className={commonStyles.secSubTitle}>{subheading}</p></CustomAnimation>}
        </div>
        <div className={commonStyles.secCont}>
            <div className='cm-container-sm'>
                <div className={styles.bsWhatHappensAfter}>
                    {steps.map((item, index) => {
                        return (
                            <CustomAnimation delay={index * 0.1} className={styles.whatHappensAfterCardItem} key={index}>
                                <IconTitleCard 
                                    iconName={item.icon}
                                    text={item.title}
                                    parentStyle={styles.whatHappensAfterCardTitle}
                                />
                            </CustomAnimation>
                        )
                    })}
                </div>
            </div>
        </div>
    </div>
  )
}

export default WhatHappensAfter