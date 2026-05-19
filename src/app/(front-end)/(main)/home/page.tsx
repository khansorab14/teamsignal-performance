import { Metadata } from "next";
import dynamic from "next/dynamic";
import TrustedBy from "./components/trustedBy/TrustedBy";
import { fetchData } from "@/app/helpers/fetchData";
import { BaseSection } from "@/app/types/baseSection";
import BannerNew from "../../../components/banner/BannerNew";
import StartWithLeaderSignal from "./components/startWithLeaderSignal/StartWithLeaderSignal";
import ExecutionProblem from "./components/executionProblem/ExecutionProblem";
import SectionFallback from "@/app/components/common/SectionFallback";

// Below-the-fold sections are dynamically imported to reduce initial JS.
const WhenCapableTeamStartsToStall = dynamic(
  () =>
    import("./components/whenCapableTeamStartsToStall/WhenCapableTeamStartsToStall"),
  { loading: () => <SectionFallback label="Loading team challenges" /> },
);
const ExecutionBreakdown = dynamic(
  () => import("./components/executionBreakdown/ExecutionBreakdown"),
  { loading: () => <SectionFallback label="Loading execution breakdown" /> },
);
const PredictableWays = dynamic(
  () => import("./components/predictableWays/PredictableWays"),
  { loading: () => <SectionFallback label="Loading predictable ways" /> },
);
const HabitSolutions = dynamic(
  () => import("./components/solutions/HabitSolutions"),
  { loading: () => <SectionFallback label="Loading habit solutions" /> },
);
const ProgramCircle = dynamic(
  () => import("./components/programCircle/ProgramCircle"),
  { loading: () => <SectionFallback label="Loading program circle" /> },
);
const LeadershipWork = dynamic(
  () => import("./components/leadershipWork/LeadershipWork"),
  { loading: () => <SectionFallback label="Loading leadership" /> },
);
const WhatBringToLeader = dynamic(
  () => import("./components/whatBringsToLeader/WhatBringToLeader"),
  { loading: () => <SectionFallback label="Loading confidentiality" /> },
);
const Pricing = dynamic(() => import("./components/pricing/Pricing"), {
  loading: () => <SectionFallback label="Loading pricing" />,
});
const Testimonials = dynamic(
  () => import("./components/testimonials/Testimonials"),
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
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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

export default async function HomePage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(homePageEndpoint);

  const sortedSections = pageData.sections
    .filter((s: BaseSection) => s.isEnabled)
    .sort((a: BaseSection, b: BaseSection) => a.sectionOrder - b.sectionOrder);

  console.log("sortedSections", sortedSections);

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
        console.log(section, "section");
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
