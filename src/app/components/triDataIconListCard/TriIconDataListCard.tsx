import styles from './triDataCard.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import bringToLeader from '@/app/(front-end)/(main)/home/components/whatBringsToLeader/WhatBringToLeader.module.scss';
import CustomAnimation from '../customAnimation';

interface featureProps {
    title: string;
    description: string;
    icon: string;
}

interface cardItemProps {
    data: featureProps[];
    showFooterLink?: boolean;
    isUsage?:boolean;
}

function TriIconDataListCard({data, showFooterLink, isUsage}:cardItemProps) {

  return (
    <div className={`${styles.bsTriDataCard} ${isUsage ? styles.triDataUsageCard : ''}`}>
        <div className={styles.triDataCardList}>
            {data.map((item, index) => {
                return(
                    <CustomAnimation key={index} delay={index * 0.1}>
                        <div className={styles.triDataCardListItem}>
                            <div className={styles.triDataCardListItemIconWrap}>
                                <Image
                                    src={`/icons/${item.icon}.svg`}
                                    alt={item.title}
                                    width={100}
                                    height={100}
                                />
                            </div>
                            <h4 className={styles.triDataCardTitle}>{item.title}</h4>
                            <p className={styles.triDataCardDescription}>{item.description}</p>
                        </div>
                    </CustomAnimation>
                )
            })}
        </div>
        {showFooterLink && (
            <CustomAnimation>
                <div className={bringToLeader.privacybelowText}>
                    <p className="linkDesc">
                    Read our full {" "}
                    <Link href='/privacy-policy' className={bringToLeader.privacyLink}>Privacy Policy</Link>
                    {" "}and{" "}
                    <Link href='/security-practices' className={bringToLeader.privacyLink}>Security Practices</Link>
                    </p>
                </div>
            </CustomAnimation>
        )}
    </div>
  )
}

export default TriIconDataListCard