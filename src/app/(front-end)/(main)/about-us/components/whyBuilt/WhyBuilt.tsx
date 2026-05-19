import styles from './whyBuilt.module.scss';
import commonStyles from  '@/app/components/style.module.scss';
import Image from 'next/image';
import CustomAnimation from '@/app/components/customAnimation';
import IconTitleCard from '@/app/components/iconTitleCard/IconTitleCard';
import TextDividerCard from '@/app/components/textDividerCard/TextDividerCard';

// export interface TrapCard {
//   title: string;
//   icon: string;
// }

// export interface CommonTrap {
//   title: string;
//   description: string[];
// }

// export interface WhyIBuiltData {
//   headingNormal: string;
//   headingBold: string;
//   subheading: string;
//   commonTrap: CommonTrap;
//   trapCards: TrapCard[];
//   bottomCallout: string;
// }

// interface WhyIBuiltProps {
//   data: WhyIBuiltData;
// }

export interface TrapCard {
  title: string;
  icon: string;
}

export interface WhyIBuiltData {
  headingNormal: string;
  headingBold: string;
  // Updated from string to string[] to match your JSON array
  description: string[]; 
  // Added to match the "cardHeading" key in your JSON
  cardHeading: string;    
  trapCards: TrapCard[];
  bottomCallout: string;
}

interface WhyIBuiltProps {
  data: WhyIBuiltData;
}

function WhyBuilt({data}:WhyIBuiltProps) {

  const {headingNormal, headingBold, trapCards, bottomCallout, cardHeading, description} = data;
 
  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.sectionBgGradient} ${commonStyles.sectionPrimaryThemeTitle}`}>
        <div className={commonStyles.secHead}>
            <CustomAnimation>
                <h2 className={commonStyles.secTitle}>
                    {headingNormal}{' '}<span className='cm-bold cm-line-break-mb'>{headingBold}</span>
                </h2>
            </CustomAnimation>
            {description.map((item) => <CustomAnimation delay={0.1} key={item}><p className={commonStyles.secSubTitle}>{item}</p></CustomAnimation>)}
        </div>
        <div className={commonStyles.secCont}>
            <div className='cm-container'>
                <div className={styles.bsWhyBuilt}>
                  <h3 className={`${commonStyles.secSecondaryTitle} ${styles.whyBuiltTitle}`}>{cardHeading}</h3>
                  <ul className={styles.whyBuiltTrapCardList}>
                    {trapCards.map((item, index) => {
                      return (
                        <CustomAnimation delay={index * 0.1} key={index}>
                        <li className={styles.whyBuiltTrapCardListItem} >
                          
                            <IconTitleCard
                              iconName={item.icon}
                              text={item.title}
                            />
                          
                        </li>
                        </CustomAnimation>
                      )
                    })}
                  </ul>
                  <CustomAnimation>
                    <TextDividerCard text={bottomCallout} isSmallText/>
                  </CustomAnimation>
                </div>
            </div>
        </div>
    </div>
  )
}

export default WhyBuilt