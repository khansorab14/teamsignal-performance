"use client";
import Card from "@/app/components/cards/Card";
import styles from "./resultbanner.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import { AssessmentResultResponse } from "@/app/types/result";
import { formatDate } from "@/app/helpers/dateFormatter";
import handleDownload from "@/app/helpers/handleDownload";

interface Props {
  data: AssessmentResultResponse;
}

interface UserScores {
  composite: number;
  trust: number;
  clarity: number;
  resilience: number;
  fundamentals: number;
  total?: number;
  stageNumber?:number;
}

const calculateStageResult = (scores: UserScores) => {
  const { composite, trust, clarity, resilience, fundamentals } = scores;

  const stages = [
    {
      name: "Stage 0 – Stuck",
      min: 0,
      max: 44,
      t: 0,
      c: 0,
      r: 0,
      f: 0,
    },
    {
      name: "Stage 3 – Resilient",
      min: 83,
      max: 90,
      t: 18,
      c: 18,
      r: 27,
      f: 18,
    },
    {
      name: "Stage 2 – Stable",
      min: 65,
      max: 82,
      t: 15,
      c: 15,
      r: 23,
      f: 15,
    },
    {
      name: "Stage 1 – Emerging",
      min: 45,
      max: 64,
      t: 10,
      c: 10,
      r: 15,
      f: 10,
    },
  ];

  // 1. Determine Potential Stage based on Composite Range
  const potentialStage = stages.find(
    (s) => composite >= s.min && composite <= s.max,
  );

  if (!potentialStage) {
    return { stage: 0, status: "Stuck", failedGate: null };
  }

  // 2. Check Critical Gates
  const gates = [
    { label: "Trust", value: trust, min: potentialStage.t },
    { label: "Clarity", value: clarity, min: potentialStage.c },
    { label: "Resilience", value: resilience, min: potentialStage.r },
    { label: "Fundamentals", value: fundamentals, min: potentialStage.f },
  ];

  const failedGate = gates.find((g) => g.value < g.min);

  if (failedGate) {
    return {
      stage: 0,
      potentialStage: potentialStage,
      failedGate: failedGate,
      status: "Gate Failed",
    };
  }

  return {
    stage: potentialStage.name.split(" – ")[0].replace("Stage ", ""),
    status: "Qualified",
    potentialStage: potentialStage,
    failedGate: null,
  };
};

