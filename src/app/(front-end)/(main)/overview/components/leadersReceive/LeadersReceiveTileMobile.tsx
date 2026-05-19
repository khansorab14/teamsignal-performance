import React from 'react'
import Image from 'next/image';
import styles from './leaderReceive.module.scss';
import { LeadersReceiveItem } from '@/app/types/leadersReceives';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

interface LeadersReceiveTileMobileProps {
  data: LeadersReceiveItem[];
}

function LeadersReceiveTileMobile({data}:LeadersReceiveTileMobileProps) {

  return (
    <Swiper
        slidesPerView={'auto'}
        spaceBetween={8}
        pagination={{
        clickable: true,
        }}
        modules={[Pagination]}
        className={`mySwiper ${styles.leadersReceiveCardSwiper}`}
    >
        {data.map((item, index) => (
            <SwiperSlide key={index} className={styles.leadersReceiveCardSwiperSlide}>
                <div className={styles.leadersReceiveItems}>
                    <div className={styles.leadersReceiveHeadWrap}>
                        <div className={styles.bgImage}>
                            <div className={styles.imageWrap}>
                            <Image 
                                src={`/icons/${item.icon}.svg`} 
                                alt={item.stepTitle} 
                                width={81} 
                                height={81} 
                            />
                            </div>
                        </div>
                        <h4 className={styles.itemTitle}>
                            <span className={styles.stepNum}>{item.stepNumber}</span>
                            {item.stepTitle}
                        </h4>
                    </div>
                    <div className={styles.dataWrap}>
                        {item.stepBoldDescription && (
                            <p className={styles.boldItemSubTitle}>
                            {item.stepBoldDescription}
                            </p>
                        )}
                        
                        {item.stepBreadcrumb && (
                            <div className={styles.breadcrumbWrap}>
                            {item.stepBreadcrumb.map((crumb, cIdx) => (
                                <span key={cIdx} className={styles.breadcrumbItem}>
                                {crumb}
                                {cIdx < item.stepBreadcrumb!.length - 1 && (
                                    <span className={styles.separator}>&gt;</span>
                                )}
                                </span>
                            ))}
                            </div>
                        )}

                        <p className={styles.itemDesc}>{item.stepDescription}</p>
                    </div>
                </div>
            </SwiperSlide>
        ))}
    </Swiper>
  )
}

export default LeadersReceiveTileMobile