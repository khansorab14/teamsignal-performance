import styles from './sectionDividerCard.module.scss';

interface cardStructure {
  heading: string;
  bullets: string[];
  /** The sympathetic footer text: "Yes. That's exactly what I see." */
  footer?: string;
  description?: string;
  headingBold?: string;
  headingNormal?: string;
}

export interface sectionDividerCardProps {
  data: cardStructure;
  variant?: 'default' | 'transparent' | string;
}

function SectionDividerCard({data, variant}: sectionDividerCardProps) {


    const boldText = data?.headingBold?.split(' ');

  return (
    <div className={` ${styles.bsSectionDividerCard} ${variant === 'transparent' ? styles.bsSectionDividerCardTypTransparent : ''}`}>
        <div className={styles.sectionDividerCardTitleWrap}>
            {data.headingNormal && data.headingBold ? (
                <h3 className={styles.sectionDividerCardTitle}>
                    {data.headingNormal}{' '}
                    {boldText && <span className='cm-bold'>{boldText[0]}</span>}
                    {boldText && <span className='cm-bold cm-line-break cm-uppercase'>{boldText[1]}</span>}
                </h3>    
            ) : (
                <h3 className={styles.sectionDividerCardTitle}>{data.heading}</h3>
            )}
        </div>
        <div className={styles.sectionDividerCardContWrap}>
            {data.bullets &&
                <ul className={styles.sectionDividerCardContDataList}>
                    {data.bullets?.map((item, index) => {
                        return (
                            <li className={styles.sectionDividerCardContDataItem} key={index}>
                                <p className={styles.sectionDividerCardContData}>{item}</p>
                            </li>
                        )
                    })}
                </ul>
            }
            {data.footer && <p className={styles.sectionDividerCardContInfo}>{data.footer}</p>}
            {data.description && <p className={styles.sectionDividerCardContDescription}>{data.description}</p>}
        </div>
    </div>
  )
}

export default SectionDividerCard