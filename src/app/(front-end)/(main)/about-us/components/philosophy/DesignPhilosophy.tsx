import styles from './philiosphy.module.scss';
import commonStyles from  '@/app/components/style.module.scss';
import Image from 'next/image';
import CustomAnimation from '@/app/components/customAnimation';

export interface PhilosophyImage {
  url: string;
  alt: string;
}

export interface PhilosophyCard {
  philosophyContent: string[]; // Array of strings for paragraphs
  imagePosition: "left" | "right";
  image: PhilosophyImage;
}

export interface DesignPhilosophyData {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  philosophyCards: PhilosophyCard[];
}

interface DesignPhilosophyProps {
  data: DesignPhilosophyData;
}

function DesignPhilosophy({data}:DesignPhilosophyProps) {

    const {headingNormal, headingBold, subheading, philosophyCards} = data;

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.testimonialSection}`}>
        <div className={commonStyles.secHead}>
            <CustomAnimation>
                <h2 className={commonStyles.secTitle}>
                    {headingNormal}{' '}<span className='cm-bold cm-line-break-mb'>{headingBold}</span>
                </h2>
            </CustomAnimation>
            {subheading && <CustomAnimation delay={0.1}><p className={commonStyles.secSubTitle}>{subheading}</p></CustomAnimation>}
        </div>
        <div className={commonStyles.secCont}>
            <div className='cm-container'>
                <div className={styles.bsPhilosophy}>
                    <ul className={styles.philosophyCardsListWrap}>
                        {philosophyCards.map((item, index) => {
                            return (
                                <li className={styles.philosophyCardsListItem} key={index}>
                                    <CustomAnimation delay={index * 0.1}>
                                        <div className={styles.philiosphyCard}>
                                            <div className={styles.philosophyImageWrap}>
                                                <Image 
                                                    src={item.image?.url}
                                                    alt={item.image?.alt}
                                                    width={366}
                                                    height={232}
                                                />
                                            </div>   
                                            <div className={styles.philosophyContentWrap}>
                                                {item.philosophyContent.map((desc, index) => <p className={styles.philosophyCardDescription} key={index}>{desc}</p>)}
                                            </div>     
                                        </div>
                                    </CustomAnimation>
                                </li>
                            )
                        })}         
                    </ul>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DesignPhilosophy