import CustomAnimation from '@/app/components/customAnimation';
import styles from './signalOrigin.module.scss';
import commonStyles from '@/app/components/style.module.scss';
import Image from 'next/image';

export interface OriginImage {
  mobileUrl: string;
  imageUrl: string;
  alt: string;
  caption: string;
}

export interface TeamSignalOriginData {
  headingNormal: string;
  headingBold: string;
  beforeHeading: string;
  beforeSubheading: string;
  description: string[];
  bottomCallout: string;
  image: OriginImage;
}

interface TeamSignalOriginProps {
  data: TeamSignalOriginData;
}

function SignalOrigin({data}:TeamSignalOriginProps) {

  const {headingNormal, headingBold, beforeHeading, beforeSubheading, description, bottomCallout, image} = data;

  return (
    <div className={`${commonStyles.bsSection}`}>
        <div className={commonStyles.secHead}>
            <CustomAnimation>
                <h2 className={commonStyles.secTitle}>
                    {headingNormal}
                    <span className='cm-bold cm-line-break'>{headingBold} </span>
                </h2>
            </CustomAnimation>
        </div>
        <div className={commonStyles.secCont}>
          <div className='cm-container'>
            
            <div className={styles.bsSignalOrigin}>
              <CustomAnimation>
              <div className={styles.signalOriginBody}>
                <div className={styles.signalOriginContentWrap}>
                  <p className={`${styles.signalOriginDescription} ${styles.signalOriginDescriptionBold}`}>{beforeHeading}{' '}{beforeSubheading}</p>
                  {description.map((desc, index) => <p className={styles.signalOriginDescription} key={index}>{desc}</p>)}
                </div>
                <div className={styles.signalOriginImageWrap}>
                  <Image 
                    src={image.imageUrl}
                    alt={image.alt}
                    width={400}
                    height={400}
                  />
                </div>
              </div>
              </CustomAnimation>
              <CustomAnimation>
              <div className={styles.signalOriginFooter}>
                <p className={styles.signalOriginFooterText}>{bottomCallout}</p>
              </div>
              </CustomAnimation>
            </div>
        </div>
        </div>
    </div>
  )
}

export default SignalOrigin