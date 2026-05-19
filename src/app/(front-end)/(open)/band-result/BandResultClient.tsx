"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { AssessmentSubmissionResponse } from "@/app/types/assessmentSubmission";
import BandData from "./components/bandData/BandData";

function BandResultContent() {
  const [pricingData, setPricingData] = useState(null);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}pages/by-slug/pricing-popup`,
        );
        const result = await res.json();
        // Extract the specific section data

        const section = result.data.sections.find(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (s: any) => s.type === "twoWaysToUse",
        );
        setPricingData(section?.data || null);
      } catch (err) {
        console.error("Pricing fetch failed", err);
      }
    };
    fetchPricing();
  }, []);

  const [data] = useState<AssessmentSubmissionResponse | null>(() => {
    if (typeof window !== "undefined") {
      const savedData = sessionStorage.getItem("assessment_result");
      console.log(savedData, "savedData in BandResultContent");

      try {
        return savedData ? JSON.parse(savedData) : null;
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  console.log(pricingData, "pricingDatapricingDatapricingDatapricingData");

  if (!data) {
    return <div className="p-10 text-center">No result found.</div>;
  }

  console.log(data, "data band result content");

  return (
    <div className="lyt-result lyt-result--typ-band-result">
      <div className="cm-container">
        <BandData data={data.resultPageContent} pricingData={pricingData} />
      </div>
    </div>
  );
}

// Export the component with SSR disabled
// This prevents the server from ever trying to render it,
// so no hydration mismatch and no need for useEffect.
export default dynamic(() => Promise.resolve(BandResultContent), {
  ssr: false,
  loading: () => <div className="cm-common-loader"></div>,
});
