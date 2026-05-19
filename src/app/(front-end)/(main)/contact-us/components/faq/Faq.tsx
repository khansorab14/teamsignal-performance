"use client";

import React, { useState } from "react";
import styles from "./faq.module.scss";
import commonStyles from  '@/app/components/style.module.scss';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import CustomAnimation from "@/app/components/customAnimation";

interface ApiFaq {
  _id: string;
  question: string;
  answer: string;
  order: number;
  isActive: boolean;
}

interface ApiTopic {
  topic: string;
  faqs: ApiFaq[];
}

interface FaqData {
  headingNormal: string;
  headingBold: string;
  subheading?: string;
}

interface FaqProps {
  data: FaqData;
  faqs: ApiTopic[];
}

export default function Faq({ data, faqs = [] }: FaqProps) {
  const { headingNormal, headingBold, subheading } = data;

  const [activeTab, setActiveTab] = useState(0);
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    setExpanded(false); 
  };

  const handleAccordionChange = (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const currentFaqs =
    faqs?.[activeTab]?.faqs
      ?.filter((f) => f.isActive)
      ?.sort((a, b) => a.order - b.order) || [];

  return (
    <section>
      <div className={`${commonStyles.bsSection} ${commonStyles.typFaq}`}>
        <div className={`cm-container`}>
          <div className={commonStyles.secHead}>
            <CustomAnimation>
            <h2 className={commonStyles.secTitle}>
              {headingNormal} <span className="cm-bold">{headingBold}</span>
            </h2>
            </CustomAnimation>
            {subheading && <CustomAnimation delay={0.1}><p className={commonStyles.secSubTitle}>{subheading}</p></CustomAnimation>}
          </div>

          <div className={styles.bsFaqs}>
            <div className={styles.secCont}>
              {/* Tabs */}
              <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs
                  value={activeTab}
                  onChange={handleTabChange}
                  variant="scrollable"
                  scrollButtons="auto"
                  aria-label="FAQ topics"
                  className={styles.tabs}
                >
                  {faqs.map((tab, index) => (
                    <Tab key={tab.topic} label={tab.topic} className={`${styles.tabsLink} ${index === activeTab ? styles.activeTab : ""}`}/>
                  ))}
                </Tabs>
              </Box>

              {/* Accordion */}
              <div className={styles.accordion}>
                {currentFaqs.map((item, index) => {
                  const panelId = `panel-${item._id}`;
                  return (
                    <CustomAnimation key={item._id} delay={index * 0.1}>
                      <Accordion
                        expanded={expanded === panelId}
                        onChange={handleAccordionChange(panelId)}
                        className={styles.item}
                      >
                        <AccordionSummary
                          expandIcon={<span className="icon icon-arrow-down"></span>}
                          className={styles.accordionHeader}
                        >
                          <span className={styles.itemTitle}>{item.question}</span>
                        </AccordionSummary>

                        <AccordionDetails className={styles.content}>
                          <p>{item.answer}</p>
                        </AccordionDetails>
                      </Accordion>
                    </CustomAnimation>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}