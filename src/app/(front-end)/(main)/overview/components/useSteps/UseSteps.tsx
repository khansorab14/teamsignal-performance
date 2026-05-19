"use client"
import { useDeviceType } from '@/app/helpers/useDeviceType';
import styles from './useSteps.module.scss';
import commonStyles from '@/app/components/style.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import CustomAnimation from '@/app/components/customAnimation';


export interface StepItem {
  stepNumber: string;
  stepTitle: string;
  stepDescription: string[]; // Array of strings for paragraph breaks
}

export interface BottomSection {
  headingBold: string;
  description: string;
  cta: {
    text: string;
    link: string;
  };
}

export interface HowLeadersUseData {
  headingNormal: string;
  headingBold: string;
  subheading: string;
  steps: StepItem[];
  bottomSection: BottomSection;
}

interface HowLeadersUseProps {
  data: HowLeadersUseData;
}
function UseSteps({ data }: HowLeadersUseProps) {
  const { headingNormal, headingBold, subheading, steps, bottomSection } = data;
  const {isMobile} = useDeviceType();

  return (
    <div className={`${commonStyles.bsSection} ${commonStyles.typUseSteps}`}>
      <div className="cm-container">
        <div className={commonStyles.secHead}>
          <CustomAnimation>
            <h2 className={commonStyles.secTitle}>
              {headingNormal} <span className="cm-bold cm-line-break">{headingBold}</span>
            </h2>
          </CustomAnimation>
          <CustomAnimation>
            <p className={commonStyles.secSubTitle}>{subheading}</p>
          </CustomAnimation>
        </div>

        <div className={commonStyles.secCont}>
          <div className={styles.bsUseSteps}>
            {isMobile ? (
              <Swiper
                  slidesPerView={'auto'}
                  spaceBetween={8}
                  pagination={{
                  clickable: true,
                  }}
                  modules={[Pagination]}
                  className={`mySwiper ${styles.stepCardSwiper}`}
              >
                  {steps.map((step, index) => (
                      <SwiperSlide key={index} className={styles.stepCardSwiperSlide}>
                        <div className={styles.stepItem}>
                          <div className={styles.stepHeader}>
                            <span className={styles.stepNo}>{step.stepNumber}</span>
                            <h4 className={styles.stepsTitle}>{step.stepTitle}</h4>
                          </div>
                          <div className={styles.stepDescWrap}>
                            {step.stepDescription.map((para, pIdx) => (
                              <p key={pIdx} className={styles.stepDesc}>
                                {para}
                              </p>
                            ))}
                          </div>
                        </div>
                      </SwiperSlide>
                  ))}
              </Swiper>
            ) : (
            <ul className={styles.stepList}>
              {steps.map((step, index) => (
                <CustomAnimation key={index} delay={index * 0.1}>
                  <li  className={styles.stepItem}>
                    <div className={styles.stepHeader}>
                      <span className={styles.stepNo}>{step.stepNumber}</span>
                      <h4 className={styles.stepsTitle}>{step.stepTitle}</h4>
                    </div>
                    
                    <div className={styles.stepDescWrap}>
                      {step.stepDescription.map((para, pIdx) => (
                        <p key={pIdx} className={styles.stepDesc}>
                          {para}
                        </p>
                      ))}
                    </div>
                  </li>
                </CustomAnimation>
              ))}
            </ul>
            )}

            <CustomAnimation>
              <div className={styles.useStepsBottom}>
                <div className={styles.titleDesc}>
                  <h3 className={styles.bottomHeading}>
                    <span className="cm-bold">{bottomSection.headingBold}</span>
                  </h3>
                  <p className={styles.bottomDesc}>{bottomSection.description}</p>
                </div>
                
                {bottomSection.cta && (
                  <div className={styles.ctaWrap}>
                    <a href={bottomSection.cta.link} className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}>
                      {bottomSection.cta.text}
                    </a>
                  </div>
                )}
              </div>
            </CustomAnimation>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UseSteps;