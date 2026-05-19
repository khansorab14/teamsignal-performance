"use client";

import styles from "./stabilizeTeam.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import { Box, IconButton, Modal, Backdrop, Fade } from "@mui/material";
import { useState, useEffect } from "react";
import { StabilizeTeamProps } from "@/app/types/pricing";
import dynamic from "next/dynamic";
import SectionFallback from "@/app/components/common/SectionFallback";
import "swiper/css";
import "swiper/css/pagination";
import { useDeviceType } from "@/app/helpers/useDeviceType";

const PricingContainer = dynamic(
  () => import("@/app/components/pricingCard/PricingContainer"),
  {
    ssr: false,
    loading: () => <SectionFallback label="Loading pricing" />,
  },
);

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
};

// { pricingData }: StabilizeTeamProps

function StabilizeTeam({
  pricingData,
  title,
  desc,
  parentStyle,
}: StabilizeTeamProps) {
  const [open, setOpen] = useState(false);
  const [selectedPriveValue, setSelectedPriceValue] = useState("");
  const [openMeeting, setOpenMeeting] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  // const handleOpenMeeting = () => setOpenMeeting(true);
  const handleCloseMeeting = () => setOpenMeeting(false);
  const { isMobile } = useDeviceType();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleMeetingInitiate = (priceValue: any) => {
    setOpen(false);
    setOpenMeeting(true);
    setSelectedPriceValue(priceValue);
    console.log(priceValue, "priceValuepriceValuepriceValuepriceValue");
  };

  useEffect(() => {
    if (openMeeting) {
      const script = document.createElement("script");
      script.src =
        "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";
      script.type = "text/javascript";
      script.async = true;
      document.body.appendChild(script);

      return () => {
        // Cleanup: remove script if modal closes (optional but cleaner)
        document.body.removeChild(script);
      };
    }
  }, [openMeeting]);

  return (
    <>
      <div className={` ${styles.modStabilizeTeam} ${parentStyle}`}>
        <div className={styles.modStabilizeTeamTitleWrap}>
          <h3 className={styles.modStabilizeTeamTitle}>{title}</h3>
          <p className={styles.modStabilizeTeamDescription}>{desc}</p>
        </div>
        <div className={styles.modStabilizeTeamActionWrap}>
          <button
            className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
            onClick={handleOpen}
          >
            Move out of rescue mode
          </button>
        </div>
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        slots={{ backdrop: Backdrop }}
        closeAfterTransition
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open}>
          <Box sx={style} className={styles.bsPricingModal}>
            <IconButton
              className={styles.prcingModalCloseButton}
              onClick={handleClose}
            >
              <span className="icon icon-close"></span>
            </IconButton>
            <div className="cm-container-sm">
              <div className={styles.pricingModalTitleWrap}>
                <h2 className={styles.pricingModalTitle}>
                  {pricingData?.headingNormal} {pricingData?.headingBold}
                </h2>
                <p className={styles.pricingModalDescription}>
                  {pricingData?.subheading}
                </p>
              </div>
              <div className={styles.pricingModalCOntentWrap}>
                {open &&
                pricingData?.offerings &&
                pricingData?.offerings.length > 0 ? (
                  <PricingContainer
                    pricingCards={pricingData?.offerings}
                    showDivider={false}
                    customAction={true}
                    customActionHandle={(price: string) =>
                      handleMeetingInitiate(price)
                    }
                  />
                ) : (
                  <p>No cards found</p> // If you see this, the data is missing
                )}
              </div>
            </div>
          </Box>
        </Fade>
      </Modal>
      <Modal open={openMeeting} onClose={handleCloseMeeting}>
        <Box sx={style} style={{ width: isMobile ? "320px" : "900px" }}>
          <div
            className="modal-header"
            style={{ display: "flex", justifyContent: "flex-end" }}
          >
            <button
              onClick={handleCloseMeeting}
              style={{
                cursor: "pointer",
                background: "none",
                border: "none",
                fontSize: "20px",
              }}
            >
              ×
            </button>
          </div>

          {/* HubSpot Target Div */}
          <div
            className="meetings-iframe-container"
            data-src="https://meetings-na2.hubspot.com/aniket-sharma?embed=true"
            style={{ minHeight: "500px", width: "100%" }}
          ></div>
        </Box>
      </Modal>
    </>
  );
}

export default StabilizeTeam;
