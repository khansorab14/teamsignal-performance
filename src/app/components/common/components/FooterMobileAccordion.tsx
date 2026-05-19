import React, { useState } from 'react'
import styles from "../footer.module.scss";
import { FooterLinkProps } from "@/app/types/footerLinks";
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Link from "next/link";

function FooterMobileAccordion({data}:FooterLinkProps) {
    const [expanded, setExpanded] = useState<string | false>(false);

    const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <div className={styles.footerQuickLinksWrap}>
        {data.map((item, index) => {
            return (
                <Accordion expanded={expanded === `panel${index}`} onChange={handleChange(`panel${index}`)} key={index}>
                    <AccordionSummary
                    expandIcon={<span className="icon icon-expand-more"></span>}
                    aria-controls="panel1bh-content"
                    id="panel1bh-header"
                    >
                        <h3 className={styles.footerQuickLinksTitle}>{item.title}</h3>
                    </AccordionSummary>
                    <AccordionDetails>
                        <ul className={styles.footerQuicklinks}>
                            {item.links.map((link, index) => {
                                return (
                                    <li className={styles.footerQuicklinksItem} key={index}>
                                        <Link href={link.href} className={styles.footerQuicklinksLink}>{link.label}</Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </AccordionDetails>
                </Accordion>
            )
        })}
    </div>
  )
}

export default FooterMobileAccordion