import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;
    if (!passwordRegex.test(password)) {
      return NextResponse.json(
        {
          success: false,
          message: "Password does not meet security requirements.",
        },
        { status: 400 },
      );
    }

    // 1. Get the session cookie (set during OTP verification)
    const sessionValue = request.cookies.get("user_session")?.value;

    if (!sessionValue) {
      return NextResponse.json(
        { success: false, message: "Session expired. Please start over." },
        { status: 401 },
      );
    }

    const session = JSON.parse(sessionValue);

    console.log(
      session.token,
      "session.tokensession.tokensession.tokensession.tokensession.tokensession.token",
    );

    // 2. Call External API with Bearer Token
    const externalResponse = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}auth/set-password`,
      { password },
      {
        headers: {
          Authorization: `Bearer ${session.token}`, // Using token from cookie
        },
      },
    );

    // 3. Update the cookie to mark password as completed
    const updatedSession = { ...session, hasPassword: true };

    const response = NextResponse.json({
      success: true,
      message: "Password set successfully",
    });

    response.cookies.set("user_session", JSON.stringify(updatedSession), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 hours
    });

    response.cookies.set("user_authenticated", "true", {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 Hours
    });

    return response;
  } catch (error: any) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    console.error("Set Password Error:", error.response?.data || error.message);
    const status = error.response?.status || 500;
    const message =
      error.response?.data?.message || "Failed to update password";
    return NextResponse.json({ success: false, message }, { status });
  }
}
