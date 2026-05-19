"use client";

import dynamic from "next/dynamic";
import SectionFallback from "@/app/components/common/SectionFallback";
import { PricingData } from "@/app/types/pricing";
import styles from "./bandData.module.scss";
import Image from "next/image";
import IconCard from "../iconCard/IconCard";
import { useState, useEffect } from "react";

const StabilizeTeam = dynamic(() => import("../stabilizeTeam/StabilizeTeam"), {
  ssr: false,
  loading: () => <SectionFallback label="Loading modal" />,
});

export interface CrackCard {
  icon: string;
  title: string;
}

export interface InsightCard {
  number: string;
  title: string;
  description: string;
}

export interface SectionImage {
  alt: string;
  imageUrl?: string;
  mobileUrl: string;
}

export interface TeamSignalBandData {
  _id: string;
  band: "A" | "B" | "C" | "D"; // Assuming standard band levels
  bandName: string;
  heroSection: {
    headingNormal: string;
    headingBold: string;
    subtitle: string;
  };
  descriptionBox: {
    headingNormal: string;
    headingBold: string;
    content: string;
    backgroundColor: string;
  };
  crackCardsSection: {
    headingNormal: string;
    headingBold: string;
    cards: CrackCard[];
  };
  ctaSection: {
    heading: string;
    description: string;
    buttonText: string;
    buttonColor: string;
  };
  costSection: {
    headingNormal: string;
    headingBold: string;
    description: string[];
    image: SectionImage;
    highlightQuote: string;
    bulletPoints: string[];
    bottomDescription: string;
  };
  limitationsSection: {
    headingNormal: string;
    headingBold: string;
    content: string[];
    image: SectionImage;
    highlightedNote: string;
  };
  insightSection: {
    headingNormal: string;
    headingBold: string;
    description: string;
    cardDescription: string;
    cards: InsightCard[];
    contentDescription: string[];
    bottomCallout: string;
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface BandDataProps {
  data: TeamSignalBandData;
  pricingData: PricingData | null;
}

const strainData = [
  {
    id: 1,
    title: "Visible to them",
    description:
      "Start meetings with a 5-minute personal check-in to humanize teammates.",
  },
  {
    id: 2,
    title: "Shared by them",
    description:
      "Leaders explicitly share one “work in progress” or mistake weekly.",
  },
  {
    id: 3,
    title: "Built into how the team works",
    description:
      "Team exercise to renegotiate commitments that are consistently missed.",
  },
];

function BandData({ data, pricingData }: BandDataProps) {
  const {
    band,
    heroSection,
    descriptionBox,
    ctaSection,
    crackCardsSection,
    costSection,
  } = data;
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check if the page has been scrolled down more than 10 pixels
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup the event listener on component unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={styles.bsBandData}>
      {/* Header Section */}
      <div className={styles.bandDataHead}>
        <label className={styles.bandDataLabel}>
          team 360 Diagnostic Result - Band {band}
        </label>
        <h2 className={styles.bandDataHeadTitle}>
          {heroSection.headingNormal}{" "}
          <span className="cm-bold cm-line-break">
            {heroSection.headingBold}
          </span>
        </h2>
        <p className={styles.bandDataHeaderDescription}>
          {heroSection.subtitle}
        </p>
      </div>
      <div className={styles.bandDataBody}>
        {/* Section 1: Visual Breakdown */}
        <div
          className={`${styles.bandDataSectionItem} ${styles.bandDataSectionDivider}`}
        >
          <div className={styles.bandDataCard}>
            <h3 className={styles.bandDataCardTitle}>
              {descriptionBox.headingNormal}{" "}
              <span className="cm-bold cm-line-break">
                {descriptionBox.headingBold}
              </span>
            </h3>
            <div className={styles.bandDataCardDescriptionWrap}>
              <p className={styles.bandDataCardDescription}>
                {descriptionBox.content}
              </p>
            </div>
          </div>
          <div
            className={`${styles.bandDataActionStickyWrap} ${isScrolled ? styles.stickyActive : ""}`}
          >
            <StabilizeTeam
              pricingData={pricingData}
              title={ctaSection.heading}
              desc={ctaSection.description}
              parentStyle={styles.modStabilizeTeam}
            />
          </div>
        </div>

        {/* Section 3: Crack Grid */}
        <div className={styles.bandDataSectionItem}>
          <div className={styles.bandDataGridSection}>
            <div className={styles.bandDataGridItem}>
              <h3 className={styles.bandDataCardTitle}>
                {crackCardsSection.headingNormal}{" "}
                <span className="cm-bold">{crackCardsSection.headingBold}</span>
              </h3>
            </div>
            {crackCardsSection.cards.map((item, index) => (
              <div className={styles.bandDataGridItem} key={index}>
                <IconCard iconName={item.icon} description={item.title} />
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Rescue Mode Details */}
        <div className={styles.bandDataSectionItem}>
          <div className={styles.bandDataBgCard}>
            <div className={styles.bandDataRowSection}>
              <div className={styles.bandDataRowSectionContWrap}>
                <h3 className={styles.bandDataRowSectionContWrapTitle}>
                  {costSection.headingNormal}{" "}
                  <span className="cm-bold cm-line-break">
                    {costSection.headingBold}
                  </span>
                </h3>
                <div
                  className={styles.bandDataRowSectionContWrapDescriptionWrap}
                >
                  {costSection.description.map((desc, index) => (
                    <p key={index} className={styles.bandDataBgCardDescription}>
                      {desc}
                    </p>
                  ))}
                </div>
              </div>
              <div className={styles.bandDataRowSectionImageWrap}>
                <Image
                  src="/images/rescuse-mode.jpg"
                  alt="the cost of staying in RESCUE MODE"
                  width={490}
                  height={488}
                />
              </div>
            </div>
            <p className={styles.bandDataBgCardLabel}>
              {costSection.highlightQuote}
            </p>
            <p className={styles.bandDataBgCardDescription}>
              {costSection.bottomDescription}
            </p>
          </div>
        </div>

        {/* Section 5: Stress Test Disclaimer */}
        <div className={styles.bandDataSectionItem}>
          <div
            className={`${styles.bandDataBgCard} ${styles.bandDataBgCardTransparent}`}
          >
            <div className={styles.bandDataRowSection}>
              <div className={styles.bandDataRowSectionContWrap}>
                <h3 className={styles.bandDataRowSectionContWrapTitle}>
                  what this stress test{" "}
                  <span className="cm-bold cm-line-break">does not do</span>
                </h3>
                <div
                  className={styles.bandDataRowSectionContWrapDescriptionWrap}
                >
                  <p className={styles.bandDataBgCardDescription}>
                    This stress test reflects your perspective as the leader
                    under pressure. It captures how the work feels from where
                    you sit.
                  </p>
                  <p className={styles.bandDataBgCardDescription}>
                    What it cannot show you is how your team experiences
                    ownership, escalation, trade-offs, and risk in real time.
                  </p>
                  <p className={styles.bandDataBgCardDescription}>
                    Your team may confirm what you are seeing. Or they may
                    reveal dynamics that are invisible from your position.
                  </p>
                </div>
              </div>
              <div className={styles.bandDataRowSectionImageWrap}>
                <Image
                  src="/images/stress.png"
                  alt="stress"
                  width={490}
                  height={488}
                />
              </div>
            </div>
            <p className={styles.bandDataBgCardLabel}>
              This result shows how much you are carrying. It does not show why
              the system keeps handing the weight back to you.
            </p>
          </div>
        </div>

        {/* Section 6: Next Steps / Final Section */}
        <div className={styles.bandDataSectionItem}>
          <div className={styles.bandDataSection}>
            <div className={styles.bandDataSectionHead}>
              <h2 className={styles.bandDataSectionTitle}>
                if you want to know why this keeps{" "}
                <span className="cm-bold cm-line-break">
                  happening, and how to change it
                </span>
              </h2>
              <p className={styles.bandDataSectionDescription}>
                Leader Signal shows you how pressure feels from your seat. It
                surfaces where you are carrying more than you should. The
                missing piece is how the rest of the team experiences that
                pressure.
              </p>
            </div>
            <div className={styles.bandDataSectionCont}>
              <div className={styles.bandDataSectionContDataList}>
                <div
                  className={`${styles.bandDataSectionContDataItem} ${styles.gradientCardWrapper}`}
                >
                  <p className={styles.gradientCardWrapperDescription}>
                    {" "}
                    Team Signal gathers the same stress-test signals across your
                    team so you can see whether the strain you are absorbing is:
                  </p>
                  <ul className={styles.gradientCardGrid}>
                    {strainData.map((item) => (
                      <li className={styles.gradientCardGridItem} key={item.id}>
                        <div className={styles.gradientCard}>
                          <span className={styles.gradientCardCount}>
                            0{item.id}
                          </span>
                          <div className={styles.gradientCardContWrap}>
                            <h4 className={styles.gradientCardTitle}>
                              {item.title}
                            </h4>
                            <p className={styles.gradientCardDescription}>
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`${styles.bandDataSectionContDataItem} ${styles.cardWrapper}`}
                >
                  <p className={styles.bandDataSectionDescription}>
                    Seeing that data changes the conversation.
                  </p>
                  <p className={styles.bandDataSectionDescription}>
                    Getting out of rescue mode takes more than data. That is
                    where I work with leaders. Not with a one-time workshop, but
                    with steady support over time to help you build a team that
                    can handle pressure without depending on you to step in.
                  </p>
                  <p
                    className={`${styles.bandDataSectionDescription} ${styles.bandDataSectionDescriptionBold}`}
                  >
                    If you want to see what your team sees and change what
                    happens when the stakes rise, that is the next step.
                  </p>
                </div>
              </div>{" "}
              {/* End bandDataSectionContDataList */}
            </div>{" "}
            {/* End bandDataSectionCont */}
          </div>
        </div>
        {/* End bandDataSection */}
      </div>{" "}
      {/* End bandDataBody */}
    </div>
  );
}

export default BandData;
