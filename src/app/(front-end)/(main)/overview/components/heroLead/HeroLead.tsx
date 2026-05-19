import CustomAnimation from '@/app/components/customAnimation';
import styles from './heroLead.module.scss';
import commonStyles from '@/app/components/style.module.scss';
import Image from 'next/image';
import ContentTile from '@/app/components/contentTile/ContentTile';

export interface DeeperViewImage {
  mobileUrl: string;
  imageUrl: string;
  alt: string;
  caption: string;
}

export interface DeeperViewData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  quote: string;
  quoteAttribution: string;
  image: DeeperViewImage;
}

interface DeeperViewProps {
  data: DeeperViewData;
}

function HeroLead({ data }: DeeperViewProps) {
  const { headingNormal, headingBold, description, quote, quoteAttribution, image } = data;

  return (
    <div className={commonStyles.bsSection}>
      <div className="cm-container">
        
        <div className={commonStyles.secHead}>
          <CustomAnimation>
            <h2 className={commonStyles.secTitle}>
              {headingNormal}
              <span className="cm-bold cm-line-break">{headingBold}</span>
            </h2>
          </CustomAnimation>
        </div>

        <div className={commonStyles.secCont}>
          <div className={styles.bsHeroLead}>
            <div className={styles.imageWrap}>
              <CustomAnimation>
                <Image
                  src={image.imageUrl}
                  alt={image.alt}
                  width={498}
                  height={679}
                  className={styles.mainImage}
                />
                <div className={styles.imageDataWrap}>
                  <p className={styles.title}>{` "${image.caption}" `}</p>
                  <p className={styles.desc}>-Anonymnous</p>
                </div>
              </CustomAnimation>
            </div>

            <div className={styles.descWrap}>
                {description.map((para, idx) => (
                    <p key={idx} className={styles.descText}>
                      <CustomAnimation  delay={idx * 0.1}>
                      {para}
                      </CustomAnimation>
                    </p>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroLead;