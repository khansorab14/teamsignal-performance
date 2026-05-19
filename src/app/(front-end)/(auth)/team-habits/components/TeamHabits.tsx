"use client";
import commonStyles from "@/app/components/style.module.scss";
import styles from "@/app/components/cards/card.module.scss";
import AuthLayout from "@/app/components/authLayout/AuthLayout";
import Card from "@/app/components/cards/Card";
import Image from "next/image";
import Link from "next/link";

interface CallToAction {
  btnText: string;
  btnLink: string;
}

export interface RegistrationData {
  title: string;
  image: string;
  cta?: CallToAction;
  listData?: { title: string; description: string }[];
}

export interface RegistrationProps {
  data: RegistrationData;
}

export default function TeamHabits({ data }: RegistrationProps) {
  const { title, image, listData = [] } = data;

  return (
    <AuthLayout
      subtitle="Discover Your Team’s Habits"
      description="Take your comprehensive assessment to gain valuable insights into your team’s working patterns, collaboration styles and  productivity habits. Get personalized team recommendation to enhance team performance."
      variant="column"
      loginChildWrap="loginChildWrap"
      showLogo
    >
      <Card typCardList="cardList">
        <div className={styles.cardHead}>
          <h3 className={`${styles.cardTitle} ${styles.noMarginTop}`}>
            {title}
          </h3>
        </div>

        {/* Card Content */}
        <div className={styles.secCont}>
          {listData.length > 0 && (
            <ul className={styles.cardList}>
              {listData.map((item, index) => (
                <li className={styles.cardItems} key={index}>
                  <h4 className={styles.itemTitle}>{item.title}</h4>
                  <p className={styles.itemDesc}>{item.description}</p>
                </li>
              ))}
            </ul>
          )}

          {image && (
            <div className={styles.imageWrap}>
              <Image src={image} alt={title} width={504} height={356} />
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className={styles.loginActionWrap}>
          <Link
            href="/assessment"
            className={`${styles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin}`}
          >
            Start Assessment Now
          </Link>
        </div>
      </Card>
    </AuthLayout>
  );
}
