import styles from './iconCard.module.scss';
import Image from 'next/image';

interface IconCardProps {
    iconName: string;
    description: string;
}

function IconCard({iconName, description}: IconCardProps) {
  return (
    <div className={styles.modIconCard}>
        <div className={styles.modIconWrap}>
            <Image src={`/icons/${iconName}.svg`} alt={description} width={80} height={80} />
        </div>
        <p className={styles.modiconCardDescription}>{description}</p>
    </div>
  )
}

export default IconCard