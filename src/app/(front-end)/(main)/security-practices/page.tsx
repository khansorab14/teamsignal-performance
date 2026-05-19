import { Metadata } from "next";
import { fetchData } from "@/app/helpers/fetchData";
import { BaseSection } from "@/app/types/baseSection";
import Content from "@/app/components/content/Content";

const privacyPolicyPageEndpoint = "pages/by-slug/security-practices";

export async function generateMetadata(): Promise<Metadata> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await fetchData<any>(privacyPolicyPageEndpoint);
  const seoData = data;
  console.log(seoData, "daata fetch");

  if (!seoData) return { title: "Team Signal" };

  return {
    title: seoData.seoTitle,
    description: seoData.seoDescription,
    openGraph: {
      title: seoData.seoTitle,
      description: seoData.seoDescription,
      ...(seoData.seoImage && {
        images: [
          {
            url: seoData.seoImage.imageURL,
            width: 1200,
            height: 630,
            alt: seoData.seoImage.altText,
          },
        ],
      }),
    },
  };
}

export default async function SecurityPracticePage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(privacyPolicyPageEndpoint);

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
