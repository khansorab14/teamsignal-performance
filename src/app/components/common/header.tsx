"use client";

import Link from "next/link";
import styles from "./header.module.scss";
import commonStyles from "../style.module.scss";
import Image from "next/image";
import { useState, useEffect, useCallback, memo } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { useDeviceType } from "@/app/helpers/useDeviceType";

// DYNAMIC IMPORTS FOR BETTER PERFORMANCE
const ProfilePopover = dynamic(() => import("./profilePopover"));
const ProfileAccordion = dynamic(() => import("./ProfileAccordion"));
const LogoutButton = dynamic(() => import("./logout"));

interface HeaderProps {
  isLoggedIn: boolean;
}

function Header({ isLoggedIn }: HeaderProps) {
  const [menuState, setMenuState] = useState(false);
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { isMobile } = useDeviceType();

  // OPTIMIZED ROUTE CHANGE HANDLING
  // useEffect(() => {
  //   window.scrollTo(0, 0);

  //   // CLOSE MENU IMMEDIATELY
  //   if (menuState) {
  //     setMenuState(false);
  //   }
  // }, [pathname]);
  // useEffect(() => {
  //   window.scrollTo({
  //     top: 0,
  //     behavior: "smooth",
  //   });

  //   setMenuState(false);
  // }, [pathname]);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    const timer = requestAnimationFrame(() => {
      setMenuState(false);
    });

    return () => cancelAnimationFrame(timer);
  }, [pathname]);

  // OPTIMIZED SCROLL LISTENER
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const menuOpenHandleChange = useCallback(() => {
    setMenuState(true);
  }, []);

  const menuCloseHandleChange = useCallback(() => {
    setMenuState(false);
  }, []);

  const isActive = useCallback(
    (path: string) => (pathname === path ? styles.activeLink : ""),
    [pathname],
  );

  return (
    <>
      <div
        className={`${styles.bsHeader} ${
          isScrolled ? styles.headerSticky : ""
        }`}
      >
        <Link
          href={"/"}
          className={`${styles.logo} ${
            menuState ? styles.mobileMenuActive : ""
          }`}
        >
          <Image
            src="/images/logo-white.svg"
            alt="Team Signal Logo"
            width={100}
            height={100}
            className={styles.logoImage}
            priority
          />
        </Link>

        <nav
          className={`${styles.headerNav} ${menuState ? styles.active : ""}`}
        >
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <Link
                href={"/overview"}
                className={`${styles.navLink} ${isActive("/overview")}`}
              >
                overview
              </Link>
            </li>

            <li className={styles.navItem}>
              <Link
                href={"/pricing"}
                className={`${styles.navLink} ${isActive("/pricing")}`}
              >
                pricing
              </Link>
            </li>

            <li className={styles.navItem}>
              <Link
                href={"/about-us"}
                className={`${styles.navLink} ${isActive("/about-us")}`}
              >
                about
              </Link>
            </li>

            {isLoggedIn && (
              <li className={styles.navItem}>
                <Link
                  href={"/leader-signal"}
                  className={`${styles.navLink} ${isActive("/leader-signal")}`}
                >
                  Leader Signal
                </Link>
              </li>
            )}

            {isMobile && !isLoggedIn && (
              <li className={styles.navItem}>
                <Link
                  href={"/leader-signal"}
                  className={`${styles.navLink} ${isActive("/leader-signal")}`}
                >
                  Start Journey
                </Link>
              </li>
            )}

            {!isLoggedIn && (
              <li className={styles.navItem}>
                <Link
                  href={"/login"}
                  className={`${styles.navLink} ${isActive("/login")}`}
                >
                  Login
                </Link>
              </li>
            )}

            {!isMobile &&
              (isLoggedIn ? (
                <>
                  <li className={`${styles.navItem} ${styles.navItemDesktop}`}>
                    <ProfilePopover />
                  </li>

                  {/* <li className={`${styles.navItem} ${styles.navItemMobile}`}>
                    <ProfileAccordion />
                  </li> */}
                </>
              ) : (
                <li className={styles.navItem}>
                  <Link
                    href={"/leader-signal"}
                    className={`${commonStyles.bsBtn} ${commonStyles.btnSecondary} ${styles.navBtn}`}
                  >
                    Start Journey
                  </Link>
                </li>
              ))}
          </ul>

          {isMobile && isLoggedIn && (
            <div className={styles.mobileProfileNav}>
              <ul className={styles.navList}>
                <li className={styles.navItem}>
                  <Link
                    href={"/profile"}
                    className={`${styles.navLink} ${isActive("/profile")}`}
                  >
                    <span className="icon icon-user"></span>
                    Profile
                  </Link>
                </li>

                <li className={styles.navItem}>
                  <Link
                    href={"/assessments"}
                    className={`${styles.navLink} ${isActive("/assessments")}`}
                  >
                    <span className="icon icon-assessments"></span>
                    Assessments
                  </Link>
                </li>

                <li className={styles.navItem}>
                  <LogoutButton className={styles.navLink} showIcon={true} />
                </li>
              </ul>
            </div>
          )}

          <button
            type="button"
            className={styles.menuClose}
            onClick={menuCloseHandleChange}
            aria-label="Close navigation menu"
          >
            <span className="icon icon-close"></span>
          </button>
        </nav>

        <button
          type="button"
          className={styles.mobileMenuBtn}
          onClick={menuOpenHandleChange}
          aria-label="Open navigation menu"
        >
          <span className={styles.menuBtnBar}></span>
          <span className={styles.menuBtnBar}></span>
          <span className={styles.menuBtnBar}></span>
        </button>
      </div>
    </>
  );
}

export default memo(Header);
