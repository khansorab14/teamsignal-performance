"use client";
import styles from "./styles.module.scss";
import Card from "@/app/components/cards/Card";
import Image from "next/image";
import commonStyles from "@/app/components/style.module.scss";
import cardStyle from "@/app/components/cards/card.module.scss";

interface ModalProps {
  onClose: () => void;
  onConfirm: () => void;
  numberOfQuestionsLeft: number;
}

export default function Modal({
  onClose,
  onConfirm,
  numberOfQuestionsLeft,
}: ModalProps) {
  return (
    <>
      <div className={styles.modalOverlay}>
        <div className={styles.modalBox}>
          <Card typCard="typModal">
            <div className={cardStyle.imageWrap}>
              <Image
                src="/images/modal.svg"
                alt="Registration Success"
                width={365}
                height={240}
                loading="lazy"
              />
            </div>
            <button type="button" onClick={onClose}>
              <span
                className={`icon icon-close-black ${cardStyle.close}`}
              ></span>
            </button>
            <div className={cardStyle.cardData}>
              <h1 className={cardStyle.cardTitle}>
                Almost there, don’t stop now!
              </h1>

              <p className={cardStyle.cardDesc}>
                Please complete your assessment.
              </p>
              <p className={`${cardStyle.cardDescBold} cm-bold`}>
                Only {numberOfQuestionsLeft} questions are remaining.
              </p>
            </div>

            <div className={styles.modalActions}>
              <button
                type="button"
                className={`${styles.cancelBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin}`}
                onClick={onClose}
              >
                Continue Assessment
              </button>
              <button
                type="button"
                className={styles.confirmBtn}
                onClick={onConfirm}
              >
                Exit for now
              </button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
