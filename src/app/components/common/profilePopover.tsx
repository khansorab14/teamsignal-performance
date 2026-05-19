import * as React from "react";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import LogoutButton from "./logout";
import Image from "next/image";
import styles from "./profilePopover.module.scss";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProfilePopover() {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null,
  );
  const [profileName, setProfileName] = useState<string>(() => {
    // Check if we are in the browser (localStorage isn't on the server)
    if (typeof window !== "undefined") {
      return localStorage.getItem("user_name") || "";
    }
    return "";
  });

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const router = useRouter();
  const onClickHandleAssessments = () => {
    setAnchorEl(null);
    router.push("/assessments");
  };

  const onClickHandleProfile = () => {
    setAnchorEl(null);
    router.push("/profile");
  };

  return (
    <div className={styles.profilePopover}>
      <IconButton onClick={handleClick}>
        <Image
          src="/icons/profile.svg"
          alt="Profile Button"
          width={36}
          height={36}
        />
      </IconButton>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        className={styles.popover}
        disableScrollLock
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <ul className={styles.popoverList}>
          <li className={`${styles.popoverItems} ${styles.onlyHeading}`}>
            <p className={styles.popoverLink}>
              Hi{" "}
              <Tooltip title={profileName || "User"} arrow placement="top">
                <span className={styles.popoverTitle}>{profileName}</span>
              </Tooltip>
            </p>
          </li>
          <li className={styles.popoverItems}>
            <button
              className={styles.popoverLink}
              onClick={onClickHandleProfile}
            >
              Profile
            </button>
          </li>
          {/* <li className={styles.popoverItems}>
            <button className={styles.popoverLink} onClick={onClickLeaderSignal}>Leader Signal</button>
          </li> */}
          <li className={styles.popoverItems}>
            <button
              className={styles.popoverLink}
              onClick={onClickHandleAssessments}
            >
              Assessments
            </button>
          </li>
          <li className={styles.popoverItems}>
            <LogoutButton />
          </li>
        </ul>
      </Popover>
    </div>
  );
}
