import React from "react";
import styles from "@/app/components/authLayout/authLayout.module.scss";

interface Props {
  step: number;
  setStep: (step: number) => void;
  maxStep: number;
}

export default function Formsteps({ step, setStep, maxStep }: Props) {
  const steps = [
    "Organization Details",
    "Team Details",
    "Team Invites"
  ];

  return (
    <ul className={styles.stepCard}>
      {steps.map((title, index) => {
        const stepNumber = index + 1;

        const isComplete = stepNumber < maxStep;
        const isActive = stepNumber === maxStep;
        const isDisabled = stepNumber > maxStep;

        const titleData = title.split(' ');

        return (
          <li
            key={index}
            className={`
              ${styles.cardItem}
              ${isComplete ? styles.complete : ""}
              ${isActive ? styles.active : ""}
              ${isDisabled ? styles.disabled : ""}
            `}
            onClick={() => {
              if (stepNumber <= maxStep) {
                setStep(stepNumber);
              }
            }}
          >
            <strong className={styles.cardDesc}>{titleData[0]} <span className="cm-line-break">{titleData[1]}</span></strong>
          </li>
        );
      })}
    </ul>
  );
}