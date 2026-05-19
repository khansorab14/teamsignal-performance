import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
  try {
    // 1. Get the stored registration details from cookies
    const cookieStore = await cookies();
    const email = cookieStore.get("registration_email")?.value;
    const name = cookieStore.get("registration_name")?.value;
    const teamId = cookieStore.get("temp_teamId")?.value;

    // 2. Validation: If cookies expired, the user must register again
    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Registration session expired. Please sign up again.",
        },
        { status: 401 },
      );
    }

    // 3. Call External API
    // Payload: { email, displayName } as per your requirement
    const externalResponse = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}auth/resend-otp`,
      {
        email: decodeURIComponent(email),
        displayName: name || "User",
        teamId: teamId || null,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 8000, // 8 second timeout to prevent "Pending" state
      },
    );

    // 4. Return success to the frontend
    return NextResponse.json({
      success: true,
      message: "OTP has been resent successfully.",
      data: externalResponse.data,
    });
  } catch (error: any) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    console.error("Resend OTP Error:", error.response?.data || error.message);

    // Handle Timeout
    if (error.code === "ECONNABORTED") {
      return NextResponse.json(
        {
          success: false,
          message: "Backend server is taking too long. Please try again.",
        },
        { status: 504 },
      );
    }

    const status = error.response?.status || 500;
    const message = error.response?.data?.message || "Failed to resend OTP";

    return NextResponse.json({ success: false, message }, { status });
  }
}

export function GET() {
  return new NextResponse(null, {
    status: 405,
    headers: { Allow: "POST" },
  });
}
