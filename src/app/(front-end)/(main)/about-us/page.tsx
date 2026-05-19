import { Metadata } from "next";
import dynamic from "next/dynamic";
import { fetchData } from "@/app/helpers/fetchData";
import { BaseSection } from "@/app/types/baseSection";
import BannerNew from "../../../components/banner/BannerNew";
import SectionFallback from "@/app/components/common/SectionFallback";

// Below-the-fold sections are dynamically imported to reduce initial JS.
const SignalOrigin = dynamic(
  () => import("./components/signalOrigin/SignalOrigin"),
  { loading: () => <SectionFallback label="Loading origin" /> },
);
const LeadershipExperience = dynamic(
  () => import("./components/leadershipExperience/LeadershipExperience"),
  { loading: () => <SectionFallback label="Loading leadership experience" /> },
);
const WhyBuilt = dynamic(() => import("./components/whyBuilt/WhyBuilt"), {
  loading: () => <SectionFallback label="Loading why built" />,
});
const DesignPhilosophy = dynamic(
  () => import("./components/philosophy/DesignPhilosophy"),
  { loading: () => <SectionFallback label="Loading design philosophy" /> },
);
const Usage = dynamic(() => import("./components/usage/Usage"), {
  loading: () => <SectionFallback label="Loading usage" />,
});
const SectionBanner = dynamic(
  () => import("./components/sectionBanner/SectionBanner"),
  { loading: () => <SectionFallback label="Loading banner" /> },
);

const aboutPageEndpoint = "pages/by-slug/about";
const deferredSectionTypes = new Set([
  "whereItComesFrom",
  "leadershipExperience",
  "whyIBuilt",
  "designPhilosophy",
  "whyLeadersUse",
  "bottomBanner",
]);

export async function generateMetadata(): Promise<Metadata> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await fetchData<any>(aboutPageEndpoint);
  const seoData = data?.seo;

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

export default async function AboutPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(aboutPageEndpoint);
  // const pageData = data.seo;
  // console.log(data, 'daata fetch');
  // console.log(data, 'homewpage data');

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
      case "whereItComesFrom":
        return <SignalOrigin data={section.data} />;
      case "leadershipExperience":
        return <LeadershipExperience data={section.data} />;
      case "whyIBuilt":
        return <WhyBuilt data={section.data} />;
      case "designPhilosophy":
        return <DesignPhilosophy data={section.data} />;
      case "whyLeadersUse":
        return <Usage data={section.data} />;
      case "bottomBanner":
        return <SectionBanner data={section.data} />;
      default:
        return null; // Or a fallback component
    }
  };

  return (
    <>
      <h1 className="cm-not-in-page">{pageData.title}</h1>
      {pageData.sections.map((section: BaseSection, index: number) => {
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
