"use client";
import Image from "next/image";
import styles from "./leaderReceive.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import CustomAnimation from "@/app/components/customAnimation";
import Link from "next/link";
import { useDeviceType } from "@/app/helpers/useDeviceType";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { LeadersReceiveProps } from "@/app/types/leadersReceives";
import LeadersReceiveTile from "./LeadersReceiveTile";
import LeadersReceiveTileMobile from "./LeadersReceiveTileMobile";

// export interface LeadersReceiveItem {
//   stepNumber: string;
//   stepTitle: string;
//   stepDescription: string;
//   icon: string;
//   stepBoldDescription?: string;
//   stepBreadcrumb?: string[];
// }

// export interface LeadersReceiveData {
//   headingNormal: string;
//   headingBold: string;
//   subheading: string;
//   items: LeadersReceiveItem[];
// }

// interface LeadersReceiveProps {
//   data: LeadersReceiveData;
// }

function LeadersReceive({ data }: LeadersReceiveProps) {
  const { headingNormal, headingBold, subheading, items, itemsHeader } = data;
  const { isMobile } = useDeviceType();

  return (
    <div className={commonStyles.bsSection}>
      <div className="cm-container">
        {/* Section Header */}
        <div className={commonStyles.secHead}>
          <CustomAnimation>
            <h2 className={commonStyles.secTitle}>
              {headingNormal} <span className="cm-bold">{headingBold}</span>
            </h2>
          </CustomAnimation>
          <CustomAnimation>
            <p className={commonStyles.secSubTitle}>{subheading}</p>
          </CustomAnimation>
        </div>

        <div className={commonStyles.secCont}>
          <div className={styles.bsLeadersReceive}>
            <CustomAnimation>
              <h3 className={styles.leadersReceiveTitle}>{itemsHeader}</h3>
            </CustomAnimation>

            <div className={styles.leadersReceiveList}>
              {isMobile ? (
                <LeadersReceiveTileMobile data={items} />
              ) : (
                items.map((item, index) => (
                  <CustomAnimation key={index}>
                    <LeadersReceiveTile data={item} />
                  </CustomAnimation>
                ))
              )}
            </div>
            <CustomAnimation className={styles.titleImageWrap}>
              <div id="viewSampleScorecard">
                <p className={styles.titleImageWrapTitle}>
                  Samples to Download
                </p>
                <ul className={styles.imageList}>
                  <li className={styles.imageItemwrap}>
                    <div className={styles.imageWrapBelow}>
                      <Image
                        src="/images/team-signal-scorecard.png"
                        alt="team-signal-scorecard"
                        width={554}
                        height={414}
                      />
                    </div>
                    <p className={styles.imageTitle}>Sample Habit Playbook</p>
                  </li>
                  <li className={styles.imageItemwrap}>
                    <div className={styles.imageWrapBelow}>
                      <Image
                        src="/images/sample-habit-playbook.png"
                        alt="sample-habit-playbook"
                        width={554}
                        height={414}
                      />
                    </div>
                    <p className={styles.imageTitle}>
                      Sample Team Signal Scorecard
                    </p>
                  </li>
                </ul>
              </div>
            </CustomAnimation>
            <CustomAnimation>
              <div className={styles.loginActionWrap}>
                <Link
                  href="/document/sample-score-card.pdf"
                  target="_blank"
                  type="button"
                  download={true}
                  className={`${styles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
                >
                  Download a Sample Scorecard & Playbook
                </Link>
              </div>
            </CustomAnimation>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeadersReceive;
