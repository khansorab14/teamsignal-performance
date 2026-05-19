import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // 1. Call External API
    const externalResponse = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}auth/login`,
      {
        email,
        password,
        countryCode: "91",
      },
    );

    const apiData = externalResponse.data;

    // 2. Map the specific response structure to our session object
    // Path: apiData.data.user.displayName and apiData.data.token
    const userSession = {
      name: apiData.data.user.displayName || "User",
      email: apiData.data.user.email,
      userId: apiData.data.user.id,
      token: apiData.data.token,
      profileImage: apiData.data.user.profileImageUrl,
      verified: true,
      hasPassword: true,
    };

    // 3. Prepare the Success Response
    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      data: apiData.data,
    });

    // 4. Set the user_session cookie (httpOnly - not accessible to JavaScript)
    response.cookies.set("user_session", JSON.stringify(userSession), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 Hours
    });

    // 5. Set a second cookie for client-side detection (not httpOnly)
    response.cookies.set("user_authenticated", "true", {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 Hours
    });

    return response;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Login Error:", error.response?.data || error.message);

    const status = error.response?.status || 500;
    const message =
      error.response?.data?.message || "Invalid email or password";

    return NextResponse.json({ success: false, message }, { status });
  }
}

export function GET() {
  return new NextResponse(null, {
    status: 405,
    headers: { Allow: "POST" },
  });
}
