"use client";
import { formatDate } from "@/app/helpers/dateFormatter";
import { AssessmentResultResponse } from "@/app/types/result";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";
import Link from "next/link";
import styles from './printResult.module.scss';

// Register Chart.js modules
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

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
  stageNumber?: number;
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
    <div
      style={{
        display: "grid",
        justifyContent: "space-etween",
        gap: "24px",
        alignItems: "center",
        gridTemplateColumns: "1fr 0.1fr 1fr",
      }}
    >
      {/* Primary Score Card */}
      <div
        style={{
          background: "#F4F4F4",
          border: "1px solid #D9D9D9",
          borderRadius: "12px",
          padding: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <h4
            style={{
              fontSize: "16px",
              lineHeight: "24px",
              color: "#314158",
              fontWeight: "600",
              fontFamily: "var(--font-montserrat)",
            }}
          >
            Composite Score
          </h4>
          <p
            style={{
              fontSize: "12px",
              lineHeight: "14px",
              color: "#000000",
              fontWeight: "400",
              fontFamily: "var(--font-montserrat)",
              padding: "6px 10px",
              backgroundColor: "#FDE97E",
              borderRadius: "25px",
            }}
          >
            <span
              style={{
                fontSize: "14px",
                lineHeight: "16px",
                fontWeight: "700",
                fontFamily: "var(--font-montserrat)",
              }}
            >
              {composite}
            </span>
            /{total}
          </p>
        </div>
        <div style={{ marginBottom: "10px" }}>
          <div
            style={{
              width: "100%",
              height: "6px",
              backgroundColor: "#F8FAFC",
              borderRadius: "4px",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <span
              style={{
                width: `${progress}%`,
                display: "block",
                height: "100%",
                background:
                  "linear-gradient(270deg, rgba(230, 128, 0, 0.8) -19.41%, rgba(0, 159, 223, 0.8) 24.21%, rgba(0, 59, 127, 0.8) 74.12%)",
                transition: "width 0.4s ease-in-out",
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                zIndex: 1,
              }}
            />
          </div>
        </div>
        <p
          style={{
            fontSize: "12px",
            lineHeight: "14px",
            color: "#314158",
            fontWeight: "400",
            fontFamily: "var(--font-montserrat)",
          }}
        >
          Qualifies for {result.potentialStage?.name || "Stage 0"} (
          {result.potentialStage?.min}-{result.potentialStage?.max})
        </p>
      </div>

      {/* Error Card: Only shows if a gate is failed */}
      {result.status === "Gate Failed" && result.failedGate && (
        <>
          <span className="icon icon-arrow-right-circle"></span>
          <div
            style={{
              background: "#FEF2F2",
              border: "1px solid #FEE2E2",
              borderRadius: "12px",
              padding: "20px 20px 20px 45px",
              position: "relative",

            }}
          >
            <span
              className={`icon icon-close-filled`}
              style={{ position: "absolute", top: "20px", left: "16px" }}
            ></span>
            <h4
              style={{
                fontSize: "14px",
                lineHeight: "16px",
                color: "#EF4444",
                fontWeight: "600",
                fontFamily: "var(--font-montserrat)",
                marginBottom: "10px",
              }}
            >
              Critical Gate Failed
            </h4>
            <p
              style={{
                fontSize: "14px",
                lineHeight: "16px",
                color: "#475569",
                fontWeight: "600",
                fontFamily: "var(--font-montserrat)",
              }}
            >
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

function Result({ data }: Props) {
  //section 1

  const { teamName, submissionDate, teamSize, currentStage, assessmentTitle } =
    data;

  const stageMap: Record<string, number> = {
    stuck: 0,
    emerging: 1,
    stable: 2,
    resilient: 3,
  };
  const stageNumber = stageMap[currentStage.name.toLowerCase()] ?? 0;

  //section 2 (Heat Map)

  const labels = data.sectionScores.map((item) => item.sectionTitle);
  const averageScores = data.sectionScores.map((item) => item.averageScore);
  const totalScores = data.sectionScores.map((item) => item.totalPossibleScore);

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: "Actual Score",
        data: averageScores,
        backgroundColor: "rgba(52, 152, 219, 0.4)", // Blue fill
        borderColor: "rgba(52, 152, 219, 1)",
        borderWidth: 3,
        pointBackgroundColor: "rgba(52, 152, 219, 1)",
        z: 10, // Ensure actual score is on top
      },
      {
        label: "Total Possible",
        data: totalScores,
        backgroundColor: "rgba(236, 240, 241, 0.5)", // Light grey/neutral background
        borderColor: "rgba(189, 195, 199, 0.8)",
        borderWidth: 1,
        borderDash: [5, 5], // Dashed line for the "target"
        pointRadius: 0, // Hide points for the outer boundary
        fill: true,
      },
    ],
  };

  const options = {
    scales: {
      r: {
        angleLines: { display: true },
        suggestedMin: 0,
        suggestedMax: 40,
        ticks: { stepSize: 20, display: false }, // Hides numbers on the chart lines
      },
    },
    plugins: {
      legend: { display: false }, // Legend usually unnecessary for single dataset radar
    },
    maintainAspectRatio: false,
  };

  return (
    <div
      id="report-ready"
      className="lyt-print"
      style={{ minHeight: "100vh", paddingTop: "50px" }}
    >
      <table
        id="report-main"
        width="100%"
        cellPadding="0"
        cellSpacing="0"
        style={{
          background:
            "linear-gradient(180deg,rgba(255, 255, 255, 1) 0%, rgba(171, 210, 255, 1) 100%);",
        }}
      >
        <tr>
          <td align="center">
            <table width="700" cellPadding={0} cellSpacing={0}>
              <tbody>
                <tr style={{ textAlign: "center" }}>
                  <td>
                    <label
                      style={{
                        borderRadius: "20px",
                        background: "#0058BC",
                        color: "#ffffff",
                        textTransform: "capitalize",
                        fontSize: "16px",
                        lineHeight: "24px",
                        fontFamily: "var(--font-montserrat)",
                        fontWeight: "700",
                        padding: "8px 12px",
                        display: "inline-block",
                      }}
                    >
                      {assessmentTitle}
                    </label>
                    <h1
                      style={{
                        color: "#104189",
                        textTransform: "capitalize",
                        fontSize: "48px",
                        lineHeight: "51px",
                        fontWeight: "700",
                        fontFamily: "var(--font-montserrat)",
                        marginTop: "12px",
                      }}
                    >
                      {teamName}
                    </h1>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        marginTop: "6px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "18px",
                          lineHeight: "28px",
                          fontFamily: "var(--font-montserrat)",
                          fontWeight: "400",
                          color: "#104189",
                          paddingRight: "10px",
                          borderRight: "1px solid #104189",
                        }}
                      >
                        Assessment Completed:{" "}
                        <span
                          style={{
                            fontSize: "18px",
                            lineHeight: "28px",
                            fontFamily: "var(--font-montserrat)",
                            fontWeight: "700",
                            color: "#104189",
                          }}
                        >
                          {formatDate(submissionDate)}
                        </span>
                      </p>
                      <p
                        style={{
                          fontSize: "18px",
                          lineHeight: "28px",
                          fontFamily: "var(--font-montserrat)",
                          fontWeight: "400",
                          color: "#104189",
                          paddingLeft: "10px",
                        }}
                      >
                        Team Size:{" "}
                        <span
                          style={{
                            fontSize: "18px",
                            lineHeight: "28px",
                            fontFamily: "var(--font-montserrat)",
                            fontWeight: "700",
                            color: "#104189",
                          }}
                        >
                          {teamSize}
                        </span>
                      </p>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ height: "40px" }}></td>
                </tr>
                <tr>
                  <td>
                    <div
                      id="result-banner"
                      style={{
                        borderRadius: "32px",
                        backgroundColor:
                          stageNumber === 0
                            ? "#FFFAEB"
                            : stageNumber === 1
                              ? "#FFF2BE"
                              : stageNumber === 2
                                ? "#FFE8CA"
                                : "#FFE4DE",
                        borderWidth: "1px",
                        borderStyle: "solid",
                        borderColor:
                          stageNumber === 0
                            ? "#FFD167"
                            : stageNumber === 1
                              ? "#ffb403"
                              : stageNumber === 2
                                ? "#C71203"
                                : "#A40007",
                        padding: "32px 40px",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "120px",
                          lineHeight: "90px",
                          fontWeight: "700",
                          fontFamily: "var(--font-montserrat)",
                          position: "absolute",
                          right: "84%",
                          top: "35px",
                          textAlign: "right",
                          color: "transparent",
                          background:
                            stageNumber === 0
                              ? "linear-gradient(135deg,rgba(255, 241, 113, 1) 0%, rgba(254, 180, 15, 1) 100%)"
                              : stageNumber === 1
                                ? "linear-gradient(135deg,rgba(255, 229, 0, 1) 0%, rgba(252, 110, 1, 1) 100%)"
                                : stageNumber === 2
                                  ? "linear-gradient(135deg,rgba(252, 140, 1, 1) 0%, rgba(232, 0, 12, 1) 100%)"
                                  : "linear-gradient(135deg,rgba(255, 43, 54, 1) 0%, rgba(113, 0, 6, 1) 100%)",
                          backgroundClip: "text",
                        }}
                      >
                        0{stageNumber}
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          marginBottom: "20px",
                        }}
                      >
                        <div style={{ paddingLeft: "80px" }}>
                          <label
                            style={{
                              textTransform: "uppercase",
                              color: "#4A3400",
                              fontSize: "12px",
                              lineHeight: "18px",
                              fontWeight: "600",
                              padding: "4px 15px",
                              borderRadius: "20px",
                              backgroundColor: "#FFE29A",
                              display: "inline-flex",
                            }}
                          >
                            current challenge
                          </label>
                          <h2
                            style={{
                              fontSize: "30px",
                              color: "#000000",
                              lineHeight: "50px",
                              textTransform: "capitalize",
                            }}
                          >
                            Stage {stageNumber}:
                            <span
                              style={{
                                textTransform: "uppercase",
                                color: "#000000",
                                fontWeight: "700",
                                fontSize: "58px",
                                display: "block",
                              }}
                            >
                              {data.currentStage.name}
                            </span>
                          </h2>
                        </div>
                        <label
                          style={{
                            textTransform: "capitalize",
                            color: "#4A3400",
                            fontSize: "12px",
                            lineHeight: "18px",
                            fontWeight: "600",
                            padding: "4px 10px",
                            borderRadius: "20px",
                            backgroundColor: "#FDE97E",
                            display: "inline-flex",
                          }}
                        >
                          Composite Score: {data.compositeScore}/90
                        </label>
                      </div>
                      <p
                        style={{
                          fontSize: "16px",
                          lineHeight: "24px",
                          color: "#404040",
                          fontFamily: "var(--font-montserrat)",
                          fontWeight: "400",
                          marginBottom: "40px",
                        }}
                      >
                        <span style={{ fontWeight: "700" }}>
                          What this means :
                        </span>{" "}
                        {data.currentStage.whatThisMeans}
                      </p>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "18px",
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: "#ffffff",
                            borderRadius: "20px",
                            padding: "16px",
                          }}
                        >
                          <h3
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                              fontSize: "16px",
                              lineHeight: "24px",
                              color: "#000000",
                              fontWeight: "800",
                              fontFamily: "var(--font-montserrat)",
                            }}
                          >
                            <span
                              className={`icon icon-astrik-filled`}
                              style={{
                                width: "24px",
                                height: "24px",
                                background:
                                  stageNumber === 0
                                    ? "#FFD167"
                                    : stageNumber === 1
                                      ? "#ffb403"
                                      : stageNumber === 2
                                        ? "#C71203"
                                        : "#A40007",
                              }}
                            ></span>
                            Behavioral Signals
                          </h3>
                          <ul
                            style={{
                              marginTop: "14px",
                              display: "flex",
                              flexDirection: "column",
                              gap: "10px",
                              paddingLeft: "20px",
                            }}
                          >
                            {data.currentStage.behavioralSignals.map(
                              (items, list) => (
                                <li
                                  key={list}
                                  style={{
                                    fontSize: "14px",
                                    lineHeight: "20px",
                                    color: "#000000",
                                    fontWeight: "400",
                                    fontFamily: "var(--font-montserrat)",
                                    listStyle: "disc",
                                  }}
                                >
                                  {items.text}
                                </li>
                              ),
                            )}
                          </ul>
                        </div>
                        <div
                          style={{
                            backgroundColor: "#ffffff",
                            borderRadius: "20px",
                            padding: "16px",
                          }}
                        >
                          <h3
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                              fontSize: "16px",
                              lineHeight: "24px",
                              color: "#000000",
                              fontWeight: "800",
                              fontFamily: "var(--font-montserrat)",
                            }}
                          >
                            <span
                              className={`icon icon-astrik-filled`}
                              style={{
                                width: "24px",
                                height: "24px",
                                background:
                                  stageNumber === 0
                                    ? "#FFD167"
                                    : stageNumber === 1
                                      ? "#ffb403"
                                      : stageNumber === 2
                                        ? "#C71203"
                                        : "#A40007",
                              }}
                            ></span>
                            Impact on Work
                          </h3>
                          <ul
                            style={{
                              marginTop: "14px",
                              display: "flex",
                              flexDirection: "column",
                              gap: "10px",
                              paddingLeft: "20px",
                            }}
                          >
                            {data.currentStage.impactOfWork.map(
                              (items, list) => (
                                <li
                                  key={list}
                                  style={{
                                    fontSize: "14px",
                                    lineHeight: "20px",
                                    color: "#000000",
                                    fontWeight: "400",
                                    fontFamily: "var(--font-montserrat)",
                                    listStyle: "disc",
                                  }}
                                >
                                  {items.text}
                                </li>
                              ),
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ height: "24px" }}></td>
                </tr>
                <tr style={{ pageBreakInside: "avoid" }}>
                  <td>
                    <div
                      style={{
                        backgroundColor: "#ffffff",
                        border: "1px solid #E2E8F0",
                        padding: "32px",
                        borderRadius: "32px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "18px",
                          lineHeight: "24px",
                          color: "#000000",
                          fontWeight: "600",
                          fontFamily: "var(--font-montserrat)",
                          textTransform: "capitalize",
                          marginBottom: "20px",
                        }}
                      >
                        Why Stage {stageNumber}?
                      </p>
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
                    </div>
                  </td>
                </tr>
                <tr className={styles.printCenterContainer}>
                  <td style={{ verticalAlign: "middle" }}>
                  <table>
                    <tr>
                      <td style={{ height: "100px" }}></td>
                    </tr>
                    <tr style={{ textAlign: "center" }}>
                      <td>
                        <h2
                          style={{
                            fontSize: "48px",
                            lineHeight: "60px",
                            color: "#000000",
                            textTransform: "capitalize",
                            fontWeight: "400",
                            fontFamily: "var(--font-montserrat)",
                            marginBottom: "12px",
                          }}
                        >
                          Diagnostic{" "}
                          <span
                            style={{
                              fontSize: "48px",
                              lineHeight: "60px",
                              color: "#000000",
                              textTransform: "capitalize",
                              fontWeight: "700",
                              fontFamily: "var(--font-montserrat)",
                            }}
                          >
                            Heatmap
                          </span>
                        </h2>
                        <p
                          style={{
                            fontSize: "16px",
                            lineHeight: "24px",
                            color: "#6a6a6a",
                            fontWeight: "400",
                            fontFamily: "var(--font-montserrat)",
                          }}
                        >
                          Visualizing the 4 Pillars of Performance
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ height: "40px" }}></td>
                    </tr>
                    <tr>
                      <td>
                        <div
                          id="heatmap-section"
                          style={{
                            background: "#ffffff",
                            borderRadius: "32px",
                            padding: "32px",
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "18px",
                            alignItems: "center",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              height: "275px",
                              width: "100%",
                            }}
                          >
                            <Radar data={chartData} options={options} />
                          </div>
                          <ul
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "20px",
                            }}
                          >
                            {data.sectionScores.map((item, index) => {
                              const progress =
                                (item.averageScore / item.totalPossibleScore) * 100;

                              const sectionDescription =
                                item.sectionTitle === "Trust"
                                  ? "Psychological safety, reliability, and openness."
                                  : item.sectionTitle === "Clarity"
                                    ? "Goals, roles, and decision-making processes."
                                    : item.sectionTitle === "Resilience"
                                      ? "Adaptability, recovery, and sustainable pace."
                                      : item.sectionTitle === "Fundamental"
                                        ? "Meetings, feedback, and communication hygiene."
                                        : null;

                              return (
                                <li key={index}>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "space-between",
                                    }}
                                  >
                                    <h3
                                      style={{
                                        fontSize: "16px",
                                        lineHeight: "18px",
                                        color: "#18181B",
                                        fontWeight: "700",
                                        textTransform: "capitalize",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "10px",
                                      }}
                                    >
                                      <span
                                        style={{
                                          width: "8px",
                                          height: "8px",
                                          borderRadius: "100%",
                                          background:
                                            index === 0
                                              ? "#EF4444"
                                              : index === 1
                                                ? "#17B981"
                                                : index === 2
                                                  ? "#F79D11"
                                                  : "#606BF1",
                                        }}
                                      ></span>
                                      {item.sectionTitle}
                                    </h3>
                                    <p
                                      style={{
                                        fontSize: "12px",
                                        lineHeight: "14px",
                                        fontWeight: "400",
                                        fontFamily: "var(--font-montserrat)",
                                        color:
                                          index === 0
                                            ? "#EF4444"
                                            : index === 1
                                              ? "#17B981"
                                              : index === 2
                                                ? "#F79D11"
                                                : "#606BF1",
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontSize: "16px",
                                          lineHeight: "24px",
                                          fontWeight: "700",
                                          fontFamily: "var(--font-montserrat)",
                                        }}
                                      >
                                        {item.averageScore}
                                      </span>
                                      /{item.totalPossibleScore}
                                    </p>
                                  </div>
                                  <div style={{ padding: "8px 0" }}>
                                    <div
                                      style={{
                                        width: "100%",
                                        height: "6px",
                                        backgroundColor: "#F8FAFC",
                                        borderRadius: "4px",
                                        overflow: "hidden",
                                        position: "relative",
                                      }}
                                    >
                                      <span
                                        style={{
                                          width: `${progress}%`,
                                          display: "block",
                                          height: "100%",
                                          transition: "width 0.4s ease-in-out",
                                          position: "absolute",
                                          left: 0,
                                          top: 0,
                                          bottom: 0,
                                          zIndex: 1,
                                          background:
                                            index === 0
                                              ? "#EF4444"
                                              : index === 1
                                                ? "#17B981"
                                                : index === 2
                                                  ? "#F79D11"
                                                  : "#606BF1",
                                        }}
                                      ></span>
                                    </div>
                                  </div>
                                  <p
                                    style={{
                                      fontSize: "12px",
                                      lineHeight: "14px",
                                      color: "#314158",
                                      fontFamily: "var(--font-montserrat)",
                                    }}
                                  >
                                    {sectionDescription}
                                  </p>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ height: "100px" }}></td>
                    </tr>
                  </table>
                  </td>
                </tr>
                <tr style={{ textAlign: "center", pageBreakBefore: "always" }}>
                  <td id="gap-trust-section">
                    <h2
                      style={{
                        fontSize: "40px",
                        lineHeight: "56px",
                        color: "#104189",
                        textTransform: "capitalize",
                        fontWeight: "400",
                        fontFamily: "var(--font-montserrat)",
                        marginBottom: "12px",
                      }}
                    >
                      The Gap:{" "}
                      <span
                        style={{
                          fontSize: "40px",
                          lineHeight: "56px",
                          color: "#104189",
                          fontWeight: "700",
                          fontFamily: "var(--font-montserrat)",
                          display: "block",
                        }}
                      >
                        Misalignment in {data.lowestPerformingSection.sectionTitle}
                      </span>
                    </h2>
                    <p
                      style={{
                        fontSize: "16px",
                        lineHeight: "24px",
                        color: "#000000",
                        fontWeight: "400",
                        fontFamily: "var(--font-montserrat)",
                      }}
                    >
                      Your team has excellent Clarity and solid Fundamentals,
                      but {data.lowestPerformingSection.sectionTitle.toLocaleLowerCase()} is the bottleneck preventing you from reaching
                      the next stage of performance. Without {data.lowestPerformingSection.sectionTitle.toLocaleLowerCase()}, even the
                      clearest plans will fail under pressure because team
                      members won&apos;t feel safe to speak up, ask for help, or
                      admit mistakes.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style={{ height: "40px" }}></td>
                </tr>
                <tr style={{ textAlign: "center", pageBreakInside: "avoid" }}>
                  <td>
                    <div
                      style={{
                        padding: "32px",
                        borderRadius: "24px",
                        background:
                          "linear-gradient(180deg,rgba(0, 59, 127, 1) 0%, rgba(0, 159, 223, 1) 100%)",
                      }}
                    >
                      <label
                        style={{
                          color: "#4A3400",
                          fontSize: "12px",
                          lineHeight: "14px",
                          textTransform: "uppercase",
                          fontWeight: "600",
                          fontFamily: "var(--font-montserrat)",
                          padding: "6px 12px",
                          borderRadius: "25px",
                          display: "inline-block",
                          backgroundColor: "#FFE29A",
                          marginBottom: "24px",
                        }}
                      >
                        recommended solution
                      </label>
                      <h3
                        style={{
                          fontSize: "38px",
                          lineHeight: "50px",
                          fontWeight: "700",
                          color: "#ffffff",
                          textTransform: "capitalize",
                          fontFamily: "var(--font-montserrat)",
                          marginBottom: "12px",
                        }}
                      >
                        {data.recommendedPackage.description}
                      </h3>
                      <p
                        style={{
                          fontSize: "16px",
                          lineHeight: "24px",
                          fontWeight: "400",
                          color: "#ffffff",
                          fontFamily: "var(--font-montserrat)",
                          opacity: "0.8",
                          marginBottom: "48px",
                        }}
                      >
                        {data.recommendedPackage.tagline}
                      </p>
                      <ul
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr 1fr",
                          gap: "12px",
                        }}
                      >
                        {data.recommendedPackage.habits.map((item, index) => {
                          const cardCount = index + 1;
                          return (
                            <li
                              key={item._id}
                              style={{
                                background: "#ffffff",
                                borderRadius: "12px",
                                padding: "16px",
                                textAlign: "left",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "40px",
                                  lineHeight: "40px",
                                  background:
                                    "linear-gradient(180deg,rgba(0, 59, 127, 1) 0%, rgba(0, 159, 223, 1) 100%)",
                                  backgroundClip: "text",
                                  color: "transparent",
                                  fontWeight: "700",
                                  fontFamily: "var(--font-montserrat)",
                                  marginBottom: "22px",
                                  display: "inline-block",
                                }}
                              >
                                0{cardCount}
                              </span>
                              <h5
                                style={{
                                  fontSize: "16px",
                                  lineHeight: "24px",
                                  color: "#011965",
                                  fontWeight: "600",
                                  textTransform: "capitalize",
                                  fontFamily: "var(--font-montserrat)",
                                  marginBottom: "8px",
                                }}
                              >
                                {item.title}
                              </h5>
                              <p
                                style={{
                                  fontSize: "12px",
                                  lineHeight: "14px",
                                  color: "#104189",
                                  fontWeight: "400",
                                  fontFamily: "var(--font-montserrat)",
                                }}
                              >
                                {item.description}
                              </p>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ height: "16px" }}></td>
                </tr>
                <tr style={{ textAlign: "center", pageBreakInside: "avoid" }}>
                  <td>
                    <div
                      style={{
                        padding: "32px",
                        borderRadius: "24px",
                        background: "#044B9E",
                        display: "grid",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        gridTemplateColumns: "1.8fr 1fr",
                      }}
                    >
                      <div style={{ textAlign: "left" }}>
                        <h3
                          style={{
                            fontSize: "20px",
                            lineHeight: "24px",
                            fontWeight: "700",
                            color: "#ffffff",
                            textTransform: "capitalize",
                            fontFamily: "var(--font-montserrat)",
                            marginBottom: "12px",
                          }}
                        >
                          Habit Design Guidance
                        </h3>
                        <p
                          style={{
                            fontSize: "14px",
                            lineHeight: "24px",
                            fontWeight: "400",
                            color: "#ffffff",
                            fontFamily: "var(--font-montserrat)",
                            opacity: "0.8",
                          }}
                        >
                          {data.recommendedPackage.habitDesignGuidance}
                        </p>
                      </div>
                      <div>
                        <Link
                          style={{
                            borderRadius: "8px",
                            padding: "9px 20px",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "10px",
                            color: "#ffffff",
                            fontFamily: "var(--font-montserrat)",
                            fontSize: "14px",
                            lineHeight: "24px",
                            fontWeight: "600",
                            background:
                              "linear-gradient(90deg, rgba(247, 169, 46, 1) 0%, rgba(230, 128, 0, 1) 100%)",
                          }}
                          href={data.recommendedPackage.toolkitFileUrl}
                          download={true}
                        >
                          <span className="icon icon-download"></span>
                          {data.lowestPerformingSection.sectionTitle} Toolkit
                        </Link>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ height: "40px" }}></td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </table>
    </div>
  );
}

export default Result;
