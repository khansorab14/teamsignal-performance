"use client";

import AuthLayout from "@/app/components/authLayout/AuthLayout";

import InputField from "@/app/components/form/InputField";
import formStyles from "@/app/components/form/form.module.scss";
import commonStyles from "@/app/components/style.module.scss";
import { useEffect, useState } from "react";

import SnackBar from "@/app/components/snackBar/SnackBar";
import Card from "@/app/components/cards/Card";
import { useDeviceType } from "@/app/helpers/useDeviceType";
import lytProfileStyles from "./profileLayout.module.scss";

export type UserStatus = "ACTIVE" | "INACTIVE" | "PENDING" | "SUSPENDED";

export interface UserProfile {
  id?: string;
  email: string;
  displayName: string;
  /** DOB and Gender are nullable as they may not be provided during initial signup */
  dateOfBirth?: string | null;
  gender?: string | null;
  profileImageUrl?: string | null;
}

interface ProfileFormProps {
  userSession: string;
}
function ProfileForm({ userSession }: ProfileFormProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [profileData, setProfileData] = useState<UserProfile | null>(null);
  const [editState, setEditState] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [showSnackBar, setShowSnackBar] = useState(false);
  const [snackBarType, setSnackBarType] = useState<
    "success" | "error" | "info"
  >("error");
  const { isMobile } = useDeviceType();

  // Helper to get token from userSession or localStorage
  const getUserToken = (): string | null => {
    // First try localStorage
    const localToken = localStorage.getItem("userToken");
    if (localToken) {
      console.log("✅ Token found in localStorage");
      return localToken;
    }

    // Try userSession prop directly (it might be a JWT token string)
    if (userSession) {
      try {
        // Check if userSession is a JWT token string
        if (typeof userSession === "string" && userSession.startsWith("ey")) {
          console.log("✅ userSession is a JWT token string");

          return userSession;
        }

        // Try to parse as JSON
        const session =
          typeof userSession === "string"
            ? JSON.parse(userSession)
            : userSession;
        if (session?.token) {
          console.log("✅ Token found in parsed userSession");
          return session.token;
        }
      } catch (error) {
        console.log("userSession is not JSON, treating as token:", error);
        // If it's not JSON and not empty, use it as token
        if (typeof userSession === "string") {
          return userSession;
        }
      }
    }

    console.warn("❌ No token found in localStorage or userSession");
    return null;
  };

  useEffect(() => {
    const fetchProfileData = async () => {
      // GET TOKEN FROM userSession OR localStorage
      const userToken = getUserToken();

      const userEmail = localStorage.getItem("user_email");
      const userName = localStorage.getItem("user_name");

      // PREFILL FROM LOCAL STORAGE FIRST
      setProfileData({
        email: userEmail || "",
        displayName: userName || "",
      });

      // IF NO TOKEN STOP HERE
      if (!userToken) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}users/me`,
          {
            headers: {
              Authorization: `Bearer ${userToken}`,
            },
          },
        );

        const result = await response.json();

        console.log("PROFILE API RESPONSE =>", result);

        // UPDATE WITH API DATA IF AVAILABLE
        if (result?.success && result?.data) {
          const pData = result.data;

          setProfileData({
            email: pData?.email || userEmail || "",
            displayName: pData?.displayName || userName || "",
          });
        } else {
          console.warn("API returned unsuccessful response or no data");
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const onSnackBarCloseHandle = () => {
    setShowSnackBar(false);
  };

  const editHandle = () => {
    setEditState(true);
  };

  const handleUpdate = async () => {
    console.log("=== HANDLE UPDATE CALLED ===");

    const userToken = getUserToken();
    console.log(
      "Token retrieved:",
      userToken ? `${userToken.substring(0, 20)}...` : "null",
    );

    if (!userToken || !profileData) {
      console.warn("❌ No userToken found or profileData missing");
      setShowSnackBar(true);
      setMessage("No authentication token found. Please login again.");
      setSnackBarType("error");
      return;
    }

    if (!profileData.displayName.trim()) {
      console.warn("❌ Display name is empty");
      setShowSnackBar(true);
      setMessage("Display name cannot be empty");
      setSnackBarType("error");
      return;
    }

    setIsUpdating(true);

    try {
      setShowSnackBar(false);

      const updatePayload = {
        displayName: profileData.displayName,
      };

      console.log("📤 Sending PATCH request to /api/auth/profile");
      console.log("Payload:", updatePayload);
      console.log("Authorization:", `Bearer ${userToken.substring(0, 20)}...`);

      const response = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify(updatePayload),
      });

      console.log("📥 Response Status:", response.status);

      const result = await response.json();

      console.log("📋 API Response:", result);

      if (result?.success) {
        console.log("✅ Update successful");
        localStorage.setItem("user_name", profileData.displayName);

        setProfileData((prev) =>
          prev ? { ...prev, displayName: profileData.displayName } : null,
        );

        setEditState(false);
        setShowSnackBar(true);
        setMessage("Profile updated successfully!");
        setSnackBarType("success");
      } else {
        console.log("❌ API returned success: false");
        setShowSnackBar(true);
        setMessage(result?.message || "Failed to update profile");
        setSnackBarType("error");
      }
    } catch (error: any) {
      console.error("❌ FETCH ERROR:", error);

      setShowSnackBar(true);
      setMessage(error?.message || "Failed to update profile");
      setSnackBarType("error");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <AuthLayout
        subtitle={`Hello ${profileData?.displayName}! `}
        description="Everything about you, in one place. Keep your information updated and let others see the best version of you."
        variant="column-loggedin"
      >
        <Card
          typCard="typOnboarding"
          className={lytProfileStyles.lytProfileCard}
        >
          <div className={formStyles.formContentWrap}>
            <form className={`${formStyles.form} ${formStyles.editLayout}`}>
              <ul
                className={`${formStyles.stapperForm} ${formStyles.columnView}`}
              >
                <li className={formStyles.formGroup}>
                  <InputField
                    type="email"
                    id="email"
                    label="Email ID"
                    placeholder="Enter Email address"
                    value={profileData?.email || ""}
                    disabled
                  />
                </li>
                <li className={formStyles.formGroup}>
                  <InputField
                    type="text"
                    id="name"
                    label="Display Name"
                    placeholder="Enter Email address"
                    value={profileData?.displayName || ""}
                    disabled={!editState}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    onChange={(e: any) =>
                      setProfileData((prev) =>
                        prev ? { ...prev, displayName: e.target.value } : null,
                      )
                    }
                  />
                </li>
              </ul>
              {!isMobile && (
                <div className={formStyles.loginActionWrap}>
                  {editState ? (
                    <button
                      type="button"
                      className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${formStyles.submitActionBtn}`}
                      onClick={handleUpdate}
                      disabled={isUpdating}
                    >
                      {isUpdating ? "Saving..." : "Submit"}
                    </button>
                  ) : (
                    <button
                      onClick={editHandle}
                      className={`${commonStyles.bsBtn} ${commonStyles.btnSecondary} ${commonStyles.btnInverse} ${formStyles.submitActionBtn}`}
                    >
                      Edit Details
                    </button>
                  )}
                </div>
              )}
            </form>
          </div>
        </Card>
        {isMobile && (
          <div className={lytProfileStyles.lytProfileActionWrap}>
            {editState ? (
              <button
                type="button"
                className={`${formStyles.loginActionBtn} ${commonStyles.bsBtn} ${commonStyles.btnPrimary} ${lytProfileStyles.lytProfileActionBtn} `}
                onClick={handleUpdate}
                disabled={isUpdating}
              >
                {isUpdating ? "Saving..." : "Submit"}
              </button>
            ) : (
              <button
                onClick={editHandle}
                className={`${commonStyles.bsBtn} ${commonStyles.btnSecondary} ${commonStyles.btnInverse} ${lytProfileStyles.lytProfileActionBtn} ${lytProfileStyles.lytProfileActionEditBtn}`}
              >
                Edit Details
              </button>
            )}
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

export default ProfileForm;
