import CustomAnimation from '@/app/components/customAnimation';
import styles from './leadershipExperieince.module.scss';
import commonStyles from '@/app/components/style.module.scss';
import Image from 'next/image';

export interface LeadershipImage {
  mobileUrl: string;
  imageUrl: string;
  alt: string;
  caption: string;
}

export interface LeadershipExperienceData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  credibilityHighlights: string[];
  image: LeadershipImage;
}

interface LeadershipExperienceProps {
  data: LeadershipExperienceData;
}

function LeadershipExperience({data}:LeadershipExperienceProps) {
  const {headingNormal, headingBold, description, credibilityHighlights, image} = data;

  const headingBoldPart = headingBold.split(' ');

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.typDarkGradientBg}`}>
        <div className='cm-container'>
            <div className={commonStyles.secCont}>
                <div className={styles.bsLeaderExperience}>
                  <CustomAnimation>
                  <div className={styles.leaderExperienceTitleWrap}>
                    <h2 className={styles.leaderExperienceTitle}>{headingNormal}{' '}{headingBoldPart[0]}
                      <span className={`${styles.headingLg} cm-line-break`}>{headingBoldPart[1]}</span>
                    </h2>
                    <div className={styles.leaderExperienceImageWrap}>
                      <Image
                        src={image.imageUrl}
                        alt={image.alt}
                        width={492}
                        height={695}
                      />
                    </div>
                  </div>
                  </CustomAnimation>
                  <div className={styles.leaderExperienceContWrap}>
                    <div className={styles.leaderExperienceDescriptionWrap}>
                      {description.map((desc, index) => <CustomAnimation key={index} delay={index * 0.1}><p className={styles.leaderExperienceDescription}>{desc}</p></CustomAnimation>)}
                    </div>
                    <CustomAnimation>
                      <div className={styles.leaderExperienceHighlightsCard}>
                        <h4 className={styles.leaderExperienceHighlightsCardTitle}>Credibility Highlights</h4>
                        <ul className={styles.leaderExperienceHighlightsCardPointerList}>
                          {credibilityHighlights.map((item, index) => {
                            return (
                              <li className={styles.leaderExperienceHighlightsCardPointerListItem} key={index}>
                                <span className={`icon icon-pricingList ${styles.leaderExperienceHighlightsCardPointerListItemIcon}`}></span>
                                <p className={styles.leaderExperienceHighlightsCardPointerListText}>{item}</p>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </CustomAnimation>
                  </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default LeadershipExperience