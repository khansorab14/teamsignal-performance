import { Metadata } from "next";
import dynamic from "next/dynamic";
import { fetchData } from "@/app/helpers/fetchData";
import { BaseSection } from "@/app/types/baseSection";
import BannerNew from "../../../components/banner/BannerNew";
import SectionFallback from "@/app/components/common/SectionFallback";

// Below-the-fold sections are dynamically imported to reduce initial JS.
const WaysToUse = dynamic(() => import("./components/waysToUse/WaysToUse"), {
  loading: () => <SectionFallback label="Loading ways to use" />,
});
const WhatHappensAfter = dynamic(
  () => import("./components/whatHappensAfter/WhatHappensAfter"),
  { loading: () => <SectionFallback label="Loading next steps" /> },
);
const SectionContentBanner = dynamic(
  () => import("./components/sectionBanner/SectionContentBanner"),
  { loading: () => <SectionFallback label="Loading content banner" /> },
);

const pricingPageEndpoint = "pages/by-slug/pricing";
const deferredSectionTypes = new Set([
  "twoWaysToUse",
  "whatHappensAfter",
  "strengthenExecution",
]);

export async function generateMetadata(): Promise<Metadata> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await fetchData<any>(pricingPageEndpoint);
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

export default async function PricingPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(pricingPageEndpoint);
  // const pageData = data.seo;
  // console.log(data, 'daata fetch');
  // console.log(pageData, 'homewpage data');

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
      case "twoWaysToUse":
        return <WaysToUse data={section.data} />;
      case "whatHappensAfter":
        return <WhatHappensAfter data={section.data} />;
      case "strengthenExecution":
        return <SectionContentBanner data={section.data} />;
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
