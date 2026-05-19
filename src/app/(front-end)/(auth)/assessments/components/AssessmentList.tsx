"use client";
import Cookies from "js-cookie";
import AuthLayout from "@/app/components/authLayout/AuthLayout";
import Card from "@/app/components/cards/Card";
import commonStyles from "@/app/components/style.module.scss";
import { AssessmentUserResponse } from "@/app/types/assessment";
import styles from "./assessmentTile.module.scss";
import CircularProgressIndicator from "@/app/components/common/circularProgressIndicator";
import { formatDate } from "@/app/helpers/dateFormatter";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

//   import { useRouter } from "next/navigation";

interface Props {
  userName?: string | null;
  data: AssessmentUserResponse;
  userToken: string;
}

function AssessmentList({ data, userToken }: Props) {
  const router = useRouter();

  const [loadingTeamId, setLoadingTeamId] = useState<string | null>(null);
  const userName = localStorage.getItem("user_name");
  const sortedAssessments = useMemo(() => {
    const currentDate = new Date();

    return [...data.assessmentsWithStatus]
      .map((item) => {
        const submissionDate = new Date(item.submissionEndDate);

        return {
          ...item,
          submissionDate,
          isExpired: submissionDate < currentDate,
        };
      })
      .sort((a, b) => {
        // Active first
        if (a.isExpired !== b.isExpired) {
          return a.isExpired ? 1 : -1;
        }

        // Among active items:
        // Closest submission date first
        if (!a.isExpired && !b.isExpired) {
          return a.submissionDate.getTime() - b.submissionDate.getTime();
        }

        // Among expired items:
        // Recently expired first
        return b.submissionDate.getTime() - a.submissionDate.getTime();
      });
  }, [data.assessmentsWithStatus]);
  const [redirectionUrl, setRedirectionUrl] = useState<string>("");

  const handleStoreTeamIdAndAssessmentId = (
    teamId: string,
    assessmentId: string,
    completionPercentage: number,
  ) => {
    setLoadingTeamId(teamId);
    localStorage.setItem("userToken", userToken);
    localStorage.setItem("teamId", teamId);
    localStorage.setItem("assessmentId", assessmentId);
    Cookies.set("teamId", teamId, { path: "/" });
    Cookies.set("assessmentId", assessmentId, { path: "/" });
    const targetUrl =
      completionPercentage >= 1 && completionPercentage < 100
        ? "/assessment"
        : "/team-habits";

    router.push(targetUrl);
  };

  const showResult = (teamId: string) => {
    setLoadingTeamId(teamId);
    localStorage.setItem("userToken", userToken);
    localStorage.setItem("teamId", teamId);
    Cookies.set("teamId", teamId, { path: "/" });
    router.push(`/result/${teamId}`);
  };

  return (
    <AuthLayout
      subtitle={userName}
      description="List of invitations you have received for the Team Assessments."
      variant="column-loggedin"
      showLogo={false}
    >
      <Card contentLeft>
        {/* <div className="cm-container-sm"> */}
        <div className={styles.bsAssessmentTileWrap}>
          <h2 className={styles.assessmentSectionHeading}>Invites</h2>
          <div className={styles.assessmentTileListWrap}>
            <ul className={styles.assessmentTileList}>
              {sortedAssessments.map((item, index) => {
                const isDisabled = item.isExpired;
                return (
                  <li
                    className={styles.assessmentTileListItem}
                    key={item.teamId}
                  >
                    <div
                      className={`
                      ${styles.assessmentTile} 
                      ${item.hasSubmitted ? styles.assessmentTileCompleted : ""}
                      ${isDisabled ? styles.assessmentTileDisabled : ""}
                    `}
                    >
                      {item.hasSubmitted && (
                        <label
                          className={`cm-label cm-label--typ-filled cm-label--label-completed ${styles.assessmentLabel}`}
                        >
                          Completed
                        </label>
                      )}
                      {isDisabled && (
                        <label
                          className={`cm-label cm-label--typ-filled cm-label--label-expired ${styles.assessmentLabel}`}
                        >
                          Expired
                        </label>
                      )}
                      <div className={styles.assessmentDataWarp}>
                        <ul className={styles.assessmentTileDateWrap}>
                          <li className={styles.assessmentTileDateItem}>
                            <h3 className={styles.assessmentTileTitle}>
                              {item.teamName}
                            </h3>
                            {/* <p className={styles.assessmentTileDescription}>
                              {item.teamDescription}
                            </p> */}
                          </li>
                          <li className={styles.assessmentTileDateItem}>
                            <strong className={styles.assessmentTileTitle}>
                              {formatDate(item.invitationDate)}
                            </strong>
                            <p className={styles.assessmentTileDateDescription}>
                              Invitation Date
                            </p>
                          </li>
                          <li className={styles.assessmentTileDateItem}>
                            <strong className={styles.assessmentTileTitle}>
                              {formatDate(item.submissionEndDate)}
                            </strong>
                            <p className={styles.assessmentTileDateDescription}>
                              Submission Date
                            </p>
                          </li>
                        </ul>
                        <div className={styles.assessmentTileActionWrap}>
                          {item.userRole === "TEAM_LEAD" ? (
                            <div
                              className={
                                styles.assessmentLeaderSubmiddionStatus
                              }
                            >
                              <ul
                                className={styles.assessmentTileDateWrapLeader}
                              >
                                <li className={styles.assessmentTileDateItem}>
                                  <strong
                                    className={styles.assessmentTileTitle}
                                  >
                                    {item.teamCompletionStatus.displayFormat}
                                  </strong>
                                  <p
                                    className={
                                      styles.assessmentTileDateDescription
                                    }
                                  >
                                    Submitted
                                  </p>
                                </li>
                              </ul>
                              <CircularProgressIndicator
                                value={item.teamCompletionStatus.percentage}
                                className={
                                  styles.assessmentTilePercentCircularProgress
                                }
                              />
                            </div>
                          ) : (
                            item.completionPercentage >= 1 && (
                              // item.completionPercentage !== 100 &&
                              <CircularProgressIndicator
                                value={item.completionPercentage}
                                className={
                                  styles.assessmentTilePercentCircularProgress
                                }
                              />
                            )
                          )}
                          {item.userRole === "TEAM_LEAD" ? (
                            <button
                              className={`${styles.assessmentTileActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${loadingTeamId === item.teamId ? commonStyles.btnLoader : ""}`}
                              onClick={() => showResult(item.teamId)}
                              disabled={
                                !item.hasResultGenerated ||
                                isDisabled ||
                                loadingTeamId === item.teamId
                              }
                            >
                              Score card
                              {loadingTeamId === item.teamId && (
                                <span className="cm-loader"></span>
                              )}
                            </button>
                          ) : item.hasSubmitted ? (
                            <button
                              className={`${styles.assessmentTileActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${loadingTeamId === item.teamId ? commonStyles.btnLoader : ""}`}
                              onClick={() => showResult(item.teamId)}
                              disabled={
                                !item.hasResultGenerated ||
                                isDisabled ||
                                loadingTeamId === item.teamId
                              }
                            >
                              Score card
                              {loadingTeamId === item.teamId && (
                                <span className="cm-loader"></span>
                              )}
                            </button>
                          ) : (
                            <button
                              className={`${styles.assessmentTileActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${loadingTeamId === item.teamId ? commonStyles.btnLoader : ""}`}
                              disabled={
                                isDisabled || loadingTeamId === item.teamId
                              }
                              onClick={() =>
                                handleStoreTeamIdAndAssessmentId(
                                  item.teamId,
                                  item.assessment._id,
                                  item.completionPercentage,
                                )
                              }
                            >
                              {item.completionPercentage >= 1 &&
                              item.completionPercentage < 100
                                ? "Resume"
                                : "Start"}
                              {loadingTeamId === item.teamId && (
                                <span className="cm-loader"></span>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        {/* </div> */}
      </Card>
    </AuthLayout>
  );
}

export default AssessmentList;
