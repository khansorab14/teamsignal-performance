import SectionBanner from "@/app/components/sectionBanner/SectionBanner";

export interface ExecutionProblemData {
  headingNormal: string;
  headingBold: string;
  description: string[];
  bottomCard?: string;
  btnText: string;
  btnLink: string;
  contentType?: "center" | "left" | "right";
}

interface ExecutionProblemProps {
  data: ExecutionProblemData;
}

export default function ExecutionProblem({ data }: ExecutionProblemProps) {
  return (
    <>
      <SectionBanner data={data} />
    </>
  );
}
