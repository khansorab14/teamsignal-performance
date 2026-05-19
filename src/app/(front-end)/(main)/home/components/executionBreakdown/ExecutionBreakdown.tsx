import CustomAnimation from "@/app/components/customAnimation";
import styles from "./executionBreakdown.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import ContentTile from "@/app/components/contentTile/ContentTile";
import Link from "next/link";

export interface TeamSignalSection {
  headingNormal: string;
  headingBold: string;
  /** Array of paragraphs describing how breakdowns become visible */
  description: string[];
  revealTitle: string;
  /** Bullet points of insights provided by the Team Signal diagnostic */
  revealsList: string[];
  ctaText: string;
  ctaLink: string;
}

interface ExecutionStagesProps {
  data: TeamSignalSection;
}

function ExecutionBreakdown({ data }: ExecutionStagesProps) {
  const {
    headingNormal,
    headingBold,
    description,
    revealTitle,
    revealsList,
    ctaText,
    ctaLink,
  } = data;
  return (
    <div
      className={`${commonStyles.bsSection} ${commonStyles.bsSectionVariantBlue} ${commonStyles.bsSectionExecutionBreakdownSection}`}
    >
      <div className={commonStyles.secHead}>
        <CustomAnimation>
          <h2 className={commonStyles.secTitle}>
            {headingNormal}
            <span className="cm-bold cm-line-break">{headingBold}</span>
          </h2>
        </CustomAnimation>
        <CustomAnimation delay={0.1}>
          {description.map((paragraph, index) => (
            <p key={index} className={commonStyles.secSubTitle}>
              {paragraph}
            </p>
          ))}
        </CustomAnimation>
      </div>
      <div className={commonStyles.secCont}>
        <div className="cm-container">
          <ul className={`${commonStyles.secContMultipleSectionWrap}`}>
            <li className={commonStyles.secContMultipleSectionItem}>
              <CustomAnimation>
                <h3 className={commonStyles.secSecondaryTitle}>{revealTitle}</h3>
              </CustomAnimation>
              <ul className={`${styles.leaderShowsItemGrid}`}>
                {revealsList.map((reveal, index) => (
                  <li className={styles.leaderShowsItemGridItem} key={index}>
                    <CustomAnimation delay={index * 0.1} className="cm-height-100p">
                      <ContentTile title={reveal} />
                    </CustomAnimation>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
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
  );
}

export default ExecutionBreakdown;
