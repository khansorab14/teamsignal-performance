"use client";
import { useDeviceType } from "@/app/helpers/useDeviceType";
import CustomAnimation from "@/app/components/customAnimation";
import commonStyles from "@/app/components/style.module.scss";
import styles from "./startWithTeamSignal.module.scss";
import Image from "next/image";
import ContentTile from "@/app/components/contentTile/ContentTile";
import Link from "next/link";

export interface HowItWorksStep {
  stepNumber: string;
  stepTitle: string;
  stepDescription: string;
  icon: string;
}

export interface LeaderSignalSection {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  howItWorksTitle: string;
  howItWorks: HowItWorksStep[];
  revealTitle: string;
  reveals: string[];
  ctaText: string;
  ctaLink: string;
}

interface LeaderSignalProps {
  data: LeaderSignalSection;
}

function StartWithLeaderSignal({ data }: LeaderSignalProps) {
  const {
    headingNormal,
    headingBold,
    subheading,
    howItWorksTitle,
    howItWorks,
    revealTitle,
    reveals,
    ctaText,
    ctaLink,
  } = data;

  const { isMobile } = useDeviceType();

  return (
    <div className={`${commonStyles.bsSection}`}>
      <div className="cm-container">
        <div className={commonStyles.secHead}>
          <CustomAnimation>
            <h2 className={`${commonStyles.secTitle}`}>
              {headingNormal} <span className="cm-bold">{headingBold}</span>
            </h2>
          </CustomAnimation>
          <CustomAnimation delay={0.1}>
            <p className={`${commonStyles.secSubTitle}`}>{subheading}</p>
          </CustomAnimation>
        </div>
        <div className={`${commonStyles.secCont}`}>
          <ul className={`${commonStyles.secContMultipleSectionWrap}`}>
            <li className={commonStyles.secContMultipleSectionItem}>
              <CustomAnimation>
                <h3 className={commonStyles.secSecondaryTitle}>
                  {howItWorksTitle}
                </h3>
              </CustomAnimation>
              <div className={styles.bsWorkingProcess}>
                <ul className={styles.workingProcessListWrap}>
                  {howItWorks.map((item, index) => {
                    const countNumber = item.stepNumber
                      ? isMobile
                        ? item.stepNumber.padStart(2, "0")
                        : item.stepNumber
                      : "";

                    return (
                      <li className={styles.workingProcessListItem} key={index}>
                        <CustomAnimation delay={index * 0.1}>
                          <div className={styles.workingProcessCard}>
                            <div className={styles.workingProcessCardIconWrap}>
                              <Image
                                src={`/icons/${item.icon.toLowerCase()}.svg`}
                                alt={item.stepTitle}
                                width={135}
                                height={135}
                                loading="lazy"
                              />
                            </div>
                            <div
                              className={styles.workingProcessCardContentWrap}
                            >
                              <div
                                className={styles.workingProcessCardTitleWrap}
                              >
                                <label
                                  className={
                                    styles.workingProcessCardContentCount
                                  }
                                >
                                  {countNumber}
                                </label>
                                <h3
                                  className={
                                    styles.workingProcessCardContentTitle
                                  }
                                >
                                  {item.stepTitle}
                                </h3>
                              </div>
                              <p
                                className={styles.workingProcessCardContentDesc}
                              >
                                {item.stepDescription}
                              </p>
                            </div>
                          </div>
                        </CustomAnimation>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
            <li className={commonStyles.secContMultipleSectionItem}>
              <CustomAnimation>
                <h3 className={commonStyles.secSecondaryTitle}>
                  {revealTitle}
                </h3>
              </CustomAnimation>
              <ul className={`${styles.leaderShowsItemGrid}`}>
                {reveals.map((reveal, index) => {
                  return (
                    <li className={styles.leaderShowsItemGridItem} key={index}>
                      <CustomAnimation
                        delay={index * 0.1}
                        className="cm-height-100p"
                      >
                        <ContentTile title={reveal} />
                      </CustomAnimation>
                    </li>
                  );
                })}
              </ul>
            </li>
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
  );
}

export default StartWithLeaderSignal;
