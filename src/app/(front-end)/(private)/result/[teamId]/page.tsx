import ResultBanner from "./components/banner/ResultBanner";
import GapTrust from "./components/gapTrust/GapTrust";
import Heatmap from "./components/heatmap/Heatmap";
// import { notFound } from "next/navigation";
import { cookies } from "next/headers";

interface ResultPageProps {
  params: Promise<{ teamId: string }>;
}

export default async function ResultPage({ params }: ResultPageProps) {
  const { teamId } = await params;

  const cookieStore = await cookies();
  const session = cookieStore.get("user_session")?.value;

  if (!session) return null;

  const user = JSON.parse(session);

  // const resultPageEndpoint = `assessments/result`;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}team-leads/${teamId}/assessment/results`,
    {
      headers: { Authorization: `Bearer ${user.token}` },
      cache: "no-store",
    },
  );
  const result = await response.json();
  const data = result.data;

  // console.log(data, 'daata fetch result');

  return (
    <div>
      <ResultBanner data={data} />
      <Heatmap data={data} />
      <GapTrust data={data} />
    </div>
  );
}
