"use client";

import Link from "next/link";
import styles from "./footer.module.scss";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useDeviceType } from "@/app/helpers/useDeviceType";
import SectionFallback from "@/app/components/common/SectionFallback";

// DYNAMIC IMPORTS
const FooterMobileAccordion = dynamic(
  () => import("./components/FooterMobileAccordion"),
  {
    ssr: false,
    loading: () => <SectionFallback label="Loading footer" />,
  },
);

const FooterDesktopLinks = dynamic(
  () => import("./components/FooterDesktopLinks"),
  {
    loading: () => <SectionFallback label="Loading footer" />,
  },
);

const footerData = [
  {
    title: "Product",
    links: [
      {
        label: "Leader Signal",
        href: "/leader-signal",
      },
      {
        label: "Team Signal Overview",
        href: "/overview",
      },
    ],
  },
  {
    title: "Company",
    links: [
      {
        label: "About Us",
        href: "/about-us",
      },
      {
        label: "Pricing",
        href: "/pricing",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        label: "Terms & Conditions",
        href: "/terms-and-conditions",
      },
      {
        label: "Privacy Policy",
        href: "/privacy-policy",
      },
      {
        label: "Security Practices",
        href: "/security-practices",
      },
    ],
  },
];

function Footer() {
  const { isMobile } = useDeviceType();

  return (
    <div className={styles.bsFooter}>
      <div className="cm-container-lg">
        <div className={styles.footerTopWrap}>
          <div className={styles.footerLogoWrap}>
            <Link href={"/"} className={styles.footerLogoLink}>
              <Image
                src="/images/logo-white.svg"
                alt="Team Signal Logo"
                width={100}
                height={100}
                className={styles.footerLogoImage}
                priority={false}
              />
            </Link>

            <p className={styles.footerLogoText}>
              Transforming leaders through radical self-awareness and actionable
              feedback.
            </p>
          </div>

          <div className={styles.footerLinkWrap}>
            {isMobile ? (
              <FooterMobileAccordion data={footerData} />
            ) : (
              <FooterDesktopLinks data={footerData} />
            )}
          </div>
        </div>

        <div className={styles.footerCopyrightWrap}>
          <p className={styles.footerCopyrightText}>
            &copy; 2026 TeamSignal. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
