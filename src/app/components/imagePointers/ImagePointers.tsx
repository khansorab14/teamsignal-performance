"use client"
import CustomAnimation from '@/app/components/customAnimation';
import styles from './imagePointers.module.scss'; 
import Image from 'next/image';
import ContentTile from '@/app/components/contentTile/ContentTile';
import { useDeviceType } from '@/app/helpers/useDeviceType';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

// 1. Define the shape of the list items
interface PointerItem {
  title: string;
  description: string;
}

// 2. Define the shape of the image data
interface PointerImage {
  imageUrl: string;
  alt: string;
}

// 3. Define the main Prop interface to handle both JSON structures
interface ImagePointersProps {
  founder: {
    // Handling both possible title keys
    bringHeadingBold?: string;
    headingBold?: string;
    
    // Handling both possible list keys
    bringsList?: PointerItem[];
    experiences?: PointerItem[];
    
    // Handling both possible image keys
    sideImage?: PointerImage;
    image?: PointerImage;
  };
}

export default function ImagePointers({ founder }: ImagePointersProps) {
  // Destructure with fallbacks for type safety
  
  const list = founder.bringsList || founder.experiences || [];
  const imgData = founder.sideImage || founder.image;
  const {isMobile} = useDeviceType();

  return (


    <div className={styles.whyTeamListingWrap}>
        <CustomAnimation delay={0.2}>
            {isMobile ? (
              <>
                <Swiper
                  slidesPerView={'auto'}
                  spaceBetween={8}
                  pagination={{
                    clickable: true,
                  }}
                  modules={[Pagination]}
                  className={`mySwiper ${styles.whyTeamCardSwiper}`}
                >
                  {list.map((item, index) => (
                    <SwiperSlide key={index} className={styles.whyTeamCardSwiperSlide}>
                      <ContentTile 
                        title={item.title}
                        description={item.description}
                        variant={'with-description'}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </>
            ) : (
            <div className={styles.whyTeamContentWrapMoreInfoValuesList}>
              {list.map((item, index) => (
                  <CustomAnimation key={index} delay={index * 0.1}>
                      <ContentTile 
                          title={item.title}
                          description={item.description}
                          variant={'with-description'}
                      />
                  </CustomAnimation>
              ))}
            </div>
            )}
        </CustomAnimation>
        <CustomAnimation>
          <div className={styles.whyTeamImageWrap}>
              {imgData?.imageUrl && (
                  <Image
                  src={imgData.imageUrl}
                  alt={imgData.alt || "Leadership Image"}
                  width={377}
                  height={566}
                  style={{ objectFit: 'cover' }}
                  />
              )}
          </div>
        </CustomAnimation>
    </div>
   
  );
}