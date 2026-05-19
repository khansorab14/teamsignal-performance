import { Metadata } from "next";
import dynamic from "next/dynamic";
import { fetchData } from "@/app/helpers/fetchData";
import { BaseSection } from "@/app/types/baseSection";
import BannerNew from "../../../components/banner/BannerNew";
import Connect from "./components/connect/Connect";
import SectionFallback from "@/app/components/common/SectionFallback";

const Faq = dynamic(() => import("./components/faq/Faq"), {
  loading: () => <SectionFallback label="Loading FAQs" />,
});

const contactPageEndpoint = "pages/by-slug/contact";
const contactFaqEndpoint = "faqs";
const deferredSectionTypes = new Set(["faqSection"]);

export async function generateMetadata(): Promise<Metadata> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = await fetchData<any>(contactPageEndpoint);
  const seoData = data?.seo;
  // console.log(data, 'daata fetch');

  if (!seoData) return { title: "Team Signal" };

  return {
    title: seoData.seoTitle,
    description: seoData.seoDescription,
    openGraph: {
      title: seoData.seoTitle,
      description: seoData.seoDescription,
      images: seoData?.seoImage?.imageURL
        ? [
            {
              url: seoData.seoImage.imageURL,
              width: 1200,
              height: 630,
              alt: seoData.seoImage.altText ?? seoData.seoTitle,
            },
          ]
        : [],
    },
  };
}

export default async function ContactPage() {
  // Faqs
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const faqResponse = await fetchData<any>(contactFaqEndpoint);
  // console.log(faqResponse,"faqResponse")
  const faqTabs = faqResponse || [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageData = await fetchData<any>(contactPageEndpoint);
  const sections = Array.isArray(pageData?.sections) ? pageData.sections : [];
  // const pageData = data.seo;
  // console.log(data, 'daata fetch');
  // console.log(data, 'homewpage data');

  // const pageData = data;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderSection = (section: BaseSection) => {
    switch (section.type) {
      case "banner":
        return <BannerNew data={section.data} />;
      case "contactForm":
        return <Connect data={section.data} />;
      case "faqSection":
        // return <Faq data={section.data} />;
        return <Faq data={section.data} faqs={faqTabs} />;

      default:
        return null; // Or a fallback component
    }
  };

  return (
    <>
      <h1 className="cm-not-in-page">{pageData?.title ?? "Contact"}</h1>
      {sections.map((section: BaseSection, index: number) => {
        // console.log(section, "section");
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
