import React, { useState } from 'react'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Link from "next/link";
import LogoutButton from './logout';
import styles from "./popoverAccordion.module.scss";

export default function ProfileAccordion() {
  const [open, setOpen] = useState(false);
  const [profileName, setProfileName] = useState<string>(() => {
      // Check if we are in the browser (localStorage isn't on the server)
      if (typeof window !== "undefined") {
        return localStorage.getItem("user_name") || "";
      }
      return "";
  });

  return (
    <div className={styles.popoverAccordion}> 
      <Accordion >
        <AccordionSummary
          expandIcon={<span className={`icon icon-arrow-down ${open ? "active-arrow" : ""}`} />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span">Hi {profileName}</Typography>
        </AccordionSummary>

        <AccordionDetails>
          <List>
            <ListItemButton component={Link} href="/profile">
              <ListItemText primary="Profile" />
            </ListItemButton>

            <ListItemButton component={Link} href="/assessments">
              <ListItemText primary="Assessments" />
            </ListItemButton>

            <ListItemButton>
              <ListItemText primary={<LogoutButton />} />
            </ListItemButton>
          </List>
        </AccordionDetails>
      </Accordion>
    </div>
  )
}
