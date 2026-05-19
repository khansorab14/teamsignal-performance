import styles from './notificationCard.module.scss'; 
import Image from 'next/image'; 
import { useEffect } from 'react';

interface NotificationCardProps {
    title: string;
    description: string;
    iconURL: string;
    onClose?: () => void;
    showSnackBar: boolean;
}

function NotificationCard({ title, description, iconURL, onClose, showSnackBar }: NotificationCardProps) {

    useEffect(() => {
        if (!showSnackBar || !onClose) return;

        const timer = setTimeout(() => {
            onClose();
        }, 5000);

        return () => clearTimeout(timer);
    }, [showSnackBar, onClose]);

  return (
    <div className={`${styles.modNotificationCard} ${showSnackBar ? styles.show : ''}`}>
        <button onClick={onClose} className={styles.modNotificationCardClsoeButton}><span className='icon icon-close'></span></button>
        <div className={styles.iconWrap}>
            <Image
                width={40}
                height={40}
                src={iconURL}
                alt={title}
            />
        </div>
        <div className={styles.textWrap}>
            <h4 className={styles.title}>{title}</h4>
            <p className={styles.desc}>{description}</p>
        </div>
    </div>
  )
}

export default NotificationCard