"use client";

import { useState } from "react";
import Questions from "../questions/Questions";
import styles from "./leaderSignalPage.module.scss";
import { Question } from "@/app/types/questions";
import commonStyles from "@/app/components/style.module.scss";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import SnackBar from "@/app/components/snackBar/SnackBar";

interface LeaderSignalPageHeaderProps {
  data: Question[];
}

function LeaderSignalPageHeader({ data }: LeaderSignalPageHeaderProps) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showSnackBar, setShowSnackBar] = useState(false);
  const [snackBarType, setSnackBarType] = useState<
    "success" | "error" | "info"
  >("error");

  const onSnackBarCloseHandle = () => {
    setShowSnackBar(false);
  };

  const activeQuestions =
    data?.filter((q) => q.isActive).sort((a, b) => a.order - b.order) || [];

  const handleAnswerChange = (questionId: string, score: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: score,
    }));

    // --- Automatic Scroll Logic ---

    // 1. Find the index of the question just answered
    const currentIndex = activeQuestions.findIndex((q) => q._id === questionId);
    const nextIndex = currentIndex + 1;

    // 2. Check if the next question exists
    if (nextIndex < activeQuestions.length) {
      // Use a small timeout to ensure the state update doesn't "stutter" the UI
      setTimeout(() => {
        const nextQuestionElement = document.getElementById(
          `question-${nextIndex}`,
        );
        if (nextQuestionElement) {
          nextQuestionElement.scrollIntoView({
            behavior: "smooth",
            block: "center", // 'center' is usually better than 'top' for focus
          });
        }
      }, 150); // 150ms delay feels natural after a click
    }
  };

  const handleSubmit = async () => {
    // Validate that all questions are answered (optional but recommended)
    if (Object.keys(answers).length < activeQuestions.length) {
      setMessage("Please answer all questions before generating analysis.");
      setSnackBarType("info");
      return;
    }

    setIsSubmitting(true);

    // Format the body according to your requirements
    const payload = {
      answers: Object.entries(answers).map(([questionId, score]) => ({
        questionId,
        score,
      })),
    };

    try {
      setLoading(true);
      setShowSnackBar(false);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}leader-signal/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (response.ok) {
        const result = await response.json();
        console.log("Submission successful:asdadasdasd", result);
        // Redirect user or show success state here
        sessionStorage.setItem(
          "assessment_result",
          JSON.stringify(result.data),
        );
        Cookies.set("last_submission_id", result.data.submissionId, {
          expires: 1 / 144,
        }); // 10 mins
        router.push("/band-result");
      } else {
        console.error("Submission failed");
      }
    } catch (error) {
      console.error("Error submitting data:", error);
      setShowSnackBar(true);
      setMessage(message);
      setSnackBarType("error");
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <>
      <div className={styles.bsLeaderSignal}>
        <div className={styles.leaderSignalHeadWrap}>
          <h2 className={styles.leaderSignalTitle}>Excution stress test</h2>
          <p className={styles.leaderSignalDescription}>
            When pressure rises, what can you still count on?{" "}
            <span className="cm-line-break">
              This quick stress test reveals where execution is most likely to
              weaken first.
            </span>
          </p>
          {/* <label className={styles.leaderSignalInfo}>For each statement, select the number that best reflects what you could count on if pressure increased by 30%.</label> */}
        </div>
        <div className={styles.leaderSignalContWrap}>
          {activeQuestions.length > 0 ? (
            <Questions
              questions={activeQuestions}
              selectedAnswers={answers}
              onAnswerChange={handleAnswerChange}
            />
          ) : (
            <p>Loading questions...</p>
          )}
        </div>
        <div className={styles.leaderSignalFootWrap}>
          <button
            className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${loading ? commonStyles.btnLoader : ""} ${styles.leaderSignalFootAction} `}
            onClick={handleSubmit}
            disabled={loading || isSubmitting}
          >
            Generate Analysis
            <span className="cm-loader"></span>
          </button>
          <p className={styles.leaderSignalFootText}>
            Your results are private and for your own assessment.
          </p>
        </div>
      </div>
      <SnackBar
        type={snackBarType}
        message={message}
        showSnackBar={showSnackBar}
        onClose={onSnackBarCloseHandle}
      />
    </>
  );
}

export default LeaderSignalPageHeader;
