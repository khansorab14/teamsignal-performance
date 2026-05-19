import Link from 'next/link';
import styles from './sectionBannerCard.module.scss';
import commonStyles from '@/app/components/style.module.scss';

interface CardProps {
    headingNormal: string;
    headingBold: string;
    description: string[];
    btnText: string;
    btnLink: string;
    hasBtn: boolean;
}

function SectionBannerCard({headingNormal, headingBold, description, btnText, btnLink, hasBtn}:CardProps) {
  return (
    <div className={styles.bsSectionBannerCard}>
        <h2 className={styles.bsSectionBannerCardTitle}>
            {headingNormal}
            <span className='cm-bold cm-line-break'>{headingBold}</span>
        </h2>   
        <div className={styles.bsSectionBannerCardDescriptionWrap}>
            {description.map((item, index) => <p className={styles.bsSectionBannerCardDescription} key={index}>{item}</p>)}
        </div>
        {btnLink &&
            <div className={styles.bsSectionBannerCardActionWrap}>
                <Link 
                    href={btnLink}
                    className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
                >
                    {btnText}
                </Link>
            </div>
        }
    </div>
  )
}

export default SectionBannerCard