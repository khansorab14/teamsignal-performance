"use client";
import styles from "./banner.module.scss";
import Image from "next/image";
import commonStyles from "../style.module.scss";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import { EffectFade, Pagination, Autoplay, Navigation } from "swiper/modules";
import { usePathname } from "next/navigation";
import { useMemo, useRef, useEffect } from "react";
import { useDeviceType } from "@/app/helpers/useDeviceType";

interface BannerImage {
  mobileUrl: string;
  imageUrl: string;
  alt: string;
  caption?: string;
}

interface BannerVideo {
  url: string;
  title: string;
  isYoutube: boolean;
  description: string;
  thumbnail: {
    url: string;
    alt: string;
  };
}

interface BannerSlide {
  headingNormal?: string;
  headingBold: string;
  description: string;
  hasBtn: boolean;
  btnText: string;
  secondaryBtnText: string;
  note: string[];
  contentType: "left" | "center" | "right";
  // Video URLs from API
  videoURL?: string;
  mobileVideoUrl?: string;
  // Legacy fields (keeping for backward compatibility)
  isVideo?: boolean;
  video?: BannerVideo;
  image?: BannerImage;
}

// The root data is an array of these slides
type BannerSliderData = BannerSlide[];

interface BannerSliderProps {
  data: BannerSliderData;
  variant?: string;
}

export default function BannerNew({ data, variant }: BannerSliderProps) {
  const pathName = usePathname();
  const isHome = pathName === "/" || pathName.includes("home");
  const { isMobile } = useDeviceType();
  const videoRef = useRef<HTMLVideoElement>(null);

  console.log(pathName, "pathName", isHome);

  const scrollToSection = () => {
    const element = document.getElementById("viewSampleScorecard");
    if (element) {
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - 120;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;

      const playPromise = videoRef.current.play();

      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, []);

  const slidesWithIds = useMemo(() => {
    return data.map((item, index) => ({
      ...item,
      id: `banner-slide-${index}-${item.headingBold.slice(0, 5)}`,
    }));
  }, [data]);
  return (
    <div
      className={`${styles.bsBanner} ${variant === "small-height" ? styles.bannerTypSm : ""}`}
    >
      <Swiper
        spaceBetween={30}
        effect={"fade"}
        fadeEffect={{
          crossFade: true, // Add this block
        }}
        loop={data.length > 1}
        pagination={{
          clickable: true,
        }}
        observer={true}
        observeParents={true}
        watchSlidesProgress={true}
        modules={[EffectFade, Pagination, Autoplay, Navigation]}
        className="mySwiper"
      >
        {slidesWithIds.map((item, index) => {
          const slideLength = data.length <= 1;
          const isPriorityImage = index === 0;
          const videoPreload =
            isPriorityImage || slideLength ? "metadata" : "none";

          console.log(slideLength, "slideLength");

          return (
            <SwiperSlide key={item.id}>
              <div
                className={`${styles.bsBannerSlide} ${item.contentType === "center" ? "" : styles.contentLeft}`}
              >
                {item.videoURL && item?.videoURL != "" ? (
                  <div className={styles.videoWrap}>
                    <video
                      ref={videoRef}
                      className={styles.videoTagObject}
                      autoPlay
                      muted
                      loop
                      preload={videoPreload}
                      playsInline
                      poster={
                        isMobile ? item.image?.mobileUrl : item.image?.imageUrl
                      }
                      {...({ "webkit-playsinline": "true" } as any)}
                    >
                      <source
                        src={
                          isMobile
                            ? item.mobileVideoUrl || item.videoURL
                            : item.videoURL
                        }
                        type="video/mp4"
                      />
                      {/* <source
                        media="(max-width: 768px)"
                        src={item.mobileVideoUrl || item.videoURL}
                        type="video/mp4"
                      />
                      <source
                        media="(min-width: 769px)"
                        src={item.videoURL}
                        type="video/mp4"
                      /> */}
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ) : (
                  <div className={`${styles.imgWrap}`}>
                    <picture>
                      <source
                        media="(max-width: 768px)"
                        srcSet={item.image?.mobileUrl}
                      />
                      <source
                        media="(min-width: 769px)"
                        srcSet={item.image?.imageUrl}
                      />
                      {item.image && (
                        <>
                          <Image
                            src={item.image?.imageUrl}
                            alt={item.image?.alt || "Banner Image"}
                            quality={70}
                            sizes="(max-width: 768px) 100vw, 100vw"
                            fill
                            // Only the first visible hero image is prioritized for LCP.
                            priority={isPriorityImage}
                            // preload={true}
                          />
                        </>
                      )}
                    </picture>
                  </div>
                )}
                <div className={`${styles.contentWrap}`}>
                  <div
                    className={`${styles.infoWrap} ${item.contentType === "center" ? styles.typCenter : ""}`}
                  >
                    <h2 className={`${styles.bannerTitle}`}>
                      {item.headingNormal} {item.headingBold}
                    </h2>
                    {item.description && (
                      <p className={`${styles.bannerDesc}`}>
                        {item.description}
                      </p>
                    )}
                    {item.hasBtn && (
                      <div className={styles.bannerActionWrap}>
                        <Link
                          href="/leader-signal"
                          className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${styles.bannerBtn}`}
                        >
                          {item.btnText}
                        </Link>
                        {item.secondaryBtnText !== null ? (
                          <button
                            onClick={scrollToSection}
                            className={`${commonStyles.bsBtn} ${commonStyles.btnTertiary} ${styles.bannerBtn}`}
                          >
                            <span className={commonStyles.bsBtnCanvas}>
                              <span className={commonStyles.btnText}>
                                {item.secondaryBtnText}
                              </span>
                            </span>
                          </button>
                        ) : null}
                      </div>
                    )}

                    {item.note && (
                      <ul className={`${styles.metaInfo}`}>
                        {item.note.map((note, index) => (
                          <li key={index} className={styles.metaInfoItem}>
                            {note}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
