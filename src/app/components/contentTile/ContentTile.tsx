import styles from './contentTile.module.scss';

interface ContentTileProps {
    title: string;
    description?: string;
    variant?: 'default' | 'with-description';
}

function ContentTile({ title, description, variant }: ContentTileProps) {
  return (
    <div className={` ${styles.modContentTile} ${variant === 'with-description' ? styles.withDescription : ''}`}>
        <div className={styles.contentTileWrap}>
            <span className={`icon icon-astrik ${styles.icon}`}></span>
            <h4 className={styles.contentTileTitle}>{title}</h4>
            {description && <p className={styles.contentTileDescription}>{description}</p>}
        </div>
    </div>
  )
}

export default ContentTile