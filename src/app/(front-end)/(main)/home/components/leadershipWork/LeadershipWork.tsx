"use client"
import CustomAnimation from '@/app/components/customAnimation';
import commonStyles from '@/app/components/style.module.scss';
import styles from './leadershipWork.module.scss'; // Using your provided SCSS import
import Image from 'next/image';
// import ContentTile from '@/app/components/contentTile/ContentTile';
import ImagePointers from '@/app/components/imagePointers/ImagePointers';
import { useDeviceType } from '@/app/helpers/useDeviceType';

export interface ImageDetails {
  mobileUrl: string;
  imageUrl: string;
  alt: string;
  imageTitle: string;
  imageCaption: string;
}

export interface LeadershipBringsItem {
  title: string;
  description: string;
}

export interface FounderDetails {
  headingScript: string;
  headingNormal: string;
  headingBold: string;
  description: string[];
  image: ImageDetails;
  bringHeadingBold: string;
  bringHeadingNormal: string;
  bringsList: LeadershipBringsItem[];
  sideImage: ImageDetails;
}

export interface TeamSignalRoot {
  headingNormal: string;
  headingBold: string;
  founder: FounderDetails;
}

interface LeadershipWorkProps {
  data: TeamSignalRoot;
}

export default function LeadershipWork({ data }: LeadershipWorkProps) {
  const { headingNormal, headingBold, founder } = data;

  const { isMobile } = useDeviceType();

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.typLeadershipWork}`}>
      <div className={commonStyles.secHead}>
        <CustomAnimation>
          <h2 className={commonStyles.secTitle}>
            {headingNormal}
            <span className="cm-bold cm-line-break">{headingBold}</span>
          </h2>
        </CustomAnimation>
      </div>

      <div className={commonStyles.secCont}>
        <div className="cm-container">
          <div className={styles.bsLeadershipWork}>
            
            {/* Top Row: Founder Intro */}
            <div className={styles.whyTeamRow}>
              {!isMobile && (
              <div className={styles.whyTeamImageWrap}>
                <CustomAnimation>
                  <Image
                    src="/images/founder-vijay-team-signal.png"
                    alt={founder.image.alt}
                    width={578}
                    height={646}
                    loading="lazy"
                  />
                </CustomAnimation>
              </div>
              )}
              <div className={styles.whyTeamContentWrap}>
                <CustomAnimation>
                  <h3 className={styles.whyTeamContentWrapTitle}>
                    <span className={`cm-cursive ${commonStyles.CursiveTitle}`}>Hello!</span>
                    <span className={`cm-line-break ${styles.whyTeamContentWrapNormalTitle}`}>
                      <span className="cm-bold">{founder.headingNormal}</span> {founder.headingBold}
                    </span>
                  </h3>
                </CustomAnimation>
                {isMobile && (
                <div className={styles.whyTeamImageWrap}>
                  <CustomAnimation>
                    <Image
                      src="/images/founder-vijay-team-signal.png"
                      alt={founder.image.alt}
                      width={578}
                      height={646}
                      loading="lazy"
                    />
                  </CustomAnimation>
                </div>
                )}
                <CustomAnimation delay={0.1}>
                  {founder.description.map((para, idx) => (
                    <p key={idx} className={styles.whyTeamContentWrapDesc}>{para}</p>
                  ))}
                </CustomAnimation>
              </div>
            </div>

            {/* Bottom Row: Exact structure you requested */}
            <div className={`${styles.whyTeamRow} ${styles.whyTeamRowReverse} ${styles.noGapRow}`}>
              <div className={styles.whyTeamContentWrap}>
                <CustomAnimation>
                  <h3 className={styles.whyTeamContentWrapTitle}>
                    <span className="cm-line-break">
                      <span className="cm-bold">{founder.bringHeadingBold}</span>{' '}{founder.bringHeadingNormal}
                    </span>
                  </h3>
                </CustomAnimation>
              </div>
              <ImagePointers founder={founder} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}