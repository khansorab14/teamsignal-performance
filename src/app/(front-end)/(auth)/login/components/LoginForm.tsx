"use client";
import formStyles from "@/app/components/form/form.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import InputField from "@/app/components/form/InputField";
import AuthLayout from "@/app/components/authLayout/AuthLayout";
import Link from "next/link";
import SnackBar from "@/app/components/snackBar/SnackBar";
import { useDeviceType } from "@/app/helpers/useDeviceType";
import { sendGAEvent } from "@next/third-parties/google";

export default function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showSnackBar, setShowSnackBar] = useState(false);
  const [snackBarType, setSnackBarType] = useState<
    "success" | "error" | "info"
  >("error");
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const { isMobile } = useDeviceType();

  const isFormValid = user.email.includes("@") && user.password.length > 0;

  const onSnackBarCloseHandle = () => {
    setShowSnackBar(false);
  };

  const onLogin = async () => {
    sendGAEvent({ event: "button_clicked", value: "Login" });
    try {
      setLoading(true);
      setShowSnackBar(false);
      // 1. Call your internal Next.js API route
      const res = await axios.post("/api/auth/login", user);

      if (res.status === 200) {
        console.log("Login successful", res.data);
        // 2. Refresh ensures the Header/Middleware picks up the new cookie
        localStorage.setItem("userToken", res.data.data.token);
        localStorage.setItem("user_name", res.data.data.user.displayName);
        localStorage.setItem("user_email", res.data.data.user.email);

        // Refresh to pick up new cookie
        router.refresh();

        // window.dispatchEvent(new Event("local-auth-change"));

        router.push("/assessments");
        // Button will stay disabled until page unmounts
      } else {
        // Handle unsuccessful response
        setShowSnackBar(true);
        setMessage(res.data?.message || "Login failed");
        setSnackBarType("error");
        setLoading(false);
      }
    } catch (error: unknown) {
      let message = "Login failed";
      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || message;
      }
      console.error(error);

      setShowSnackBar(true);
      setMessage(message);
      setSnackBarType("error");
      setLoading(false); // Only re-enable on error
    }
  };

  return (
    <>
      <AuthLayout
        title="Hello!"
        subtitle="Login yourself"
        description="Stop guessing what's holding you back. Get clear, actionable insights from those who work with you every day."
      >
        <div className={formStyles.formWrap}>
          <div className={formStyles.formHeadWrap}>
            <Link href="/" className={formStyles.logoWrap}>
              <Image
                src={"/images/logo-white.svg"}
                alt="logo"
                width={306}
                height={60}
              />
            </Link>
            <p className={formStyles.formHeadDescription}>
              Fill in details to login yourself with us.
            </p>
          </div>
          <div className={formStyles.formContentWrap}>
            <form
              id="loginForm"
              className={formStyles.form}
              onSubmit={(e) => {
                e.preventDefault();
                void onLogin();
              }}
            >
              <ul className={formStyles.form}>
                <li className={formStyles.formGroup}>
                  <InputField
                    type="email"
                    id="email"
                    label="Email ID"
                    placeholder="Enter Email address"
                    value={user.email}
                    onChange={(value) =>
                      setUser({ ...user, email: value.target.value })
                    }
                  />
                </li>
                <li className={formStyles.formGroup}>
                  <InputField
                    type="password"
                    id="newPassword"
                    label="Password"
                    placeholder="Enter Password"
                    passwordShowToggle={true}
                    value={user.password}
                    onChange={(value) =>
                      setUser({ ...user, password: value.target.value })
                    }
                  />
                </li>
              </ul>
              {!isMobile && (
                <div className={formStyles.loginActionWrap}>
                  <button
                    type="submit"
                    className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin} ${loading ? commonStyles.btnLoader : ""}`}
                    disabled={loading || !isFormValid}
                  >
                    Submit
                    {loading && <span className="cm-loader"></span>}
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
              form="loginForm"
              className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin} ${loading ? commonStyles.btnLoader : ""}`}
              disabled={loading || !isFormValid}
            >
              Submit
              {loading && <span className="cm-loader"></span>}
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
