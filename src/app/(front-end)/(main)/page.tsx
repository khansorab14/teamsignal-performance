import { Metadata } from "next";
import dynamic from "next/dynamic";
// import TrustedBy from "";
// import HabitSolutions from "./components/solutions/HabitSolutions";
// import Testimonials from "./components/testimonials/Testimonials";
import { fetchData } from "@/app/helpers/fetchData";
import { BaseSection } from "@/app/types/baseSection";
import BannerNew from "@/app/components/banner/BannerNew";
import SectionFallback from "@/app/components/common/SectionFallback";
import TrustedBy from "./home/components/trustedBy/TrustedBy";
import StartWithLeaderSignal from "./home/components/startWithLeaderSignal/StartWithLeaderSignal";
import ExecutionProblem from "./home/components/executionProblem/ExecutionProblem";

// Below-the-fold sections are dynamically imported to reduce initial JS.
const WhenCapableTeamStartsToStall = dynamic(
  () =>
    import("./home/components/whenCapableTeamStartsToStall/WhenCapableTeamStartsToStall"),
  { loading: () => <SectionFallback label="Loading team challenges" /> },
);
const ExecutionBreakdown = dynamic(
  () => import("./home/components/executionBreakdown/ExecutionBreakdown"),
  { loading: () => <SectionFallback label="Loading execution breakdown" /> },
);
const PredictableWays = dynamic(
  () => import("./home/components/predictableWays/PredictableWays"),
  { loading: () => <SectionFallback label="Loading predictable ways" /> },
);
const HabitSolutions = dynamic(
  () => import("./home/components/solutions/HabitSolutions"),
  { loading: () => <SectionFallback label="Loading habit solutions" /> },
);
const ProgramCircle = dynamic(
  () => import("./home/components/programCircle/ProgramCircle"),
  { loading: () => <SectionFallback label="Loading program circle" /> },
);
const LeadershipWork = dynamic(
  () => import("./home/components/leadershipWork/LeadershipWork"),
  { loading: () => <SectionFallback label="Loading leadership" /> },
);
const WhatBringToLeader = dynamic(
  () => import("./home/components/whatBringsToLeader/WhatBringToLeader"),
  { loading: () => <SectionFallback label="Loading confidentiality" /> },
);
const Pricing = dynamic(() => import("./home/components/pricing/Pricing"), {
  loading: () => <SectionFallback label="Loading pricing" />,
});
const Testimonials = dynamic(
  () => import("./home/components/testimonials/Testimonials"),
  { loading: () => <SectionFallback label="Loading testimonials" /> },
);

const homePageEndpoint = "pages/by-slug/home";
const deferredSectionTypes = new Set([
  "teamChallenges",
  "executionStages",
  "predictableWays",
  "habits",
  "programCircle",
  "founderStory",
  "confidentiality",
  "pricing",
  "testimonials",
]);

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchData<any>(homePageEndpoint);
  const seoData = data?.seo;
  console.log(seoData, "daata fetch");

  if (!seoData) return { title: "Team Signal" };

  return {
    title: seoData.seoTitle,
    description: seoData.seoDescription,
    openGraph: {
      title: seoData.seoTitle,
      description: seoData.seoDescription,
      images: [
        {
          url: seoData.seoImage.imageURL,
          width: 1200,
          height: 630,
          alt: seoData.seoImage.altText,
        },
      ],
    },
  };
}

export default async function Home() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(homePageEndpoint);

  const sortedSections = pageData.sections
    .filter((s: BaseSection) => s.isEnabled)
    .sort((a: BaseSection, b: BaseSection) => a.sectionOrder - b.sectionOrder);

  console.log("sortedSections", pageData);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderSection = (section: BaseSection) => {
    switch (section.type) {
      case "banner":
        return <BannerNew data={section.data} />;
      case "trustedBy":
        return <TrustedBy data={section.data} />;
      case "teamChallenges":
        return <WhenCapableTeamStartsToStall data={section.data} />;
      case "leaderSignalIntro":
        return <StartWithLeaderSignal data={section.data} />;
      case "executionStages":
        return <ExecutionBreakdown data={section.data} />;
      case "predictableWays":
        return <PredictableWays data={section.data} />;
      case "habits":
        return <HabitSolutions data={section.data} />;
      case "programCircle":
        return <ProgramCircle data={section.data} />;
      case "founderStory":
        return <LeadershipWork data={section.data} />;
      case "confidentiality":
        return <WhatBringToLeader data={section.data} />;
      case "pricing":
        return <Pricing data={section.data} />;
      case "callToAction":
        return <ExecutionProblem data={section.data} />;
      case "testimonials":
        return <Testimonials data={section.data} />;
      default:
        return null; // Or a fallback component
    }
  };

  return (
    <>
      <h1 className="cm-not-in-page">{pageData.title}</h1>
      {sortedSections.map((section: BaseSection, index: number) => {
        const shouldDefer = deferredSectionTypes.has(section.type);
        const sectionStyle = shouldDefer
          ? { order: section.sectionOrder, contentVisibility: "auto" as const }
          : { order: section.sectionOrder };
        return (
          section.isEnabled && (
            <section key={index} style={sectionStyle}>
              {renderSection(section)}
            </section>
          )
        );
      })}
    </>
  );
}
