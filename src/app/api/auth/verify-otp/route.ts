import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const { otp } = await request.json();

    // 1. Get the existing email cookie
    const registrationEmail = request.cookies.get("registration_email")?.value;
    const registrationName = request.cookies.get("registration_name")?.value;

    if (!registrationEmail) {
      return NextResponse.json(
        { success: false, message: "Session expired. Please register again." },
        { status: 400 },
      );
    }

    const decodedEmail = decodeURIComponent(registrationEmail);

    // 2. Call External API
    const externalResponse = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}auth/verify-otp`,
      {
        email: decodedEmail,
        otp: otp,
        type: "REGISTRATION",
      },
    );

    // Extract the data from your external API response structure
    // externalResponse.data contains { success: true, data: { userId, token }, ... }
    const { userId, token } = externalResponse.data.data;

    // 3. Create the consolidated User Object
    const userSession = {
      name: registrationName || "User",
      email: decodedEmail,
      userId: userId,
      token: token,
      verified: true,
    };

    // 4. Initialize the response
    const response = NextResponse.json({
      success: true,
      message: "OTP verified and session saved",
      data: externalResponse.data.data,
    });

    // 5. Save the object to a cookie named "user_session"
    response.cookies.set("user_session", JSON.stringify(userSession), {
      httpOnly: true, // Secure: cannot be accessed by client-side JS
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24, // Valid for 24 hours
    });

    // Optional: Clear the temporary registration_email cookie now that it's in the object
    response.cookies.delete("registration_email");
    response.cookies.delete("registration_name");

    return response;
  } catch (error: any) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const status = error.response?.status || 500;
    const message = error.response?.data?.message || "Verification failed";
    return NextResponse.json({ success: false, message }, { status });
  }
}
