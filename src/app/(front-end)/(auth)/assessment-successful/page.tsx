import AssessmentSuccessful from "./components/AssessmentSuccessful";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assessment Successful | Team Signal",
  description: "Congratulations! You have successfully completed your assessment.",
  // Prevents search engines from indexing the success state if desired
  robots: {
    index: false,
    follow: true,
  },
};

export default function Assessment() {
  return (
    <>
      <div className="cm-container">
        <AssessmentSuccessful  />
      </div>
    </>
  );
}
