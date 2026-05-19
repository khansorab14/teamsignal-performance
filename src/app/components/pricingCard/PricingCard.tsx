import Link from 'next/link';
import style from './pricingCard.module.scss';
import commonStyles from "@/app/components/style.module.scss";
import { PricingDataProps } from '@/app/types/pricingCard';

export default function PricingCard({customAction, customActionHandle, isRecommended, title, badge, longDescription, priceHeader, price, priceDescription, ctaText, ctaLink, whatsIncluded, showDivider = true, descRef, forcedHeight, benefitRefs, forcedBenefitHeight}: PricingDataProps) { 

// const {title, badge, longDescription, priceHeader, price, ctaText, ctaLink, whatsIncluded, isRecommended, priceDescription} = data;

  return (
    <div className={`
      ${style.pricingItem} 
      ${isRecommended ? style.active : ''}
    `}>
      {isRecommended && <span className={style.badge}>{badge}</span>}

      <h4 className={style.pricingTitle}>{title}</h4>
      <div 
        ref={descRef}
        className={style.pricingDescriptionWrap}
        style={{ minHeight: forcedHeight ? `${forcedHeight}px` : 'auto' }}
      >
        {longDescription?.map((desc, index) => <p key={index} className={style.pricingDesc}>{desc}</p>)}
      </div>
      <span className={`${style.contentDivider} ${showDivider ? '' : style.hideContentDivider}`}></span>
      <div className={style.priceWrap}>
        <p className={style.pricingSubTitle}>{priceHeader}</p>
        <p className={style.Pricing}>{price}</p>
        {priceDescription && <p className={style.pricingDesc}>{priceDescription}</p>}
      </div>

      <div
        ref={benefitRefs} 
        className={style.packBenefits}
        style={{ minHeight: forcedBenefitHeight ? `${forcedBenefitHeight}px` : 'auto' }}
      >
        <p className={style.benefitTitle}>What&apos;s included:</p>
        <ul className={style.benefitList}>
          {whatsIncluded?.map((feature, index) => (
            <li key={`feature-${index}`} className={style.benefitItems}>
              {feature}
              <span className={`icon icon-pricingList ${style.pricingIcon}`}></span>
            </li>
          ))}
        </ul>
      </div>

      <div className={style.actWrap}>
        {customAction ? (
          <button
            className={`
            ${commonStyles.bsBtn} 
            ${isRecommended ? commonStyles.btnPrimary : commonStyles.btnSecondary}
            ${style.pricingBtn} 
          `}
          onClick={customActionHandle}
          >
          {ctaText}
          </button>
        ) : (
        ctaLink !== undefined &&
          <Link
            href={ctaLink}
            className={`
              ${commonStyles.bsBtn} 
              ${isRecommended ? commonStyles.btnPrimary : commonStyles.btnSecondary}
              ${style.pricingBtn} 
            `}
          >
            {ctaText}
          </Link>
        )}
      </div>
    </div>
  );
}