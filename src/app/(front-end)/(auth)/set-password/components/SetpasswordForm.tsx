"use client";
import formStyles from "@/app/components/form/form.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import InputField from "@/app/components/form/InputField";
import AuthLayout from "@/app/components/authLayout/AuthLayout";
import SnackBar from "@/app/components/snackBar/SnackBar";
import { useDeviceType } from "@/app/helpers/useDeviceType";

export default function SetpasswordForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [showSnackBar, setShowSnackBar] = useState(false);
  const [snackBarType, setSnackBarType] = useState<
    "success" | "error" | "info"
  >("error");

  const validatePassword = (password: string) => {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;
    return regex.test(password);
  };

  const isFormValid =
    user.password.length >= 6 && user.password === user.confirmPassword;

  const onSnackBarCloseHandle = () => {
    setShowSnackBar(false);
  };

  const onSubmit = async () => {
    try {
      setLoading(true);
      setShowSnackBar(false);
      const res = await axios.post("/api/auth/set-password", {
        password: user.password,
      });

      if (res.data.success) {
        console.log("Password set successfully");
        setShowSnackBar(true);
        setMessage(res.data.message || "Password set successfully");
        setSnackBarType("success");
        setTimeout(() => {
          router.push("/registeration-success");
        }, 1000); // Delay to show the message
      } else {
        setShowSnackBar(true);
        setMessage(res.data.message || "Something went wrong");
        setSnackBarType("error");
        setLoading(false);
      }
    } catch (error: any) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const message = error.response?.data?.message || "Something went wrong";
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
            <h2 className={formStyles.logoWrap}>
              <Image
                src={"/images/logo-white.svg"}
                alt="logo"
                width={306}
                height={60}
              />
            </h2>
            <p className={formStyles.formHeadDescription}>
              Fill in details to register yourself with us.
            </p>
          </div>
          <div className={formStyles.formContentWrap}>
            <form
              id="passwordForm"
              className={formStyles.form}
              onSubmit={(e) => {
                e.preventDefault();
                void onSubmit();
              }}
            >
              <ul className={formStyles.form}>
                <li className={formStyles.formGroup}>
                  <InputField
                    type="password"
                    id="newPassword"
                    label="New Password"
                    placeholder="Enter Password"
                    value={user.password}
                    onChange={(value) =>
                      setUser({ ...user, password: value.target.value })
                    }
                    passwordShowToggle={true}
                  />
                  {user.password && !validatePassword(user.password) && (
                    <p className={formStyles.formGroupText}>
                      Password must be 6+ characters with a capital letter,
                      number, and symbol.
                    </p>
                  )}
                </li>
                <li className={formStyles.formGroup}>
                  <InputField
                    type="password"
                    id="confirmPassword"
                    label="Confirm Password"
                    placeholder="Enter Confirm Password"
                    value={user.confirmPassword}
                    onChange={(value) =>
                      setUser({ ...user, confirmPassword: value.target.value })
                    }
                    passwordShowToggle={true}
                  />
                  {user.confirmPassword !== "" &&
                    user.password !== user.confirmPassword && (
                      <p className={formStyles.formGroupText}>
                        Password does not match
                      </p>
                    )}
                </li>
              </ul>
              {!isMobile && (
                <div className={formStyles.loginActionWrap}>
                  <button
                    type="submit"
                    className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin} ${loading ? commonStyles.btnLoader : ""}`}
                    disabled={loading || !isFormValid}
                  >
                    Submit <span className="cm-loader"></span>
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
              form="passwordForm"
              className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${commonStyles.btnLogin} ${loading ? commonStyles.btnLoader : ""}`}
              disabled={loading || !isFormValid}
            >
              Submit <span className="cm-loader"></span>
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
