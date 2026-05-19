import React from "react";
import Link from "next/link";
import styles from "./sectionBanner.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import TextDividerCard from "../textDividerCard/TextDividerCard";
import CustomAnimation from "../customAnimation";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function SectionBanner({ data }: { data: any }) {
  const {
    headingNormal,
    headingBold,
    description,
    bottomCard,
    btnText,
    btnLink,
  } = data;

  return (
    <div
      className={`${commonStyles.bsSection} ${commonStyles.typExecutionProblem}`}
    >
      <div className="cm-container">
        <div className={styles.bstypExecutionProblem}>
          <div className={styles.bstypExecutionProblemContentWrap}>
            <CustomAnimation>
              <h2 className={commonStyles.secTitle}>
                {headingNormal}{" "}
                <span className="cm-bold cm-line-break">{headingBold}</span>
              </h2>
            </CustomAnimation>

            <div className={styles.descriptionWrap}>
              {description.map((paragraph: string, index: number) => (
                <CustomAnimation key={index} delay={index * 0.1}>
                  <p className={commonStyles.secSubTitle}>{paragraph}</p>
                </CustomAnimation>
              ))}
            </div>

            {bottomCard && bottomCard.length > 0 && (
              <CustomAnimation>
                <div className={styles.bottomTitle}>
                  <TextDividerCard text={bottomCard} />
                </div>
              </CustomAnimation>
            )}

            {btnText && (
              <CustomAnimation>
                <div className={styles.actWrap}>
                  <Link
                    href={btnLink}
                    className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
                  >
                    {btnText}
                  </Link>
                </div>
              </CustomAnimation>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
