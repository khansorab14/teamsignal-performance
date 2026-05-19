import CustomAnimation from "@/app/components/customAnimation";
import styles from "./predictableWays.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import Link from "next/link";

export interface PredictionStage {
  /** The numerical identifier for the stage (e.g., "0", "1") */
  stageNumber: string;
  stageName: string;
  /** Restricts values to the valid color options for the UI */
  stageColor: "yellow" | "orange" | "green" | "blue";
  description: string;
}

export interface PredictionStagesSection {
  headingNormal: string;
  headingBold: string;
  /** Collection of descriptive paragraphs */
  description: string[];
  stagesTitle: string;
  stages: PredictionStage[];
  /** A concluding note about team movement between stages */
  stagesNote: string;
  ctaText: string;
  ctaLink: string;
}

interface PredictionStagesProps {
  data: PredictionStagesSection;
}

function PredictableWays({ data }: PredictionStagesProps) {
  const {
    headingNormal,
    headingBold,
    description,
    stagesTitle,
    stages,
    stagesNote,
    ctaText,
    ctaLink,
  } = data;
  return (
    <div className={`${commonStyles.bsSection}`}>
      <div className="cm-container">
        <div className={commonStyles.secHead}>
          <CustomAnimation>
            <h2 className={`${commonStyles.secTitle}`}>
              {headingNormal}{" "}
              <span className="cm-bold cm-line-break">{headingBold}</span>
            </h2>
          </CustomAnimation>
          <CustomAnimation delay={0.1}>
            <ul className={commonStyles.secDescpList}>
              {description.map((paragraph, index) => (
                <li key={index} className={commonStyles.secDescpListItem}>
                  <p  className={commonStyles.secSubTitle}>{paragraph}</p>
                </li>
            ))}
            </ul>
          </CustomAnimation>
        </div>
        <div className={`${commonStyles.secCont}`}>
          <ul className={`${commonStyles.secContMultipleSectionWrap}`}>
            <li className={commonStyles.secContMultipleSectionItem}>
                <div className={styles.bsProcess}>
                  <div className={styles.processCanvas}>
                    <div className={styles.processHead}>
                      <CustomAnimation>
                        <h3 className={styles.processTitle}>{stagesTitle}</h3>
                      </CustomAnimation>
                    </div>
                    <div className={styles.processCont}>
                      <ul className={styles.processListWrap}>
                        {stages?.map((item, index) => {
                          return (
                            <li className={styles.processListItem} key={index}>
                              <CustomAnimation
                                key={index}
                                delay={index * 0.08}
                                className={styles.processItem}
                              >
                                <div className={styles.processCard}>
                                  <strong className={styles.processCardStageText}>
                                    STAGE
                                  </strong>
                                  <label
                                    className={`${styles.processCount} ${index === 0 ? styles.typ0 : index === 1 ? styles.typ1 : index === 2 ? styles.typ2 : index === 3 ? styles.typ3 : ""}`}
                                  >
                                    {index}
                                  </label>
                                  <div className={styles.processTextWrap}>
                                    <h4 className={styles.prcocessCardTitle}>
                                      {item.stageName}
                                    </h4>
                                    <p className={styles.processCardDesc}>
                                      {item.description}
                                    </p>
                                  </div>
                                </div>
                              </CustomAnimation>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    {/* <CustomAnimation> */}
                      <div className={styles.processFoot}>
                        <CustomAnimation>
                          <p className={styles.processDesc}>{stagesNote}</p>
                        </CustomAnimation>
                        <CustomAnimation>
                          <Link
                            href={ctaLink}
                            className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${styles.processActionBtn}`}
                          >
                            {ctaText}
                          </Link>
                        </CustomAnimation>
                      </div>
                    {/* </CustomAnimation> */}
                  </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default PredictableWays;
