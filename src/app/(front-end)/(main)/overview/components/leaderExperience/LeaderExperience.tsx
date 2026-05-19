import ImagePointers from '@/app/components/imagePointers/ImagePointers';
import commonStyles from '@/app/components/style.module.scss';
import styles from "./leaderExperience.module.scss";
import CustomAnimation from '@/app/components/customAnimation';

export interface LeadershipExperience {
  title: string;
  description: string;
}

export interface LeadershipImage {
  mobileUrl: string;
  imageUrl: string;
  alt: string;
  caption: string;
}

export interface WhyWorkWithVijayData {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  bringsList: LeadershipExperience[];
  image: LeadershipImage;
  bottomText: string;
}

interface WhyWorkWithVijayProps {
  data: WhyWorkWithVijayData;
}


function LeaderExperience({ data }: WhyWorkWithVijayProps) {
  const { headingNormal, headingBold, subheading, bottomText } = data;

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.typLeaderExperiences}`}>
      <div className="cm-container">
        <div className={styles.bsLeaderExperience}>
          
          <div className={commonStyles.secHead}>
            <CustomAnimation>
            <h2 className={commonStyles.secTitle}>
              {headingNormal} <span className="cm-bold cm-line-break">{headingBold}</span>
            </h2>
            </CustomAnimation>
            <CustomAnimation>
              <p className={commonStyles.secSubTitle}>{subheading}</p>
            </CustomAnimation>
          </div>

          <ImagePointers founder={data} />

          {bottomText && (
            <CustomAnimation>
              <p className={styles.bottomDesc}>{bottomText}</p>
            </CustomAnimation>
          )}
          
        </div>
      </div>  
    </div>
  );
}

export default LeaderExperience;