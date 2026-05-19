import React from "react";

interface PrivacyPolicyData {
  title: string;
  lastUpdated: string; // Could also be Date if you parse it
  content: string; // Contains the HTML string
}

interface PrivacyPolicyContentProps {
  data: PrivacyPolicyData;
}

function Content({ data }: PrivacyPolicyContentProps) {
  const { content } = data;

  return (
    <div className="lyt-static-content">
      <div className="cm-container-md">
        <div
          className="contant-wrap"
          dangerouslySetInnerHTML={{ __html: content }}
        ></div>
      </div>
    </div>
  );
}

export default Content;
