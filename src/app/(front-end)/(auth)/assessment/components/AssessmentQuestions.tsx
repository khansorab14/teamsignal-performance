"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, easeInOut } from "framer-motion";
import dynamic from "next/dynamic";

import AuthLayout from "@/app/components/authLayout/AuthLayout";

import SectionFallback from "@/app/components/common/SectionFallback";

const Modal = dynamic(() => import("./Modal"), {
  ssr: false,
  loading: () => <SectionFallback label="Loading modal" />,
});

import styles from "./styles.module.scss";
import assessmentCard from "./assessmentCard.module.scss";

import lytAssessment from "@/app/components/layoutAssessment.module.scss";
// import Timer from "@/app/components/timer/Timer";
import CircularProgress from "@mui/material/CircularProgress";
import AssessmentTimer from "@/app/components/timer/AssessmentTimer";
import NotificationCard from "@/app/components/notificationCard/NotificationCard";

export interface AnswerOption {
  _id: string;
  value: string;
  answerText: string;
  score: number;
  order: number; // Changed from null to number based on your JSON
}

export interface Question {
  _id: string;
  sectionId: string;
  title: string;
  type: "likert" | string;
  answerOptions: AnswerOption[];
  isRequired: boolean;
  order: number;
  createdBy: string;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Section {
  _id: string;
  name: string;
  code: string;
  description: string;
  order: number;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  questions: Question[];
}

export interface SurveyTeamData {
  teamId: string;
  teamName: string;
  teamDescription: string;
  hasSubmitted: boolean;
  submissionStatus: "NOT_STARTED" | "IN_PROGRESS" | "SUBMITTED";
  completionPercentage: number;
  submittedAt: string | null;
  invitationDate: string;
  submissionEndDate: string;
  sections: Section[];
}

export interface SurveyResponse {
  data: SurveyTeamData;
}

export default function AssessmentQuestions({ data }: SurveyResponse) {
  const router = useRouter();
  const pathname = usePathname();

  console.log(data, "data");

  // Flatten sections and questions
  const sections = data.sections;
  const questionsArr = sections.flatMap((sec) =>
    sec.questions.map((q) => ({
      ...q,
      sectionCode: sec.code,
      sectionName: sec.name,
    })),
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{
    [key: string]: { value: string; text: string; score: number };
  }>({});
  const [showModal, setShowModal] = useState(false);
  const [timerReset, setTimerReset] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  // const [showSnackBar, setShowSnackBar] = useState(false);
  const [dismissedSnackbars, setDismissedSnackbars] = useState<string[]>([]);

  const onSnackBarCloseHandle = (id: string) => {
    console.log("clicked");
    // setShowSnackBar(false);
    setDismissedSnackbars((prev) => [...prev, id]);
  };

  useEffect(() => {
    if (!isLoading) {
      // Clear any old assessment timers and start fresh
      localStorage.removeItem("assessment_timer");
      setTimerReset(Date.now());
    }
  }, [isLoading]);

  useEffect(() => {
    const loginLayout = document.querySelector(".lyt-login");

    if (!loginLayout) return;

    if (pathname.includes("/assessment")) {
      loginLayout.classList.add("typ-assessment");
    } else {
      loginLayout.classList.remove("typ-assessment");
    }

    return () => {
      loginLayout.classList.remove("typ-assessment");
    };
  }, [pathname]);

  // --- RESUME LOGIC ---
  useEffect(() => {
    const fetchPreviousAnswers = async () => {
      const teamId = localStorage.getItem("teamId");
      const assessmentId = localStorage.getItem("assessmentId");
      const userToken = localStorage.getItem("userToken");

      if (!teamId || !assessmentId || !userToken) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}assessments/team/${teamId}/assessment/${assessmentId}/my-answers`,
          {
            headers: { Authorization: `Bearer ${userToken}` },
          },
        );
        const result = await response.json();

        if (result.success && result.data.answers.length > 0) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const fetchedAnswers: any = {};
          const lastAnsweredIndex = 0;

          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          result.data.answers.forEach((savedAns: any) => {
            // 1. Find the question in our local questionsArr
            const question = questionsArr.find(
              (q) => q._id === savedAns.questionId,
            );
            if (question) {
              // 2. Find the option details based on the saved ID
              const option = question.answerOptions.find((opt) =>
                savedAns.selectedAnswerIds.includes(opt._id),
              );

              if (option) {
                fetchedAnswers[savedAns.questionId] = {
                  value: option.value,
                  text: option.answerText,
                  score: option.score,
                };
              }
            }
          });

          // 3. Update the answers state
          setAnswers(fetchedAnswers);

          // 4. Set current index to the next unanswered question
          const firstUnansweredIndex = questionsArr.findIndex(
            (q) => !fetchedAnswers[q._id],
          );
          if (firstUnansweredIndex !== -1) {
            setCurrentIndex(firstUnansweredIndex);
          } else {
            setCurrentIndex(questionsArr.length - 1); // If all answered, go to last
          }
        }
      } catch (error) {
        console.error("Error fetching progress:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPreviousAnswers();
  }, []); // Run once on mount

  // --- UI Loading Guard ---
  if (isLoading) {
    return (
      // <div className={styles.loadingScreen}>Resuming your assessment...</div>
      <div className="cm-common-loader"></div>
    );
  }

  const answeredCount = Object.keys(answers).length;

  const currentQuestion = questionsArr[currentIndex];
  // const sessionCompletionPercent = Math.round(((currentIndex + 1) / questionsArr.length) * 100);
  const sessionCompletionPercent = Math.round(
    (answeredCount / questionsArr.length) * 100,
  );

  // const displayPercent = hasInteracted
  //   ? sessionCompletionPercent
  //   : (data.completionPercentage || sessionCompletionPercent);
  const displayPercent =
    answeredCount > 0 || hasInteracted
      ? sessionCompletionPercent
      : data.completionPercentage || 0;

  const progressPercentage = `${displayPercent}%`;

  const handleNext = async () => {
    setHasInteracted(true);
    const currentAns = answers[currentQuestion._id];

    // 1. Immediate UI Transition
    if (currentIndex < questionsArr.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }

    // 2. Background Saving (don't 'await' this for the UI transition)
    saveAnswerToBackend(currentQuestion._id, currentAns?.text);

    // 3. Handle Final Submission
    if (currentIndex === questionsArr.length - 1) {
      handleFinalSubmit();
    }
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const saveAnswerToBackend = async (
    questionId: string,
    answerText: string | undefined,
  ) => {
    const selectedOption = questionsArr
      .find((q) => q._id === questionId)
      ?.answerOptions.find((opt) => opt.answerText === answerText);

    if (!selectedOption) return;

    const teamId = localStorage.getItem("teamId");
    const userToken = localStorage.getItem("userToken");
    const assessmentId = localStorage.getItem("assessmentId");

    try {
      // Note: We don't set isSaving(true) here because it would trigger
      // a loading spinner on the button the user is already moving away from.
      await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}assessments/save-answer`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userToken}`,
          },
          body: JSON.stringify({
            teamId,
            assessmentId,
            questionId,
            selectedAnswerIds: [selectedOption._id],
          }),
        },
      );
    } catch (error) {
      console.error("Background save failed:", error);
      // Optional: Show a small toast notification instead of a disruptive alert
    }
  };

  const handleFinalSubmit = async () => {
    const teamId = localStorage.getItem("teamId");
    const assessmentId = localStorage.getItem("assessmentId");
    const userToken = localStorage.getItem("userToken");

    setIsSaving(true);
    try {
      // Logic for final POST /submit...
      // router.push("/assessment-successful");
      const submitAssessment = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}assessments/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userToken}`,
          },
          body: JSON.stringify({
            teamId,
            assessmentId,
          }),
        },
      );

