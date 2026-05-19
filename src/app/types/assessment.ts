export interface Assessment {
  _id: string;
  title: string;
  description: string;
  status: string;
  createdBy: string;
  isMaster: boolean;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface teamCompletionStatusData {
  completed: number;
  total: number;
  pending: number;
  percentage: number;
  displayFormat: string;
}

export interface AssessmentWithStatus {
  assessment: Assessment;
  teamId: string;
  teamName: string;
  teamDescription: string;
  hasSubmitted: boolean;
  userRole: "TEAM_LEAD" | "TEAM_MEMBER";
  submissionId: string | null;
  submissionStatus: "NOT_STARTED" | "IN_PROGRESS" | "SUBMITTED";
  completionPercentage: number;
  submittedAt: string | null;
  invitationDate: string;
  submissionEndDate: string;
  hasResultGenerated: boolean;
  teamCompletionStatus: teamCompletionStatusData;
}

export interface AssessmentUserResponse {
  assessmentsWithStatus: AssessmentWithStatus[];
  totalAssessments: number;
}

export interface AssessmentListResponse {
  success: boolean;
  message: string;
  data: AssessmentUserResponse;
  code: number;
}
