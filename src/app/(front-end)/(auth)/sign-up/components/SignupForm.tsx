"use client";
import formStyles from "@/app/components/form/form.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import InputField from "@/app/components/form/InputField";
import AuthLayout from "@/app/components/authLayout/AuthLayout";
import { useDeviceType } from "@/app/helpers/useDeviceType";
import SnackBar from "@/app/components/snackBar/SnackBar";

interface UserState {
  email: string;
  name: string;
  token: string;
}

interface SignupFormProps {
  initialEmail?: string;
  initialName?: string;
}

export default function SignupForm({
  initialEmail = "",
  initialName = "",
}: SignupFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showSnackBar, setShowSnackBar] = useState(false);
  const [snackBarType, setSnackBarType] = useState<
    "success" | "error" | "info"
  >("error");
  const [user, setUser] = useState<UserState>({
    email: initialEmail,
    name: initialName,
    token: "",
  });

  const onSnackBarCloseHandle = () => {
    setShowSnackBar(false);
  };

  useEffect(() => {
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2)
        return decodeURIComponent(parts.pop()?.split(";").shift() || "");
    };

    const savedEmail = getCookie("temp_email");
    const savedName = getCookie("temp_name");

    if (savedEmail || savedName) {
      setUser((prev) => ({
        ...prev,
        email: savedEmail || prev.email,
        name: savedName || prev.name,
        // REMOVED: token: savedToken logic (it's httpOnly, JS can't see it)
      }));
    }
  }, []);

  const isFormValid = user.email.includes("@") && user.name.length > 0;

  // localStorage.setItem("temp_name", user.name);
  useEffect(() => {
    if (typeof window !== "undefined" && user.name) {
      localStorage.setItem("user_name", user.name);
    }
  }, [user.name]);

  const onRegister = async () => {
    try {
      setLoading(true);
      // const res = await axios.post('/api/auth/register', user);

      const res = await axios.post("/api/auth/register", {
        name: user.name,
        email: user.email,
      });
      if (res.data.success) {
        // alert("Login successful");
        console.log("Login successful", res.data);
        setShowSnackBar(true);
        setMessage(res.data.message || "Registration successful");
        setSnackBarType("success");
        setTimeout(() => {
          localStorage.setItem("user_email", user.email);
          localStorage.setItem("user_name", user.name);
          router.push("/verify-otp");
        }, 1000);
      } else {
        setShowSnackBar(true);
        setMessage(res.data.message || "Signup failed");
        setSnackBarType("error");
        setLoading(false);
      }
    } catch (error: unknown) {
      let message = "Signup failed";
      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || message;
      }
      console.error(error);
      console.log(message);
      setShowSnackBar(true);
      setMessage(message);
      setSnackBarType("error");
      setLoading(false);
    }
  };

  const { isMobile } = useDeviceType();

  return (
    <>
      <AuthLayout
        title="Hello!"
        subtitle="Register yourself"
        description="Stop guessing what's holding you back. Get clear, actionable insights from those who work with you every day."
      >
        <div className={formStyles.formWrap}>
          <div className={formStyles.formHeadWrap}>
            <div className={formStyles.logoWrap}>
              <Image
                src={"/images/logo-white.svg"}
                alt="logo"
                width={306}
                height={60}
              />
            </div>
            <p className={formStyles.formHeadDescription}>
              Fill in details to register yourself with us.
            </p>
          </div>
          <div className={formStyles.formContentWrap}>
            <form
              id="signupForm"
              className={formStyles.form}
              onSubmit={(e) => {
                e.preventDefault();
                void onRegister();
              }}
            >
              <ul className={formStyles.form}>
                <li className={formStyles.formGroup}>
                  <InputField
                    type="text"
                    id="name"
                    label="Name"
                    placeholder="Enter Name"
                    disabled
                    showVerified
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
                    disabled
                    showVerified
                    placeholder="Enter Email address"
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
              form="signupForm"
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
        message={message}
        type={snackBarType}
        showSnackBar={showSnackBar}
        onClose={onSnackBarCloseHandle}
      />
    </>
  );
}
