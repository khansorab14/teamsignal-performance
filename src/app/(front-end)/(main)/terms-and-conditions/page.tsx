import { Metadata } from "next";
import Content from "@/app/components/content/Content";
import { fetchData } from "@/app/helpers/fetchData";
import { BaseSection } from "@/app/types/baseSection";

const TermsAndConditionPageEndpoint = "pages/by-slug/terms-and-conditions";

export async function generateMetadata(): Promise<Metadata> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await fetchData<any>(TermsAndConditionPageEndpoint);
  const seoData = data?.seo;
  // console.log(seoData, 'daata fetch');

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

export default async function TermsAndConditionPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(TermsAndConditionPageEndpoint);

  const sortedSections = pageData.sections
    .filter((s: BaseSection) => s.isEnabled)
    .sort((a: BaseSection, b: BaseSection) => a.sectionOrder - b.sectionOrder);

  // console.log('sortedSections', sortedSections);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderSection = (section: BaseSection) => {
    switch (section.type) {
      case "content":
        return <Content data={section.data} />;
      default:
        return null; // Or a fallback component
    }
  };

  return (
    <>
      <h1 className="cm-not-in-page">{pageData.title}</h1>
      {sortedSections.map((section: BaseSection, index: number) => {
        console.log(section, "section");
        return (
          section.isEnabled && (
            <section key={index} style={{ order: section.sectionOrder }}>
              {renderSection(section)}
            </section>
          )
        );
      })}
    </>
  );
}
