"use client"
import Link from 'next/link';
import styles from './WhatBringToLeader.module.scss'
import commonStyles from "@/app/components/style.module.scss";
import TriIconDataListCard from '@/app/components/triDataIconListCard/TriIconDataListCard';
import { useDeviceType } from '@/app/helpers/useDeviceType';
import CustomAnimation from '@/app/components/customAnimation';

export interface ConfidentialityFeature {
  title: string;
  description: string;
  icon: string;
}

export interface PrivacyLink {
  label: string;
  url: string;
}

export interface ConfidentialityData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  confidentialityFeatures: ConfidentialityFeature[];
  privacyLinks: PrivacyLink[];
}

interface WhatBringToLeaderProps {
  data: ConfidentialityData;
}

export default function WhatBringToLeader({ data }: WhatBringToLeaderProps) {
  const { 
    headingNormal, 
    headingBold, 
    description, 
    confidentialityFeatures, 
    privacyLinks 
  } = data;

  const { isMobile } = useDeviceType();

  return (
    <>
      <div className={`${commonStyles.bsSection} ${commonStyles.WhatBringToLeader}`}>
        <div className="cm-container">
          <div className={styles.bsWhatBringToLeader}>
            
            {/* 1. Header Section */}
            <div className={commonStyles.secHead}>
              <CustomAnimation>
                <h2 className={commonStyles.secTitle}>
                  {headingNormal} <span className="cm-bold cm-line-break">{headingBold}</span>
                </h2>
              </CustomAnimation>
              {/* Mapping array of paragraphs for the sub-title area */}
              {description.map((para, idx) => (
                <CustomAnimation key={idx} delay={idx * 0.1}>
                  <p className={commonStyles.secSubTitle}>{para}</p>
                </CustomAnimation>
              ))}
            </div>

            {/* 2. Features List Section */}
            <div className={commonStyles.secCont}>
              <TriIconDataListCard
                data={confidentialityFeatures}
                showFooterLink={isMobile}
              />
            </div>
            {/* 3. Privacy Links (Footer area) */}
            {!isMobile && (
              <CustomAnimation>
                <div className={styles.privacybelowText}>
                  <p className="linkDesc">
                    Read our full {" "}
                    <Link href='/privacy-policy' className={styles.privacyLink}>Privacy Policy</Link>
                    {" "}and{" "}
                    <Link href='/security-practices' className={styles.privacyLink}>Security Practices</Link>
                  </p>
                </div>
              </CustomAnimation>
            )}
          </div>
        </div>
      </div>
    </>
  )
}