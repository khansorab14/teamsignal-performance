import { useEffect } from 'react';
import styles from './snackBar.module.scss';

interface SnackBarProps {
    message: string;
    type?: 'success' | 'error' | 'info';
    onClose?: () => void;
    showSnackBar: boolean;
}

function SnackBar({ message, type, onClose, showSnackBar }: SnackBarProps) {

    useEffect(() => {
        // 1. Only start the timer if the snackbar is actually visible
        if (showSnackBar && onClose) {
        const timer = setTimeout(() => {
            onClose();
        }, 5000); // 60,000ms = 1 minute

        // 2. Clean up the timer if the component unmounts 
        // or if showSnackBar changes before the minute is up
        return () => clearTimeout(timer);
        }
    }, [showSnackBar, onClose]);

  return (
    <div className={`${styles.bsSnakBar} ${type === 'success' ? styles.success : type === 'error' ? styles.error : styles.info} ${showSnackBar ? styles.show : ''}`}>
        <p className={styles.snackBarMessage}>{message}</p>
        <button className={styles.snackBarActionButton} onClick={onClose}>
            <span className={`icon icon-close ${styles.icon}`}></span>
        </button>
    </div>
  )
}

export default SnackBar