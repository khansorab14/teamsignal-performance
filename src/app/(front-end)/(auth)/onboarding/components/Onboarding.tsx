"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import formStyles from "@/app/components/form/form.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import axios from "axios";
import SnackBar from "@/app/components/snackBar/SnackBar";
import InputField from "@/app/components/form/InputField";
import AuthLayout from "@/app/components/authLayout/AuthLayout";
import Card from "@/app/components/cards/Card";
import DropDown from "@/app/components/form/DropDown";
import DatePicker from "@/app/components/form/Datepicker";
import Formsteps from "./Formsteps";
import EmailChipsInput from "@/app/components/form/EmailChipsInput";
import { useDeviceType } from "@/app/helpers/useDeviceType";

interface OnboardingFormData {
  organizationName: string;
  organizationWebsite: string;
  name: string;
  teamMail: string[];
  answers: Record<string, string>;
  submissionDate: Date | string; // Allow all three
}

export default function Onboarding() {
  const router = useRouter();
  const totalSteps = 3;

  /* ---------------- STATE ---------------- */
  const [step, setStep] = useState(1);
  const [maxStep, setMaxStep] = useState(1);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [formSubmissionLoader, setFormSubmissionLoader] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [organizationQuestions, setOrganizationQuestions] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [teamQuestions, setTeamQuestions] = useState<any[]>([]);
  const [orgName, setOrgName] = useState<string | null>("");
  const { isMobile } = useDeviceType();

  const [message, setMessage] = useState("");
  const [showSnackBar, setShowSnackBar] = useState(false);
  const [snackBarType, setSnackBarType] = useState<
    "success" | "error" | "info"
  >("error");
  const [websiteError, setWebsiteError] = useState<string>("");

  const [formData, setFormData] = useState<OnboardingFormData>({
    organizationName: "",
    organizationWebsite: "",
    name: "",
    teamMail: [],
    answers: {},
    submissionDate: "",
  });

  const onSnackBarCloseHandle = () => {
    setShowSnackBar(false);
  };

  const remainingSteps = totalSteps - step;

  /* ---------------- DATA INITIALIZATION ---------------- */

  useEffect(() => {
    // Load local storage
    const savedData = localStorage.getItem("onboardingData");
    const savedStep = localStorage.getItem("onboardingStep");
    if (savedData) setFormData(JSON.parse(savedData));
    if (savedStep) {
      const parsed = Number(savedStep);
      setStep(parsed);
      setMaxStep(parsed);
    }

    const fetchQuestions = async () => {
      try {
        setQuestionsLoading(true);
        const response = await fetch("/api/auth/onboarding-questions");
        const result = await response.json();

        if (result.success) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const sortFn = (a: any, b: any) => a.order - b.order;
          setOrganizationQuestions(
            (result.data.organizationQuestions || []).sort(sortFn),
          );
          setTeamQuestions((result.data.teamQuestions || []).sort(sortFn));
          setOrgName(result.data.organization?.name || "");
        }
      } catch (error) {
        console.error("Error fetching onboarding data:", error);
      } finally {
        setQuestionsLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // Persist state to local storage
  useEffect(() => {
    localStorage.setItem("onboardingData", JSON.stringify(formData));
    localStorage.setItem("onboardingStep", step.toString());
  }, [formData, step]);

  /* ---------------- HELPERS & VALIDATION ---------------- */

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleAnswer = (questionId: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
    }));
  };

  const WEBSITE_REGEX =
    /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;

  const isStepValid = useCallback(() => {
    switch (step) {
      case 1:
        const isWebsiteValid = WEBSITE_REGEX.test(formData.organizationWebsite);
        const hasOrgBasic =
          (orgName || formData.organizationName.trim()) &&
          formData.organizationWebsite.trim() !== "" &&
          isWebsiteValid;
        const hasAllOrgAns = organizationQuestions.every(
          (q) => !!formData.answers[q.questionId],
        );
        return !!hasOrgBasic && hasAllOrgAns;

      case 2:
        return (
          teamQuestions.length > 0 &&
          teamQuestions.every((q) => !!formData.answers[q.questionId])
        );

      case 3:
        return (
          formData.name.trim() !== "" &&
          formData.submissionDate &&
          formData.teamMail.length >= 5
        );

      default:
        return false;
    }
  }, [step, formData, orgName, organizationQuestions, teamQuestions]);

  const nextStep = () => {
    if (!isStepValid()) return;
    const next = step + 1;
    setStep(next);
    setWebsiteError(""); // Clear any website errors when moving to next step
    if (next > maxStep) setMaxStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapAnswers = (questions: any[]) => {
    return questions
      .map((q) => {
        const answerLabel = formData.answers[q.questionId];
        if (!answerLabel) return null;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const option = q.options.find((o: any) => o.label === answerLabel);
        return {
          questionId: q.questionId,
          answerValue: option?.value || answerLabel,
          answerLabel,
        };
      })
      .filter(Boolean);
  };

  /* ---------------- FINAL SUBMIT ---------------- */

  const handleSubmit = async () => {
    if (!isStepValid()) return;
    try {
      setFormSubmissionLoader(true);
      setShowSnackBar(false);

      const dateObj = formData.submissionDate
        ? new Date(formData.submissionDate)
        : new Date();
      const formattedDate = !isNaN(dateObj.getTime())
        ? dateObj.toISOString()
        : new Date().toISOString();

      const payload = {
        teamName: formData.name,
        submissionEndDate: formattedDate,
        teamMemberEmails: formData.teamMail,
        organizationName: orgName || formData.organizationName,
        organizationWebsite: formData.organizationWebsite,
        organizationDescription: "",
        teamDescription: "",
        organizationMetadata: {},
        teamMetadata: {},
        organizationQuestionAnswers: mapAnswers(organizationQuestions),
        teamQuestionAnswers: mapAnswers(teamQuestions),
      };

      const res = await fetch("/api/auth/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (result.success) {
        setShowSnackBar(true);
        setMessage(result.message || "Onboarding completed successfully");
        setSnackBarType("success");
        setTimeout(() => {
          localStorage.removeItem("onboardingData");
          localStorage.removeItem("onboardingStep");
          router.push("/onboarding-success");
        }, 1000);
      } else {
        setShowSnackBar(true);
        setMessage(result.message || "Submission failed");
        setSnackBarType("error");
        setFormSubmissionLoader(false);

        // If website is already linked, move back to step 1 and focus on the field
        if (
          result.message &&
          result.message.includes("Website is already linked")
        ) {
          setTimeout(() => {
            setStep(1);
            setWebsiteError(result.message);
            window.scrollTo({ top: 0, behavior: "smooth" });
            // Focus on the website input field after scrolling
            setTimeout(() => {
              const websiteInput = document.getElementById(
                "organizationwebsite",
              ) as HTMLInputElement;
              if (websiteInput) {
                websiteInput.focus();
              }
            }, 300);
          }, 500);
        }
      }
    } catch (error) {
      console.error(error);
      setShowSnackBar(true);
      setMessage("An error occurred during submission. Please try again.");
      setSnackBarType("error");
      setFormSubmissionLoader(false);
    }
  };

  return (
    <>
      <AuthLayout
        titleNormal="Onboard"
        titleBold="Your Organisation"
        description="Stop guessing what's holding you back. Get actionable insights from those who work with you every day."
        variant="column"
        loginChildWrap="loginChildWrap"
        showLogo={true}
      >
        {isMobile && (
          <Formsteps step={step} setStep={setStep} maxStep={maxStep} />
        )}
        <Card typCard="typOnboarding">
          {!isMobile && (
            <Formsteps step={step} setStep={setStep} maxStep={maxStep} />
          )}

          {questionsLoading ? (
            <div className={commonStyles.formLoaderWrap}>
              <span
                className={`cm-common-loader typ-inverse ${commonStyles.loader}`}
              ></span>
              {/* <p>Fetching Organization Data...</p> */}
            </div>
          ) : (
            <form
              id="onboardingForm"
              className={formStyles.form}
              onSubmit={(e) => {
                e.preventDefault();
                if (step < totalSteps) {
                  nextStep();
                } else {
                  void handleSubmit();
                }
              }}
            >
              {/* STEP 1 */}
              {step === 1 && (
                <ul className={formStyles.stapperForm}>
                  <li className={formStyles.formGroup}>
                    <InputField
                      type="text"
                      id="orgnme"
                      label="Organization Name"
                      value={orgName || formData.organizationName}
                      placeholder="Enter Organization Name"
                      disabled={!!orgName}
                      onChange={(e) =>
                        updateFormData({ organizationName: e.target.value })
                      }
                    />
                  </li>
                  <li className={formStyles.formGroup}>
                    <InputField
                      type="text"
                      id="organizationwebsite"
                      label="Organization Website"
                      value={formData.organizationWebsite}
                      placeholder="Enter Organization Website"
                      onChange={(e) => {
                        updateFormData({ organizationWebsite: e.target.value });
                        setWebsiteError(""); // Clear error when user starts typing
                      }}
                    />
                    {websiteError ? (
                      <p className={formStyles.formGroupText}>
                        Website is already linked
                      </p>
                    ) : (
                      formData.organizationWebsite.length > 0 &&
                      !WEBSITE_REGEX.test(formData.organizationWebsite) && (
                        <p className={formStyles.formGroupText}>
                          Please enter a valid URL (e.g., https://example.com)
                        </p>
                      )
                    )}
                  </li>
                  {organizationQuestions.map((q) => (
                    <li key={q.questionId} className={formStyles.formGroup}>
                      <DropDown
                        label={q.questionText}
                        placeholder="Select your answer"
                        value={formData.answers[q.questionId] || ""}
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        options={q.options.map((opt: any) => opt.label)}
                        onChange={(val: string) =>
                          handleAnswer(q.questionId, val)
                        }
                      />
                    </li>
                  ))}
                </ul>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <ul className={formStyles.stapperForm}>
                  {teamQuestions.map((q) => (
                    <li key={q.questionId} className={formStyles.formGroup}>
                      <DropDown
                        label={q.questionText}
                        placeholder="Select your answer"
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        options={q.options.map((opt: any) => opt.label)}
                        value={formData.answers[q.questionId] || ""}
                        onChange={(val: string) =>
                          handleAnswer(q.questionId, val)
                        }
                      />
                    </li>
                  ))}
                </ul>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <ul className={formStyles.stapperForm}>
                  <li className={formStyles.formGroup}>
                    <InputField
                      type="text"
                      id="name"
                      label="Team Name"
                      placeholder="Enter Team Name"
                      value={formData.name}
                      onChange={(e) => updateFormData({ name: e.target.value })}
                    />
                  </li>
                  <li className={formStyles.formGroup}>
                    <DatePicker
                      value={formData.submissionDate}
                      onChange={(date) =>
                        updateFormData({ submissionDate: date })
                      }
                    />
                  </li>
                  <li
                    className={`${formStyles.formGroup} ${formStyles.textarea} ${formStyles.gridFull}`}
                  >
                    {/* {formData.teamMail.length > 0 && (
                    <p className={formStyles.enteredIds}>
                      Entered: {formData.teamMail.length} email{formData.teamMail.length > 1 ? 's' : ''}
                    </p>
                  )} */}
                    <p
                      className={`${formStyles.formGroupText} ${formStyles.formGroupTextDefault} ${formStyles.labelSupportingText}`}
                    >
                      (Min. 5 Email IDs to be added)
                    </p>
                    <EmailChipsInput
                      id="team-emails"
                      label="Team Emails"
                      value={formData.teamMail}
                      onChange={(emails: string[]) =>
                        updateFormData({ teamMail: emails })
                      }
                      deleteIconSrc="/icons/close-icon.svg"
                      error={
                        formData.teamMail.length > 0 &&
                        formData.teamMail.length < 5
                      }
                    />
                    <p
                      className={`${formStyles.formGroupText} ${formStyles.formGroupTextDefault}`}
                    >
                      Shift ⇧ + Enter ↵ to make a line break or Copy Paste the
                      list
                    </p>
                  </li>
                </ul>
              )}

              {/* SHARED ACTIONS SECTION */}
              {!questionsLoading && (
                <div className={formStyles.loginActionWrap}>
                  <p className={formStyles.stepsNotification}>
                    <span
                      className={`icon icon-warning-filled ${formStyles.stepsNotificationIcon}`}
                    ></span>
                    {step !== totalSteps
                      ? `You are just ${remainingSteps} Step away from Registering your Team`
                      : `You are almost done from Registering your Team`}
                  </p>

                  {!isMobile ? (
                    step < totalSteps ? (
                      <button
                        type="submit"
                        className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
                        disabled={!isStepValid()}
                      >
                        Proceed
                      </button>
                    ) : (
                      <div className={formStyles.submitActionWrap}>
                        <button
                          type="submit"
                          className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${formSubmissionLoader ? commonStyles.btnLoader : ""}`}
                          disabled={!isStepValid() || formSubmissionLoader}
                        >
                          {formSubmissionLoader ? "Submitting..." : "Submit"}
                          <span className="cm-loader"></span>
                        </button>
                      </div>
                    )
                  ) : null}
                </div>
              )}
            </form>
          )}
        </Card>
        {isMobile ? (
          <div className={formStyles.loginActionWrapMobile}>
            {step < totalSteps ? (
              <button
                type="submit"
                form="onboardingForm"
                className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
                disabled={!isStepValid()}
              >
                Proceed
              </button>
            ) : (
              <div className={formStyles.submitActionWrap}>
                <button
                  type="submit"
                  form="onboardingForm"
                  className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${formSubmissionLoader ? commonStyles.btnLoader : ""}`}
                  disabled={!isStepValid() || formSubmissionLoader}
                >
                  {formSubmissionLoader ? "Submitting..." : "Submit"}
                  <span className="cm-loader"></span>
                </button>
              </div>
            )}
          </div>
        ) : null}
      </AuthLayout>
      <SnackBar
        type={snackBarType}
        message={message}
        showSnackBar={showSnackBar}
        onClose={onSnackBarCloseHandle}
      />
    </>
  );
}