      if (submitAssessment.ok) {
        localStorage.removeItem("assessmentId");
        router.push("/assessment-successful");
      } else {
        // Handle case where the answer saved, but the final submission failed
        const errorData = await submitAssessment.json();
        throw new Error(errorData.message || "Final submission failed");
      }
    } catch (e) {
      setIsSaving(false);
    }
  };

  const handlePrev = () => {
    setHasInteracted(true);
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const handleSelect = (
    qId: string,
    value: string,
    text: string,
    score: number,
  ) => {
    // Update local state immediately for UI feedback
    setAnswers((prev) => ({ ...prev, [qId]: { value, text, score } }));

    // Fire the API call in the background immediately
    saveAnswerToBackend(qId, text);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delayChildren: 0.2, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: easeInOut },
    },
  };

  const getNextButtonText = () => {
    if (isSaving) return <CircularProgress size={20} />;
    if (currentIndex === 0 && !answers[currentQuestion._id]) return "Proceed";
    if (currentIndex === questionsArr.length - 1) return "Submit";
    return "Next";
  };

  const questionsLeft = questionsArr.length - (currentIndex + 1);

  return (
    <>
      <AuthLayout
        subtitle={data.teamName}
        variantOnboarding="column"
        loginChildWrap="loginChildWrap"
        backBtn="backBtn"
        onBackClick={() => setShowModal(true)}
        isAssessmentView
      >
        {/* Section Tabs */}
        <div className={`${styles.qHead} ${lytAssessment.tabNav}`}>
          <ul className={styles.qList}>
            {sections.map((sec) => {
              // const firstQuestionIndex = questionsArr.findIndex(q => q.sectionCode === sec.code);
              // const isCompleted = currentIndex > firstQuestionIndex;
              const isActive = currentQuestion.sectionCode === sec.code;
              const sectionQuestionIds = questionsArr
                .filter((q) => q.sectionCode === sec.code)
                .map((q) => q._id);
              const isCompleted = sectionQuestionIds.every(
                (id) => !!answers[id],
              );

              return (
                <li
                  key={sec.code}
                  className={`${styles.qItem} ${isActive ? styles.active : ""} ${isCompleted ? styles.completed : ""} `}
                  style={{ order: sec.order }}
                >
                  <button type="button">{sec.name}</button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={assessmentCard.assessmentCard}>
          <div className={assessmentCard.header}>
            <div className={assessmentCard.progressWrap}>
              <div className={styles.qTopBar}>
                <label className={`${styles.qCount}`}>
                  <span className="cm-bold">Question {currentIndex + 1}</span>{" "}
                  of {questionsArr.length}
                </label>
                <div className={styles.qStatusRow}>
                  {currentIndex + 1 >= 17 ? (
                    <div className={styles.completionWrap}>
                      <p className={styles.completeTextSm}>
                        couple of minutes to complete your assessment
                      </p>
                      <p className={styles.completeText}>
                        <span
                          className={`cm-bold cm-line-break ${styles.percentageText}`}
                        >
                          {displayPercent} %
                        </span>
                        Complete
                      </p>
                    </div>
                  ) : (
                    <>
                      <p className={styles.completeText}>
                        <span className="cm-bold">{displayPercent}</span>%
                        Complete
                      </p>
                      <div className={styles.timerWrap}>
                        <AssessmentTimer
                          duration={20 * 60}
                          resetTrigger={timerReset}
                          onComplete={() => {
                            // It's good practice to auto-submit here
                            handleFinalSubmit();
                          }}
                          persistKey="assessment_timer"
                          icon="icon-timer-coloured"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className={styles.progressBar}>
                <span
                  className={styles.progressIndicator}
                  style={{ width: progressPercentage }}
                />
              </div>
            </div>
          </div>
          <div className={assessmentCard.body}>
            <motion.div
              className={assessmentCard.qWrap}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              key={currentQuestion._id}
            >
              <motion.h3 className={styles.question} variants={itemVariants}>
                {currentQuestion.title}
              </motion.h3>
              <motion.div
                className={styles.optionList}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                key={currentQuestion._id}
              >
                {currentQuestion.answerOptions.map((opt, index) => {
                  const isSelected =
                    answers[currentQuestion._id]?.text === opt.answerText;

                  return (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className={`${styles.radioWrap} ${isSelected ? styles.active : ""}`}
                    >
                      <input
                        type="radio"
                        id={`${currentQuestion._id}-${index}`}
                        name={currentQuestion._id}
                        checked={isSelected}
                        onChange={() =>
                          handleSelect(
                            currentQuestion._id,
                            opt.value,
                            opt.answerText,
                            opt.score,
                          )
                        }
                      />
                      <label
                        htmlFor={`${currentQuestion._id}-${index}`}
                        className={styles.label}
                      >
                        <span
                          className={`${styles.level} ${styles[opt.value.replace("_true", "")]}`}
                        >
                          {opt.value.replace("_true", "")}
                        </span>{" "}
                        {opt.answerText}
                      </label>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
          <div className={assessmentCard.footer}>
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`${currentIndex === 0 ? styles.disabled : ""} ${assessmentCard.btn} ${assessmentCard.btnPrev}`}
            >
              <span className="icon icon-arrow-left"></span>Previous
            </button>

            <button
              onClick={handleNext}
              // disabled={
              //   isSaving ||
              //   (currentIndex !== questionsArr.length - 1 &&
              //     !answers[currentQuestion._id])
              // }
              disabled={
                isSaving || !answers[currentQuestion._id] // This ensures the current question is ALWAYS answered
              }
              className={`${assessmentCard.btn} ${assessmentCard.btnNext}`}
            >
              {getNextButtonText()}
              <span
                className={`icon icon-arrow-right ${styles.iconArrow}`}
              ></span>
            </button>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <Modal
            onConfirm={() => {
              setShowModal(false);
              router.push("/home");
            }}
            onClose={() => setShowModal(false)}
            numberOfQuestionsLeft={questionsLeft}
          />
        )}
      </AuthLayout>
      <NotificationCard
        title="Final question!"
        description="Great job getting this far! You are at the last question. Keep it up and you submit your assessment soon."
        iconURL="/icons/assessment-final-question.svg"
        showSnackBar={
          currentIndex === questionsArr.length - 1 &&
          !dismissedSnackbars.includes("final")
        }
        onClose={() => onSnackBarCloseHandle("final")}
      />

      <NotificationCard
        title="Good Speed"
        description="You will complete your assessment within 10 minutes by this speed ⭐"
        iconURL="/icons/assessment-rocket-speed.svg"
        showSnackBar={
          currentIndex === 4 && !dismissedSnackbars.includes("speed")
        }
        onClose={() => onSnackBarCloseHandle("speed")}
      />

      <NotificationCard
        title="Yay!! 🎉 You have reached half way."
        description="Keep going in same speed and your assessment will be completed within 5 minutes ⭐️"
        iconURL="/icons/assessment-celebration.svg"
        showSnackBar={
          currentIndex === Math.floor(questionsArr.length / 2) &&
          currentIndex !== 4 &&
          !dismissedSnackbars.includes("halfway")
        }
        onClose={() => onSnackBarCloseHandle("halfway")}
      />
    </>
  );
}
