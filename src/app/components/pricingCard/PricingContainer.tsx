"use client";

import { useState, useEffect, useRef } from 'react';
import PricingCard from './PricingCard';
import styles from './pricingCard.module.scss';
import { PricingDataProps } from '@/app/types/pricingCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useDeviceType } from '@/app/helpers/useDeviceType';
import CustomAnimation from '../customAnimation';

interface PricingContainerProps {
  pricingCards: PricingDataProps[];
  showDivider: boolean;
  customAction?: boolean;          // Add these
  customActionHandle?: (price: string) => void;
}

export default function PricingContainer({ pricingCards, showDivider, customAction, customActionHandle }: PricingContainerProps) {
  const [maxDescHeight, setMaxDescHeight] = useState<number | undefined>(undefined);
  const [maxBenefitHeight, setMaxBenefitHeight] = useState<number | undefined>(undefined);
  const descRefs = useRef<(HTMLDivElement | null)[]>([]);
  const benefitRefs = useRef<(HTMLDivElement | null)[]>([]);
  const {isMobile} = useDeviceType();

  useEffect(() => {

    const calculateHeights = () => {
      setMaxDescHeight(undefined);
      setMaxBenefitHeight(undefined);

      requestAnimationFrame(() => {

        if (descRefs.current.length > 0) {
          const heights = descRefs.current.map((ref) => ref?.scrollHeight || 0);
          setMaxDescHeight(Math.max(...heights));
        }

        if (benefitRefs.current.length > 0) {
          const bHeights = benefitRefs.current.map((ref) => ref?.scrollHeight || 0);
          setMaxBenefitHeight(Math.max(...bHeights));
        }
      });
    };

    // Initial calculation
    const timer = setTimeout(() => {
      calculateHeights();
    }, 300); 

    // Re-calculate on window resize
    window.addEventListener('resize', calculateHeights);
    window.addEventListener('load', calculateHeights);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculateHeights);
      window.removeEventListener('load', calculateHeights);
    }
  }, [isMobile,pricingCards]);


  return (
    isMobile ? (
      <div className={styles.pricingCardCustomSwiperWrapper}>
        <Swiper
          slidesPerView={'auto'}
          spaceBetween={12}
          observer={true}         // Add this
          observeParents={true}  // Add this
          pagination={{
            clickable: true,
          }}
          className={`mySwiper ${styles.pricingCardSwiper}`}
        >
          {pricingCards.map((card, index) => (
            <SwiperSlide key={index} className={styles.pricingCardSwiperSlide}>
              <PricingCard
                {...card}
                showDivider={showDivider}
                descRef={(el) => (descRefs.current[index] = el)}
                // If maxDescHeight is undefined, the Card applies "auto"
                forcedHeight={maxDescHeight}
                // Benefits Props
                benefitRefs={(el) => (benefitRefs.current[index] = el)}
                forcedBenefitHeight={maxBenefitHeight}
                customAction={customAction}
                customActionHandle={() => {
                  if (card.price){
                    customActionHandle?.(card.price)
                  }
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    ) : (
      <div className={styles.PricingList}>
        {pricingCards.map((card, index) => (
          <CustomAnimation key={index} delay={index * 0.1}>
            <div className={`${styles.PricingListItem}`} >
              <PricingCard
                {...card}
                showDivider={showDivider}
                descRef={(el) => (descRefs.current[index] = el)}
                // If maxDescHeight is undefined, the Card applies "auto"
                forcedHeight={maxDescHeight}
                // Benefits Props
                benefitRefs={(el) => (benefitRefs.current[index] = el)}
                forcedBenefitHeight={maxBenefitHeight}
                customAction={customAction}
                customActionHandle={() => {
                  if (card.price){
                    customActionHandle?.(card.price)
                  }
                }}
              />
            </div>
          </CustomAnimation>
        ))}
      </div>
    )
  );
}