import CustomAnimation from '@/app/components/customAnimation';
import commonStyles from  '@/app/components/style.module.scss';
import styles from './capableTeam.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import IconTitleCard from '@/app/components/iconTitleCard/IconTitleCard';

export interface TeamChallenge {
  title: string;
  description: string;
  /** Restricts icon names to the specific keys used in your system */
  icon: 'priority' | 'pivot' | 'decision' | 'meeting' | 'workload';
}

export interface TeamStallSection {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  challengeQuestion: string;
  challenges: TeamChallenge[];
  ctaText: string;
  ctaLink: string;
}

interface TeamChallengesProps {
  data: TeamStallSection;
}

function WhenCapableTeamStartsToStall({data}:TeamChallengesProps) {

    const {headingNormal, headingBold, subheading, challengeQuestion, challenges, ctaText, ctaLink} = data;

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.typBgGradientWhiteToBlue}`}>
        <div className='cm-container'>
            <div className={commonStyles.secHead}>
                <CustomAnimation>
                    <h2 className={`${commonStyles.secTitle} ${commonStyles.textPrimary}`}>
                    {headingNormal} <span className='cm-bold cm-line-break'>{headingBold}</span>
                    </h2>
                </CustomAnimation>
                <CustomAnimation delay={0.1}><p className={`${commonStyles.secSubTitle} ${commonStyles.textPrimary}`}>{subheading}</p></CustomAnimation>
            </div>
            <div className={`${commonStyles.secCont} ${styles.bsCapableTeam}`}>
                <CustomAnimation>
                    <h3 className={commonStyles.secSecondaryTitle}>{challengeQuestion}</h3>
                </CustomAnimation>
                <ul className={styles.capableTeamCardWrap}>
                    {challenges.map((challenge, index) => {
                        return (
                           <li className={styles.capableTeamCardItem} key={index}>
                                <CustomAnimation delay={index * 0.1}>
                                    <IconTitleCard
                                        iconName={challenge.icon}
                                        text={challenge.title}
                                    />
                                </CustomAnimation>
                            </li>
                        )
                    })}
                </ul>
            </div>
            <CustomAnimation>
                <div className={commonStyles.secFooterAction}>
                    <Link 
                        href={ctaLink}
                        className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
                    >
                        {ctaText}
                    </Link>
                </div>
            </CustomAnimation>
        </div>
    </div>
  )
}

export default WhenCapableTeamStartsToStall