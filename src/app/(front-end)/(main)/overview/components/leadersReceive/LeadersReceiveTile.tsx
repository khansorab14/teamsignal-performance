import React from 'react';
import { LeadersReceiveItem } from '@/app/types/leadersReceives';
import styles from './leaderReceive.module.scss';
import Image from 'next/image';

interface LeadersReceiveTileProps {
  data: LeadersReceiveItem;
}

function LeadersReceiveTile({data}:LeadersReceiveTileProps) {

    const item = data;

  return (
    <div className={styles.leadersReceiveItems}>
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
        <div className={styles.dataWrap}>
            <h4 className={styles.itemTitle}>
                <span className={styles.stepNum}>{item.stepNumber}</span>
                {item.stepTitle}
            </h4>

            {/* Optional: Bold Description (e.g., for Step 01) */}
            {item.stepBoldDescription && (
                <p className={styles.boldItemSubTitle}>
                {item.stepBoldDescription}
                </p>
            )}

            {/* Optional: Breadcrumb items (e.g., Stuck, Emerging, etc.) */}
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
  )
}

export default LeadersReceiveTile