"use client";
import AuthLayout from "@/app/components/authLayout/AuthLayout";
import formStyles from "@/app/components/form/form.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import Image from "next/image";
import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";
// import Timer from './Timer';
import { useRouter } from "next/navigation";
import axios from "axios";
import Timer from "@/app/components/timer/Timer";
import SnackBar from "@/app/components/snackBar/SnackBar";
import { useDeviceType } from "@/app/helpers/useDeviceType";

export default function OtpForm() {
  const [otp, setOtp] = useState("");
  const [timerReset, setTimerReset] = useState(0);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [userEmailToVerify, setUserEmailToVerify] = useState<string | null>(
    null,
  );
  const [message, setMessage] = useState("");
  const [showSnackBar, setShowSnackBar] = useState(false);
  const [snackBarType, setSnackBarType] = useState<
    "success" | "error" | "info"
  >("error");
  const { isMobile } = useDeviceType();

  const onSnackBarCloseHandle = () => {
    setShowSnackBar(false);
  };

  const [teamId, setTeamId] = useState<string | null>(() => {
    if (typeof document !== "undefined") {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; temp_teamId=`);
      if (parts.length === 2)
        return decodeURIComponent(parts.pop()?.split(";").shift() || "");
    }
    return null;
  });

  useEffect(() => {
    const userEmail = localStorage.getItem("user_email");
    setUserEmailToVerify(userEmail);
  }, []);

  useEffect(() => {
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2)
        return decodeURIComponent(parts.pop()?.split(";").shift() || "");
    };

    const tempTeamId = getCookie("temp_teamId");

    if (tempTeamId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTeamId(tempTeamId);
    }

    // const savedName = localStorage.getItem('temp_name');
    // if (savedName) {
    //     setTempName(savedName);
    // }
  }, []);

  const handleResend = async () => {
    try {
      setCanResend(false); // disable again
      setLoading(true);
      setShowSnackBar(false);
      const res = await axios.post("/api/auth/resend-otp");
      if (res.data.success) {
        // 3. Clear the OTP input for the new code
        setOtp("");
        // 4. Restart the Timer component
        setTimerReset((prev) => prev + 1);
        setShowSnackBar(true);
        setMessage("OTP resent successfully");
        setSnackBarType("success");
      }
      // setCanResend(false);
      // setTimerReset((prev) => prev + 1); // restart timer
      // console.log("OTP resent");
    } catch (err: any) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      console.error("Resend failed");
      setCanResend(true);
      const message = err.response?.data?.message || "Failed to resend OTP";
      setShowSnackBar(true);
      setMessage(message);
      setSnackBarType("error");
    }
    setLoading(false);
  };

  const onOtpSubmit = async () => {
    if (otp.length < 4) {
      // You can use a toast or a simple console.error here
      console.error("Please enter a valid 4-digit OTP");
      return;
    }

    try {
      setLoading(true);
      setShowSnackBar(false);
      // Clean Axios call: URL as first arg, data as second arg
      const res = await axios.post("/api/auth/verify-otp", { otp });

      // Axios stores the response body in .data
      if (res.data.success) {
        localStorage.removeItem("otp_timer_end");
        console.log("OTP Verified!", res.data);
        setShowSnackBar(true);
        setMessage(res.data.message || "OTP verified successfully");
        setSnackBarType("success");
        setTimeout(() => {
          if (res.data.data.isPasswordSet) {
            if (teamId) {
              router.push("/assessments");
            } else {
              router.push("/onboarding");
            }
          } else {
            router.push("/set-password");
          }
        }, 1000);
      }
    } catch (error: unknown) {
      let message = "Verification failed";

      if (axios.isAxiosError(error)) {
        // Accessing the error message returned by your Route Handler
        message = error.response?.data?.message || message;
      }

      console.error("OTP Error:", message);
      setShowSnackBar(true);
      setMessage(message);
      setSnackBarType("error");

      if (message.includes("Session expired")) {
        router.push("/sign-up");
      } // Optional: show the user why it failed
      setLoading(false);
    }
  };

  useEffect(() => {
    // If you want a fresh 3 minutes every time the screen loads:
    localStorage.removeItem("otp_timer_end");
    setTimerReset((prev) => prev + 1); // Force timer to look at new start time

    const userEmail = localStorage.getItem("user_email");
    setUserEmailToVerify(userEmail);
  }, []);

  return (
    <>
      <AuthLayout
        title="Hello!"
        subtitle="Register yourself"
        description="Stop guessing what's holding you back. Get clear, actionable insights from those who work with you every day."
      >
        <div className={formStyles.formWrap}>
          <div className={formStyles.formHeadWrap}>
            <h2 className={formStyles.logoWrap}>
              <Image
                src={"/images/logo-white.svg"}
                alt="logo"
                width={306}
                height={60}
              />
            </h2>
            <div className={formStyles.formHeadTitleWrap}>
              <strong className={formStyles.formHeadTitle}>Verify Email</strong>
              <p className={formStyles.formHeadDescription}>
                Verify your Email with OTP sent to your registered Email{" "}
                {userEmailToVerify}
              </p>
            </div>
          </div>
          <div className={formStyles.formContentWrap}>
            <form
              id="otpForm"
              className={formStyles.form}
              onSubmit={(e) => {
                e.preventDefault();
                void onOtpSubmit();
              }}
            >
              <ul className={formStyles.form}>
                <li
                  className={` ${formStyles.formGroup} ${formStyles.otpGroup} `}
                >
                  <OtpInput
                    value={otp}
                    onChange={setOtp}
                    numInputs={4}
                    renderInput={(props) => (
                      <input {...props} className={formStyles.otpInput} />
                    )}
                    containerStyle={formStyles.otpField}
                  />
                  <div className={`${formStyles.optResend}`}>
                    <button
                      type="button"
                      disabled={!canResend}
                      className={`${commonStyles.bsBtn} ${commonStyles.btnLink}`}
                      onClick={handleResend}
                    >
                      Resend OTP
                    </button>
                    <Timer
                      duration={3 * 60}
                      resetTrigger={timerReset}
                      persistKey="otp_timer_end"
                      onComplete={() => setCanResend(true)}
                      icon="icon-timer"
                    />
                  </div>
                </li>
              </ul>
              {!isMobile && (
                <div className={formStyles.loginActionWrap}>
                  <button
                    type="submit"
                    className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin} ${loading ? commonStyles.btnLoader : ""}`}
                    disabled={loading}
                  >
                    Submit <span className="cm-loader"></span>{" "}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
        {isMobile && (
          <div className={formStyles.loginActionWrapMobile}>
            <button
              type="submit"
              form="otpForm"
              className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin} ${loading ? commonStyles.btnLoader : ""}`}
              disabled={loading}
            >
              Submit <span className="cm-loader"></span>{" "}
            </button>
          </div>
        )}
      </AuthLayout>
      <SnackBar
        type={snackBarType}
        message={message}
        showSnackBar={showSnackBar}
        onClose={onSnackBarCloseHandle}
      />
    </>
  );
}
