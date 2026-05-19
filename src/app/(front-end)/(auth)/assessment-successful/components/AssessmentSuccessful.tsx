  /* eslint-disable react-hooks/set-state-in-effect */
  "use client";
  import AuthLayout from "@/app/components/authLayout/AuthLayout";
  import Card from "@/app/components/cards/Card";
  import Image from "next/image";
  import commonStyles from "@/app/components/style.module.scss";
  import cardStyles from "@/app/components/cards/card.module.scss";
  import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";



export default function AssessmentSuccessful() {
  const router = useRouter();

  const [applicantName, setApplicantName] = useState<string>("");
    // const teamLeadName = localStorage.getItem('tempName');
  
    useEffect(() => {
      // Fix 2: Access localStorage only after the component mounts in the browser
      const savedName = localStorage.getItem('user_name');
      setTimeout(() => {
        if (savedName) {
          setApplicantName(savedName);
        }  
      },1000);
    }, []);

  const onLogin = async () => {  
    router.push('/');
  }
    return (
      <AuthLayout
        subtitle={`Hey ${applicantName}!`}
        description="Thank you for the submission of the Assessment Form."
        variant="column"
        loginChildWrap="loginChildWrap"
      >

        <Card>
          <>
            <div className={`${cardStyles.imageWrap} ${cardStyles.typAssessment}`}>
              <Image
                  src="/images/assessment.svg"
                  alt="Registration Success"
                  width={408}
                  height={242}
              />
              </div>

              <div className={cardStyles.cardData}>
              <h1 className={cardStyles.cardTitle}>Assessment Submitted Successfully!!</h1>

              <p className={cardStyles.cardDesc}>
                You will be able to see your score card soon, once all 
                <br />
                your Team members finish with this test.
              </p>
              </div>

              <div className={cardStyles.loginActionWrap}>
                <button 
                  type="button" 
                  className={`${cardStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin}`}
                  onClick={onLogin}
                >
                  Done
                </button>
              </div>
            </>
        </Card>
      </AuthLayout>
    );
  }
