"use client";
import Image from "next/image";
import CustomAnimation from "../customAnimation";
import styles from "./authLayout.module.scss";
import Link from "next/link";
import { IconButton } from "@mui/material";
import lytAssessment from "@/app/components/layoutAssessment.module.scss";
import { useDeviceType } from "@/app/helpers/useDeviceType";

interface authLayoutProps {
  title?: string;
  titleNormal?: string;
  titleBold?: string;
  subtitle?: string | React.ReactNode;
  description?: string;
  variant?: "row" | "column" | string;
  variantOnboarding?: "row" | "column" | string;
  children: React.ReactNode;
  loginChildWrap?: string;
  backBtn?: string;
  onBackClick?: () => void;
  showLogo?: boolean;
  isAssessmentView?: boolean;
}

function AuthLayout({
  title,
  subtitle,
  description = "",
  variant = "row",
  variantOnboarding = "row",
  backBtn,
  onBackClick,
  children,
  loginChildWrap = "",
  titleNormal,
  titleBold,
  showLogo,
  isAssessmentView,
}: authLayoutProps) {
  const redirectToHomeHandle = () => {
    window.location.href = "/";
  };

  const { isMobile } = useDeviceType();

  return (
    <div
      className={`
        ${styles.bsLogin} ${variant === "column" ? styles.centerLayout : ""} 
        ${variantOnboarding === "column" ? styles.centerLayoutOnboarding : ""} 
        ${variant === "column-loggedin" ? styles.centerLayoutLoggedInWithHeader : ""}
        ${isAssessmentView ? styles.typAssessment : ""}
        ${isAssessmentView ? lytAssessment.lytAssessment : ""}
    `}
    >
      {isMobile && showLogo ? (
        <Link
          href="/home"
          className={`${styles.logoWrapOnboarding} logoWrapOnboarding`}
        >
          <Image
            src={"/images/logo-white.svg"}
            alt="logo"
            width={245}
            height={48}
          />
        </Link>
      ) : (
        showLogo &&
        loginChildWrap && (
          <Link
            href="/home"
            className={`${styles.logoWrapOnboarding} logoWrapOnboarding`}
          >
            <Image
              src={"/images/logo-white.svg"}
              alt="logo"
              width={245}
              height={48}
            />
          </Link>
        )
      )}

      <div className={styles.loginHeadWrap}>
        <CustomAnimation>
          {title ? (
            <h1 className={styles.loginTitle}>
              <span className={`${styles.star} icon icon-astrik`}></span>
              {title}
            </h1>
          ) : (
            <h1 className={styles.loginTitleNormal}>
              {titleNormal} <span className="cm-bold">{titleBold}</span>
            </h1>
          )}
        </CustomAnimation>
        <CustomAnimation delay={0.1}>
          {isAssessmentView ? (
            <div
              className={`${styles.assessmentViewHeader} ${lytAssessment.headerWrap}`}
            >
              <div className={styles.assessmentViewHeaderLeft}>
                <button
                  type="button"
                  onClick={onBackClick}
                  className={`${backBtn ? styles[backBtn] : "d-none"}`}
                >
                  <span className="icon icon-arrow-back"></span>
                </button>
                <p className={styles.subTitle}>{subtitle}</p>
              </div>
              <div className={styles.assessmentViewHeaderRight}>
                <IconButton
                  className={styles.assessmentHomeBtn}
                  onClick={onBackClick}
                >
                  <span className="icon icon-home"></span>
                </IconButton>
              </div>
            </div>
          ) : (
            subtitle && (
              <>
                <p className={styles.subTitle}>{subtitle}</p>
                <button
                  type="button"
                  onClick={onBackClick}
                  className={`${backBtn ? styles[backBtn] : "d-none"}`}
                >
                  <span className="icon icon-arrow-back"></span>
                </button>
              </>
            )
          )}
        </CustomAnimation>
        <CustomAnimation delay={0.2}>
          {description && <p className={styles.loginDesc}>{description}</p>}
        </CustomAnimation>
      </div>
      <CustomAnimation
        className={`${loginChildWrap ? styles[loginChildWrap] : ""} ${lytAssessment.bodyWrap}`}
      >
        {children}
      </CustomAnimation>
    </div>
  );
}

export default AuthLayout;
