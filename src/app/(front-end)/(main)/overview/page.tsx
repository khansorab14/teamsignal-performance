import { Metadata } from "next";
import dynamic from "next/dynamic";
import { fetchData } from "@/app/helpers/fetchData";
import { BaseSection } from "@/app/types/baseSection";
import BannerNew from "../../../components/banner/BannerNew";
import HeroLead from "./components/heroLead/HeroLead";
import SectionFallback from "@/app/components/common/SectionFallback";

// Below-the-fold sections are dynamically imported to reduce initial JS.
const SignalMeasures = dynamic(
  () => import("./components/signalMeasures/SignalMeasures"),
  { loading: () => <SectionFallback label="Loading signal measures" /> },
);
const LeadersReceive = dynamic(
  () => import("./components/leadersReceive/LeadersReceive"),
  { loading: () => <SectionFallback label="Loading leader receives" /> },
);
const UseSteps = dynamic(() => import("./components/useSteps/UseSteps"), {
  loading: () => <SectionFallback label="Loading steps" />,
});
const LeaderExperience = dynamic(
  () => import("./components/leaderExperience/LeaderExperience"),
  { loading: () => <SectionFallback label="Loading leader experience" /> },
);
const SectionContentBanner = dynamic(
  () => import("./components/sectionContentBanner/SectionContentBanner"),
  { loading: () => <SectionFallback label="Loading content banner" /> },
);

const OverviewPageEndpoint = "pages/by-slug/overview";
const deferredSectionTypes = new Set([
  "measuresHabits",
  "whatLeadersReceive",
  "threeStepProcess",
  "leaderExperience",
  "bottomBanner",
]);

export async function generateMetadata(): Promise<Metadata> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await fetchData<any>(OverviewPageEndpoint);
  const seoData = data?.seo;
  // console.log(data, 'daata fetch');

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

export default async function OverviewPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(OverviewPageEndpoint);
  // const pageData = data.seo;
  // console.log(data, 'daata fetch');
  console.log(pageData, "overview data");

  // const pageData = data;
  const sortedSections = pageData.sections
    .filter((s: BaseSection) => s.isEnabled)
    .sort((a: BaseSection, b: BaseSection) => a.sectionOrder - b.sectionOrder);

  console.log("sortedSections", sortedSections);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderSection = (section: BaseSection) => {
    switch (section.type) {
      case "banner":
        return <BannerNew data={section.data} />;
      case "heroWithLeadQuote":
        return <HeroLead data={section.data} />;
      case "measuresHabits":
        return <SignalMeasures data={section.data} />;
      case "whatLeadersReceive":
        return <LeadersReceive data={section.data} />;
      case "threeStepProcess":
        return <UseSteps data={section.data} />;
      case "leaderExperience":
        return <LeaderExperience data={section.data} />;
      case "bottomBanner":
        return <SectionContentBanner data={section.data} />;
      default:
        return null; // Or a fallback component
    }
  };

  return (
    <>
      <h1 className="cm-not-in-page">{pageData.title}</h1>
      {pageData.sections.map((section: BaseSection, index: number) => {
        // console.log(section,'section')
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
