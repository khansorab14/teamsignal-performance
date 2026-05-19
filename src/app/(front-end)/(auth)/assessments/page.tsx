import { cookies } from "next/headers";
import { fetchData } from "@/app/helpers/fetchData";
import AssessmentListWrapper from "./AssessmentListWrapper";
import { redirect } from "next/navigation";

const assessmentPageEndpoint = "assessments/user";

interface UserSession {
  token: string;
  name: string;
}

function parseUserSession(session: string): UserSession | null {
  try {
    const parsed = JSON.parse(session);

    // Basic shape validation
    if (
      !parsed ||
      typeof parsed !== "object" ||
      typeof parsed.token !== "string" ||
      typeof parsed.name !== "string"
    ) {
      return null;
    }

    return parsed;
  } catch (error) {
    console.error("Invalid user_session cookie:", error);
    return null;
  }
}

export default async function AssessmentPagesPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("user_session")?.value;

  // if (!session) return null;
  if (!session) {
    redirect("/login");
  }

  // const user = JSON.parse(session);
  const user = parseUserSession(session);

  if (!user) {
    redirect("/login");
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(assessmentPageEndpoint, user.token);

  return (
    <>
      <div className="cm-container">
        <h1 className="cm-not-in-page">Assessment List</h1>
        <AssessmentListWrapper data={pageData} userToken={user.token} />
      </div>
    </>
  );
}
