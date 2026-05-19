import styles from './iconTitleCard.module.scss';
import Image from 'next/image';

interface CardProps {
    iconName: string;
    text: string;
    parentStyle?: string;
}

function IconTitleCard({iconName, text, parentStyle}: CardProps) {
  return (
    <div className={styles.modIconTitle}>
        <div className={styles.modIconTitleIconWrap}>
            <Image
                src={`/icons/${iconName}.svg`}
                alt="priorities changes"
                width={90}
                height={90}
            />
        </div>
        <p className={` ${styles.modIconTitleText} ${parentStyle}`}>{text}</p>
    </div>
  )
}

export default IconTitleCard