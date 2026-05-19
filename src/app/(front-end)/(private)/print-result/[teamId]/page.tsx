import { cookies } from "next/headers";
import Result from "./components/Result";

interface ResultPageProps {
  params: Promise<{ teamId: string }>;
  searchParams: Promise<{ authToken?: string; pdf?: string }>;
}

export default async function ResultPage({
  params,
  searchParams,
}: ResultPageProps) {
  const { teamId } = await params;
  const { authToken } = await searchParams;

  let authorizationToken: string | null = null;

  // If authToken is provided in URL params, use that
  if (authToken) {
    authorizationToken = authToken;
  } else {
    // Otherwise, fall back to cookie-based authentication
    const cookieStore = await cookies();
    const session = cookieStore.get("user_session")?.value;

    if (!session) return null;

    const user = JSON.parse(session);
    authorizationToken = user.token;
  }

  // const resultPageEndpoint = `assessments/result`;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}team-leads/${teamId}/assessment/results`,
    {
      headers: { Authorization: `Bearer ${authorizationToken}` },
      cache: "no-store",
    },
  );
  const result = await response.json();
  const data = result.data;

  // console.log(data, 'daata fetch result');

  return <Result data={data} />;
}
