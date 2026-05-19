import commonStyles from "@/app/components/style.module.scss";
import Image from "next/image";
import styles from "./trustedBy.module.scss";
import CustomAnimation from "@/app/components/customAnimation";

interface PartnerLogo {
  name: string;
  image: {
    url: string;
    alt: string;
  };
}

interface TrustedByData {
  headingNormal: string;
  headingBold: string;
  logos: PartnerLogo[];
}

// Props for the TrustedBy component
interface TrustedByProps {
  data: TrustedByData;
}

export default function TrustedBy({ data }: TrustedByProps) {
  const { headingNormal, headingBold, logos } = data;

  const half = Math.ceil(logos.length / 2);
  const firstHalf = logos.slice(0, half);
  const secondHalf = logos.slice(half);

  const renderLogoList = (logoArray: PartnerLogo[]) =>
    logoArray.map((logo, index) => (
      <li className={styles.logoItem} key={`${logo.name}-${index}`}>
        <Image
          src={logo.image?.url}
          alt={logo.image?.alt || logo.name}
          width={150} // Increased for better logo visibility
          height={64}
          style={{ objectFit: "contain" }}
          loading="lazy"
        />
      </li>
    ));

  return (
    <div className={commonStyles.bsSection}>
      <div className={commonStyles.secHead}>
        <CustomAnimation>
          <h2 className={commonStyles.secTitle}>
            {headingNormal} <span className="cm-bold">{headingBold}</span>
          </h2>
        </CustomAnimation>
      </div>
      <div className={commonStyles.secCont}>
        <CustomAnimation delay={0.2}>
          <div className={styles.lytLogoList}>
            <div
              className={`${styles.logoListTickerContainer} ${styles.logoListTickerContainer1}`}
            >
              <ul className={`${styles.logoWrap} ${styles.directionLeft}`}>
                {renderLogoList(firstHalf)}
              </ul>
              <ul className={`${styles.logoWrap} ${styles.directionLeft}`}>
                {renderLogoList(firstHalf)}
              </ul>
            </div>
            <div
              className={`${styles.logoListTickerContainer} ${styles.logoListTickerContainer2}`}
            >
              <ul className={`${styles.logoWrap} ${styles.directionRight}`}>
                {renderLogoList(secondHalf)}
              </ul>
              <ul className={`${styles.logoWrap} ${styles.directionRight}`}>
                {renderLogoList(secondHalf)}
              </ul>
            </div>
          </div>
        </CustomAnimation>
      </div>
    </div>
  );
}
