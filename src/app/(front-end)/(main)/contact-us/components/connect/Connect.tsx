"use client";

import { useState } from "react";
import commonStyles from "@/app/components/style.module.scss";
import styles from "./connect.module.scss";
import CustomAnimation from "@/app/components/customAnimation";

interface ConnectData {
  headingNormal: string;
  headingBold: string;
  description: string;
  submitBtnText: string;
  image: {
    url: string;
    alt: string;
  };
}

interface ConnectProps {
  data: ConnectData;
}

export default function Connect({ data }: ConnectProps) {
  const { headingNormal, headingBold, description, submitBtnText, image } =
    data;

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    setStatus("loading");

    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      companyName: String(formData.get("company") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to send");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Error:", error);
      setStatus("error");
    }
  };

  return (
    <section>
      <div
        className={`${commonStyles.bsSection} ${commonStyles.typConnect} ${styles.typConnect}`}
      >
        <div className={styles.bsConnect}>
          <div className={`cm-container ${commonStyles.cmContainer}`}>
            <div className={commonStyles.secHead}>
              <CustomAnimation>
                <h2 className={` ${commonStyles.secTitle}`}>
                  {headingNormal}
                  <span className="cm-bold cm-line-break">{headingBold}</span>
                </h2>
              </CustomAnimation>
              <span className={styles.imageWrap}></span>
            </div>

            <CustomAnimation>
              <div className={commonStyles.secCont}>
                <p className={styles.desc}>{description}</p>

                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.textWrap}>
                    <label className={styles.label}>Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter Name"
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.textWrap}>
                    <label className={styles.label}>Email Id</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter Email address"
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.textWrap}>
                    <label className={styles.label}>Company Name</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Enter Company Name"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.textWrap}>
                    <label className={styles.label}>Message</label>
                    <textarea
                      name="message"
                      placeholder="Enter your message here..."
                      required
                      className={styles.input}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={`${commonStyles.bsBtn} ${commonStyles.btnPrimary}`}
                  >
                    {status === "loading" ? "Sending..." : submitBtnText}
                  </button>

                  {status === "success" && (
                    <p style={{ color: "green" }}>Message sent successfully!</p>
                  )}

                  {status === "error" && (
                    <p style={{ color: "red" }}>
                      Failed to send message. Try again.
                    </p>
                  )}
                </form>
              </div>
            </CustomAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}
