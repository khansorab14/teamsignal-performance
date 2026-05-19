"use client";
import formStyles from "@/app/components/form/form.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import Image from "next/image";
import AuthLayout from "@/app/components/authLayout/AuthLayout";
import Card from "@/app/components/cards/Card";
import cardStyle from "@/app/components/cards/card.module.scss";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegistrationSuccess() {
  const router = useRouter();
  const [teamId, setTeamId] = useState<string | null>(() => {
    if (typeof document !== "undefined") {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; temp_teamId=`);
      if (parts.length === 2)
        return decodeURIComponent(parts.pop()?.split(";").shift() || "");
    }
    return null;
  });

  const [tempName, setTempName] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2)
        return decodeURIComponent(parts.pop()?.split(";").shift() || "");
    };

    const tempTeamId = getCookie("temp_teamId");
    const savedName = localStorage.getItem("user_name");

    if (tempTeamId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTeamId(tempTeamId);
    }
    if (savedName) setTempName(savedName);

    // const savedName = localStorage.getItem('temp_name');
    // if (savedName) {
    //     setTempName(savedName);
    // }
    setIsLoading(false);
  }, []);

  const onSubmit = () => {
    setIsSubmitting(true);
    if (teamId) {
      router.push("/assessments");
    } else {
      router.push("/onboarding");
    }
  };

  // console.log(tempName, 'tempNametempNametempName');

  if (isLoading) {
    return <div className="cm-common-loader"></div>; // Or a loading spinner component
  }

  return (
    <AuthLayout
      title="Hello!"
      subtitle={tempName}
      variant="column"
      loginChildWrap="loginChildWrap"
    >
      <Card>
        <div className={cardStyle.imageWrap}>
          <Image
            src="/images/successful.svg"
            alt="Registration Success"
            width={80}
            height={80}
          />
        </div>

        <div className={cardStyle.cardData}>
          <h1 className={cardStyle.cardTitle}>Registration Successful!</h1>

          <p className={cardStyle.cardDesc}>
            {teamId ? (
              <>
                Your registration has been completed.
                <br />
                Now you can proceed for assessment.
              </>
            ) : (
              <>
                Thank you for submitting the Assessment Form.
                <br />
                Your Team has been registered successfully.
                <br />
                Kindly proceed to onboard.
              </>
            )}
          </p>
        </div>

        <div className={formStyles.loginActionWrap}>
          <button
            className={`${formStyles.successActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin} ${isSubmitting ? commonStyles.btnLoader : ""}`}
            onClick={onSubmit}
            disabled={isSubmitting}
          >
            {teamId ? "Proceed to Assessment" : "Onboard Your Team"}
            {isSubmitting && <span className="cm-loader"></span>}
          </button>
        </div>
      </Card>
    </AuthLayout>
  );
}
