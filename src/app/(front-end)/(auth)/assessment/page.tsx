import { cookies } from "next/headers";
import { fetchData } from "@/app/helpers/fetchData";
import AssessmentQuestions from "./components/AssessmentQuestions";
import { redirect } from "next/navigation";

const questionsEndpoint = "assessment/sections-with-questions";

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

export default async function Assessment() {
  const cookieStore = await cookies();
  const session = cookieStore.get("user_session")?.value;

  const teamId = cookieStore.get("teamId")?.value;
  const assessmentId = cookieStore.get("assessmentId")?.value;
  if (!session || !teamId || !assessmentId) {
    return redirect("/?reason=timeout");
  }

  // const user = JSON.parse(session);
  const user = parseUserSession(session);

  if (!user) {
    redirect("/login");
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(questionsEndpoint, user.token, {
    teamId,
    assessmentId,
  });

  // console.log(pageData, 'pageData');

  return (
    <>
      <div className="cm-container-md">
        <AssessmentQuestions data={pageData} />
      </div>
    </>
  );
}
