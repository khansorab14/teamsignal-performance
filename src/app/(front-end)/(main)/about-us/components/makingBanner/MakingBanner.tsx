import styles from "./making.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import CustomAnimation from "@/app/components/customAnimation";

interface MakingOfSection {
  headingNormal: string;
  headingBold: string;
  description: string;
}

// If you are passing the whole JSON array as a prop:
interface MakingOfProps {
  data: MakingOfSection;
}

function MakingBanner({ data }: MakingOfProps) {
  const { headingNormal, headingBold, description } = data;

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.makingSection}`}>
      <div className="cm-container">
        <CustomAnimation>
          <div className={styles.bsMaking}>
            <div
              className={`${commonStyles.secHead} ${styles.makingTitleWrap}`}
            >
              <h2 className={`${commonStyles.secTitle} ${styles.makingTitle}`}>
                {headingNormal}
                <span className="cm-bold cm-line-break">{headingBold} </span>
              </h2>
            </div>
            <div className={`${commonStyles.secCont} ${styles.makingContWrap}`}>
              {description && (
                <p
                  className={` ${commonStyles.secSubTitle} ${styles.makingInfo}`}
                >
                  {description}
                </p>
              )}
            </div>
          </div>
        </CustomAnimation>
      </div>
    </div>
  );
}

export default MakingBanner;
