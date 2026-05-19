"use client";
import Card from "@/app/components/cards/Card";
import styles from "./programCircle.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import CustomAnimation from "@/app/components/customAnimation";
import Image from "next/image";
import Link from "next/link";
import { useDeviceType } from "@/app/helpers/useDeviceType";

export interface TeamSignalData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  circleStepsImage: string;
  centerTitle: string;
  ctaText: string;
  ctaLink: string;
}

interface TeamSignalProps {
  data: TeamSignalData;
}

function ProgramCircle({ data }: TeamSignalProps) {
  const {
    headingNormal,
    headingBold,
    description,
    circleStepsImage,
    ctaText,
    ctaLink,
  } = data;

  const { isMobile } = useDeviceType();

  return (
    <div
      className={`${commonStyles.bsSection} ${commonStyles.typProgramCircle}`}
    >
      <div className="cm-container">
        <div className={styles.bsProgramCircle}>
          <CustomAnimation>
            <Card typCard="programCard" typCardList="cardWrap">
              <div className={styles.contentWrap}>
                <h2 className={`${commonStyles.secTitle} ${styles.heading}`}>
                  {headingNormal}
                  <span className={`cm-bold cm-line-break ${styles.headingLg}`}>
                    {headingBold}
                  </span>
                </h2>

                {/* Map through descriptionList to render each paragraph separately */}

                <ul className={styles.descWrap}>
                  {description?.map((text, index) => (
                    <li key={index}>
                      <CustomAnimation delay={0.1 * (index + 1)}>
                        <p className={styles.desc}>{text}</p>
                      </CustomAnimation>
                    </li>
                  ))}
                </ul>

                {isMobile && (
                  <div className={styles.imageWrap}>
                    <Image
                      src={circleStepsImage}
                      alt={headingBold}
                      width={478}
                      height={580}
                      priority
                    />
                  </div>
                )}

                <div className={styles.actWrap}>
                  <CustomAnimation>
                    <Link
                      href={ctaLink}
                      className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
                    >
                      {ctaText}
                    </Link>
                  </CustomAnimation>
                </div>
              </div>

              {!isMobile && (
                <div className={styles.imageWrap}>
                  <Image
                    src={circleStepsImage}
                    alt={headingBold}
                    width={478}
                    height={580}
                    priority
                  />
                </div>
              )}
            </Card>
          </CustomAnimation>
        </div>
      </div>
    </div>
  );
}

export default ProgramCircle;
