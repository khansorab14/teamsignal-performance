import styles from "./gapTrust.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import { AssessmentResultResponse } from "@/app/types/result";
import Link from "next/link";

interface Props {
    data: AssessmentResultResponse;
} 

export default function GapTrust({data}:Props) {
    return (
    <div className={styles.resultGapTrust}>
        <div className="cm-container">
            <div className={styles.gapTrustHead}>
                <h2 className={styles.gapTitle}>
                    The Gap: <span className="cm-bold">Misalignment in {data.lowestPerformingSection.sectionTitle}</span>
                </h2>

                <p className={styles.gapDesc}>
                    Your team has excellent Clarity and solid Fundamentals,
                    but {data.lowestPerformingSection.sectionTitle.toLocaleLowerCase()} is the bottleneck preventing you from reaching
                    the next stage of performance. Without {data.lowestPerformingSection.sectionTitle.toLocaleLowerCase()}, even the
                    clearest plans will fail under pressure because team
                    members won&apos;t feel safe to speak up, ask for help, or
                    admit mistakes.
                </p>
            </div>

            <div className={styles.gapTrustCont}> 
                <div className={styles.recommendedCard}>
                    <div className={styles.recommendedHead}>
                        <p className={styles.preTitle}>Recommended Intervention</p>
                        <h3 className={styles.recommendedTitle}>{data.recommendedPackage.description}</h3>
                        <p className={styles.recommendedDesc}>{data.recommendedPackage.tagline}</p>
                    </div>
                    <ul className={styles.packageList}>
                        {data.recommendedPackage.habits.map((item) => (
                            <li className={styles.packageItems} key={item._id}>
                                <h4 className={styles.packageTitle}>{item.title}</h4>
                                <p className={styles.packageDesc}>{item.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className={styles.gapGuidence}>
                <h3 className={styles.guidenceTitle}>Habit Design Guidance</h3>
                <div className={styles.guidenceDescBtnWrap}>
                    <p className={styles.guidencedesc}>{data.recommendedPackage.habitDesignGuidance}</p>    
                    <div className={styles.loginActionWrap}>
                        <Link 
                            className={`${styles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} `}
                            href={data.recommendedPackage.toolkitFileUrl}
                            download={true}
                            target="_blank"
                            // onClick={onLogin}
                        >
                            <span className="icon icon-download"></span>
                            {data.lowestPerformingSection.sectionTitle} Toolkit
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}