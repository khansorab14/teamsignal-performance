"use client";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import styles from "./heatmap.module.scss";
import Card from '@/app/components/cards/Card';
import { AssessmentResultResponse } from '@/app/types/result';

// Register Chart.js modules
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

interface Props {
    data: AssessmentResultResponse;
} 

export default function Heatmap({data} : Props) {

  const labels = data.sectionScores.map(item => item.sectionTitle);
  const averageScores = data.sectionScores.map(item => item.averageScore);
  const totalScores = data.sectionScores.map(item => item.totalPossibleScore);

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: 'Actual Score',
        data: averageScores,
        backgroundColor: 'rgba(52, 152, 219, 0.4)', // Blue fill
        borderColor: 'rgba(52, 152, 219, 1)',
        borderWidth: 3,
        pointBackgroundColor: 'rgba(52, 152, 219, 1)',
        z: 10, // Ensure actual score is on top
      },
      {
        label: 'Total Possible',
        data: totalScores,
        backgroundColor: 'rgba(236, 240, 241, 0.5)', // Light grey/neutral background
        borderColor: 'rgba(189, 195, 199, 0.8)',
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
    <div className={styles.bsResultHeatmap}>
      <div className="cm-container">

        <div className={styles.heatmapHead}>
          <h2 className={styles.headmapTitle}>
            Diagnostic <span className='cm-bold'>Heatmap</span>
          </h2>

          <p className={styles.heatmapDesc}>
            Visualizing the 4 Pillars of Performance
          </p>
        </div>

        <div className={styles.heatmapCont}>
          <Card typCard="cardBoxShadow" typCardList='cardFlex'> 

            <div className={styles.imageWrap} style={{ position: 'relative', height: '350px', width: '100%' }}>
              <Radar data={chartData} options={options} />
            </div>

            <ul className={styles.heatmapList}>
              
              {data.sectionScores.map((item, index) => {
                const progress = (item.averageScore / item.totalPossibleScore) * 100;

                const sectionDescription = item.sectionTitle === 'Trust' ? 'Psychological safety, reliability, and openness.' : item.sectionTitle === 'Clarity' ? 'Goals, roles, and decision-making processes.' : item.sectionTitle === 'Resilience' ? 'Adaptability, recovery, and sustainable pace.' : item.sectionTitle === 'Fundamental' ? 'Meetings, feedback, and communication hygiene.' : null;

                return (
                  <li className={`${styles.heatmapItems} ${index === 0? styles.red : index === 1 ? styles.green : index === 2 ? styles.orange : styles.violet}`} key={index}>
                    <h3 className={styles.scoreTitle}>
                      {item.sectionTitle}
                    </h3>
                    <div className={styles.progressWrap}>
                      <div className={styles.progressBar}>
                        <span
                          className={styles.progressIndicator}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                    <p className={styles.scoreDesc}>
                      {sectionDescription}
                    </p>
                    <p className={styles.score}>
                      <span className='cm-bold'>{item.averageScore}</span>/{item.totalPossibleScore}
                    </p>

                  </li>
                );
              })}
            </ul>

          </Card>
        </div>
      </div>
    </div>
  )
}