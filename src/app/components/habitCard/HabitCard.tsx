import styles from './habitCard.module.scss';
import Image from 'next/image';

interface HabitCardProps {
    habitName: string;
    habitDescription: string;
    /** Restricts icon keys to the four core habits */
    icon: 'clarity' | 'trust' | 'resilience' | 'alignment';
    habitFooterText?: string;
}

function HabitCard({ habitName, habitDescription, icon, habitFooterText }: HabitCardProps) {
    const cardClassName = `${styles.habitCardDescription} ${habitFooterText ? styles.typLg : ''}`;

    return (
        <div className={styles.bsHabitCard}>
            <div className={styles.habitCardHead}>  
                <span className={styles.habitCardIcon}>
                    <Image src={`/icons/${icon}.svg`} alt={`${habitName} icon`} width={54} height={54} />
                </span>
                <h3 className={styles.habitCardTitle}>{habitName}</h3>
            </div>
            <div className={styles.habitCardBody}>
                <p className={cardClassName}>{habitDescription}</p>
                {habitFooterText && (
                    <div className={styles.habitCardFooterWrap}>
                        <span className={`icon icon-astrik-filled ${styles.icon}`}></span>
                        <p className={styles.habitCardFooterText}>{habitFooterText}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default HabitCard;