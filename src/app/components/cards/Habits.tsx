"use client";

import React from "react";
import commonStyles from "../style.module.scss";
import styles from "./success.module.scss";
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

export default function Habits({ data }: RegistrationProps) {
  const { title, image, cta, listData = [] } = data;

  const isCta = cta?.btnLink !== "" && cta?.btnText !== "";

  return (
    <div className={`${commonStyles.bsCard} ${commonStyles.typRegistered}`}>
      <div className={`${commonStyles.cardWrap} ${styles.cardWrap} ${styles.cardList}`}>
        {/* Card Header */}
        <div className={styles.cardHead}>
          <h3 className={styles.cardTitle}>{title}</h3>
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
        {isCta && (
          <div className={commonStyles.secActionWrap}>
            <Link
              href={cta!.btnLink}
              className={`${commonStyles.bsBtn} ${commonStyles.btnForm} ${commonStyles.btnLogin}`}
            >
              {cta!.btnText}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}