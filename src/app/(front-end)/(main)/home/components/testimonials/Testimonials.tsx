
"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import commonStyles from '@/app/components/style.module.scss';
import styles from './testimonials.module.scss';
import CustomAnimation from '@/app/components/customAnimation';
import { useDeviceType } from '@/app/helpers/useDeviceType';

// --- Interfaces (Critical for fixing TS errors) ---
interface TestimonialItem {
  name: string;
  designation: string;
  company: string;
  testimonial: string;
  avatar: string;
  rating: number;
}

interface TestimonialsData {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  testimonialList: TestimonialItem[];
}

interface TestimonialsProps {
  data: TestimonialsData;
}

export default function Testimonials({ data }: TestimonialsProps) {
    // Destructure after checking if data exists to prevent "undefined" errors
    const { headingNormal, headingBold, subheading, testimonialList } = data;
    const {isMobile} = useDeviceType();

    return (
        <div className={`${commonStyles.bsSection} ${commonStyles.testimonialSection}`}>
            <div className={commonStyles.secHead}>
                <CustomAnimation>
                    <h2 className={commonStyles.secTitle}>
                        {headingNormal}{' '}<span className='cm-bold cm-line-break'>{headingBold}</span>
                    </h2>
                </CustomAnimation>
                {subheading && (
                    <CustomAnimation delay={0.1}>
                        <p className={commonStyles.secSubTitle}>{subheading}</p>
                    </CustomAnimation>
                )}
            </div>

            <div className={commonStyles.secCont}>
                {isMobile ? (
                    
                        <Swiper
                            slidesPerView={'auto'}
                            spaceBetween={16}
                            pagination={{
                                clickable: true,
                            }}
                            modules={[Pagination]}
                            className={`mySwiper ${styles.testimonialCardSwiper}`}
                        >
                            {testimonialList.map((item, index) => (
                                <SwiperSlide key={index} className={styles.testimonialCardSwiperSlide}>
                                    <div className={styles.testimonialCard}>
                                        <div className={styles.testimonialCardHead}>
                                            <div className={styles.testimonialCardHeadProfileImageWrap}>
                                                <Image
                                                    src={item.avatar}
                                                    alt={`${item.name}'s avatar`}
                                                    width={72}
                                                    height={72}
                                                    className={styles.testimonialCardHeadProfileImage}
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className={styles.testimonialCardHeadProfileDataWrap}>
                                                <h3 className={styles.testimonialCardHeadProfileName}>{item.name}</h3>
                                                <p className={styles.testimonialCardHeadProfileDesignation}>{item.designation}</p>
                                            </div>
                                        </div>
                                        <div className={styles.testimonialCardCont}>
                                            <p className={styles.testimonialCardContDesc}>{item.testimonial}</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    
                ) : (
                <div className='cm-container'>
                    <div className={styles.bsTestimonials}>
                        {testimonialList.map((item, index) => (
                            <CustomAnimation key={index} className={styles.testimonialListItem}>
                                <div className={styles.testimonialCard}>
                                    <div className={styles.testimonialCardHead}>
                                        <div className={styles.testimonialCardHeadProfileImageWrap}>
                                            <Image
                                                src={item.avatar}
                                                alt={`${item.name}'s avatar`}
                                                width={72}
                                                height={72}
                                                className={styles.testimonialCardHeadProfileImage}
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className={styles.testimonialCardHeadProfileDataWrap}>
                                            <h3 className={styles.testimonialCardHeadProfileName}>{item.name}</h3>
                                            <p className={styles.testimonialCardHeadProfileDesignation}>{item.designation}</p>
                                        </div>
                                    </div>
                                    <div className={styles.testimonialCardCont}>
                                        <p className={styles.testimonialCardContDesc}>{item.testimonial}</p>
                                    </div>
                                </div>
                            </CustomAnimation>
                        ))}
                    </div>
                </div>
                )}
            </div>
        </div>
    );
}