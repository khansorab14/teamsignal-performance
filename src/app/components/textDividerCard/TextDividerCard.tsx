import styles from './textDividerCard.module.scss';

interface CardProps {
    text:string;
    isInverse?: boolean; 
    isSmallText?: boolean;
}

function TextDividerCard({text, isInverse, isSmallText} : CardProps) {
  return (
    <div className={`${styles.modTextDivider} ${isInverse ? styles.typInverse : ''}`}>
        <p className={`${styles.textDividerText} ${isSmallText ? styles.textSm : ''}`}>{text}</p>
    </div>
  )
}

export default TextDividerCard