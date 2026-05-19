"use client";
import formStyles from "@/app/components/form/form.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import InputField from "@/app/components/form/InputField";
import AuthLayout from "@/app/components/authLayout/AuthLayout";
import Link from "next/link";
import SnackBar from "@/app/components/snackBar/SnackBar";
import { useDeviceType } from "@/app/helpers/useDeviceType";

export default function TeamSignupForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({
    email: "",
    name: "",
    teamName: "",
  });
  const [message, setMessage] = useState("");
  const [showSnackBar, setShowSnackBar] = useState(false);
  const [snackBarType, setSnackBarType] = useState<
    "success" | "error" | "info"
  >("error");

  const onSnackBarCloseHandle = () => {
    setShowSnackBar(false);
  };

  const { isMobile } = useDeviceType();

  useEffect(() => {
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2)
        return decodeURIComponent(parts.pop()?.split(";").shift() || "");
    };

    const savedEmail = getCookie("temp_email");
    const savedTeamName = getCookie("temp_teamName");

    if (savedEmail || savedTeamName) {
      setUser((prev) => ({
        ...prev,
        email: savedEmail || prev.email,
        teamName: savedTeamName || prev.teamName,
        // REMOVED: token: savedToken logic (it's httpOnly, JS can't see it)
      }));
    }
  }, []);

  const isFormValid =
    user.email.includes("@") &&
    user.name.length > 0 &&
    user.teamName.length > 0;

  const onFormSubmit = async () => {
    try {
      setLoading(true);
      setShowSnackBar(false);

      const res = await axios.post("/api/auth/team-member-register", {
        name: user.name,
        email: user.email,
        teamName: user.teamName,
      });

      if (res.data.success) {
        console.log("Login successful", res.data);

        setShowSnackBar(true);
        setMessage(res.data.message || "Registration successful");
        setSnackBarType("success");
        setTimeout(() => {
          localStorage.setItem("user_email", user.email);
          localStorage.setItem("user_name", user.name);

          router.push("/verify-otp");
          return;
        }, 1000);
      } else {
        setShowSnackBar(true);
        setMessage(res.data.message || "Signup failed");
        setSnackBarType("error");
        setLoading(false);
      }
    } catch (error) {
      let message = "Registration failed";

      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || message;
      }

      console.error(error);

      setShowSnackBar(true);
      setMessage(message);
      setSnackBarType("error");

      setLoading(false);
    }
  };

  return (
    <>
      <AuthLayout
        title="Hello!"
        subtitle="Register with your team now."
        description="Stop guessing what's holding you back. Get clear, actionable insights from those who work with you every day."
        // showHeader={true}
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
              Fill in details to register yourself with us.
            </p>
          </div>
          <div className={formStyles.formContentWrap}>
            <form
              id="teamSignupForm"
              className={formStyles.form}
              onSubmit={(e) => {
                e.preventDefault();
                void onFormSubmit();
              }}
            >
              <ul className={formStyles.form}>
                <li className={formStyles.formGroup}>
                  <InputField
                    type="text"
                    id="teamName"
                    label="Team Name"
                    placeholder="Enter Team Name"
                    value={user.teamName}
                    disabled
                    showVerified
                    onChange={(value) =>
                      setUser({ ...user, teamName: value.target.value })
                    }
                  />
                </li>
                <li className={formStyles.formGroup}>
                  <InputField
                    type="text"
                    id="name"
                    label="Name"
                    placeholder="Enter Name"
                    value={user.name}
                    onChange={(value) =>
                      setUser({ ...user, name: value.target.value })
                    }
                  />
                </li>
                <li className={formStyles.formGroup}>
                  <InputField
                    type="email"
                    id="email"
                    label="Email ID"
                    placeholder="Enter Email address"
                    disabled
                    showVerified
                    value={user.email}
                    onChange={(value) =>
                      setUser({ ...user, email: value.target.value })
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
                    <span className="cm-loader"></span>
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
              form="teamSignupForm"
              className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin} ${loading ? commonStyles.btnLoader : ""}`}
              disabled={loading || !isFormValid}
            >
              Submit
              <span className="cm-loader"></span>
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