const ScoreDisplay = ({ userScores }: { userScores: UserScores }) => {
  const result = calculateStageResult(userScores);
  const { composite, total = 90, stageNumber } = userScores;
  const progress = (composite / total) * 100;

  console.log(result, 'resultresultresult');


  return (
    <div className={styles.scoreCardWrap}>
      {/* Primary Score Card */}
      <div className={styles.scoreCard}>
        <h4 className={styles.scoreTitle}>Composite Score</h4>
        <p className={styles.score}>
          <span className={`cm-bold ${styles.scoreBoldTitle}`}>
            {composite}
          </span>
          /{total}
        </p>
        <div className={styles.progressWrap}>
          <div className={styles.progressBar}>
            <span
              className={styles.progressIndicator}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <p className={styles.scoreDesc}>
          Qualifies for {result.potentialStage?.name || "Stage 0"} (
          {result.potentialStage?.min}-{result.potentialStage?.max})
        </p>
      </div>

      {/* Error Card: Only shows if a gate is failed */}
      {result.status === "Gate Failed" && result.failedGate && (
        <>
          <span className="icon icon-arrow-right-circle"></span>
          <div className={`${styles.scoreCard} ${styles.errorScore}`}>
            <span
              className={`icon icon-close-filled ${styles.iconClose}`}
            ></span>
            <h4 className={styles.errorTitle}>Critical Gate Failed</h4>
            <p className={styles.errorDesc}>
              Your{" "}
              <span className="cm-bold">
                {result.failedGate.label} score ({result.failedGate.value})
              </span>{" "}
              is below the {result.potentialStage.name.split(" – ")[0]} minimum
              ({result.failedGate.min}). This automatically places the team in{" "}
              <span className="cm-bold">Stage {stageNumber}</span> regardless of total
              score.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default function ResultBanner({ data }: Props) {
  const {
    teamName,
    submissionDate,
    teamSize,
    currentStage,
    assessmentTitle,
    resultPdfUrl,
  } = data;

  const stageMap: Record<string, number> = {
    stuck: 0,
    emerging: 1,
    stable: 2,
    resilient: 3,
  };
  const stageNumber = stageMap[currentStage.name.toLowerCase()] ?? 0;

  console.log(data, "Result Data");

  return (
    <div className={styles.resultBanner}>
      <div className="cm-container">
        <div className={styles.resultHead}>
          <div className={styles.resultData}>
            <p className={styles.resultPreTitle}>{assessmentTitle}</p>
            <h1 className={styles.resultTitle}>{teamName}</h1>
            <div className={styles.dateWrap}>
              <p className={styles.resultDate}>
                Assessment Completed:{" "}
                <span className="cm-bold">{formatDate(submissionDate)}</span>
              </p>
              <p className={styles.resultDate}>
                Team Size: <span className="cm-bold">{teamSize}</span>
              </p>
            </div>
          </div>
          <div className={styles.actionWrap}>
            <button
              // href={resultPdfUrl}
              onClick={(e) => handleDownload(e, resultPdfUrl, "Scorecard.pdf")}
              className={`${commonStyles.bsBtn} ${commonStyles.btnDownload} ${styles.btnDownload}`}

              // target='_blank'
            >
              <span className="icon icon-download"></span>
              Scorecard
            </button>
          </div>
        </div>
        <div className={styles.resultCont}>
          <div
            className={` ${commonStyles.bsSection} ${commonStyles.stageDetailsSection} ${styles.resultdetails}`}
          >
            <ul className={styles.stagesList}>
              {/* <li className={styles.stageCard}> */}
              <li
                className={`${styles.stageCard} ${styles[`stage${stageNumber}`]}`}
              >
                <span className={styles.stageCardCount}>0{stageNumber}</span>
                <div className={styles.stageCardHeadWrap}>
                  <p className={styles.stageCardPretitle}>
                    Current Maturity Stage
                  </p>
                  <h2 className={styles.stageCardTitle}>
                    Stage {stageNumber}:
                    <span className={styles.stageCardTitleBold}>
                      {data.currentStage.name}
                    </span>
                  </h2>
                  <p className={styles.resultScore}>
                    Composite Score: {data.compositeScore}/90
                  </p>
                </div>
                <p className={styles.stageCardSubTitle}>
                  <span className={`cm-bold ${styles.boldText}`}>
                    What this means :
                  </span>{" "}
                  {data.currentStage.whatThisMeans}
                </p>
                <div className={styles.stageCardWrap}>
                  <Card typCardList="cardAlignLeft">
                    <h3 className={styles.maturityCardTitle}>
                      <span
                        className={`icon icon-astrik-filled ${styles.stageCardIndicatorsIcon}`}
                      ></span>
                      Behavioral Signals
                    </h3>
                    <ul className={styles.maturityCardList}>
                      {data.currentStage.behavioralSignals.map(
                        (items, list) => (
                          <li className={styles.maturityCardItem} key={list}>
                            {items.text}
                          </li>
                        ),
                      )}
                    </ul>
                  </Card>

                  <Card typCardList="cardAlignLeft">
                    <h3 className={styles.maturityCardTitle}>
                      <span
                        className={`icon icon-astrik-filled ${styles.stageCardIndicatorsIcon}`}
                      ></span>
                      Impact on Work
                    </h3>
                    <ul className={styles.maturityCardList}>
                      {data.currentStage.impactOfWork.map((items, list) => (
                        <li className={styles.maturityCardItem} key={list}>
                          {items.text}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </li>
            </ul>
          </div>
          <Card typCardList="cardAlignLeft">
            <>
              <h3 className={styles.resultWhyTitle}>
                Why Stage {stageNumber} ?
              </h3>
              <ScoreDisplay
                userScores={{
                  composite: data.compositeScore,
                  trust: data.habitScores.trust,
                  clarity: data.habitScores.clarity,
                  resilience: data.habitScores.resilience,
                  fundamentals: data.habitScores.fundamentals,
                  stageNumber: stageNumber,
                }}
              />
            </>
          </Card>
        </div>
      </div>
    </div>
  );
}
