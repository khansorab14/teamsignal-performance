import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { cookies } from "next/headers";

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email } = body;

    // 1. Get the cookie correctly
    const cookieStore = await cookies(); // In Next.js 15+ this is async
    const tempAuthToken = cookieStore.get("temp_auth_token")?.value;

    // 1. Call the external API
    // Note: Mapping 'name' to 'displayName' as per your previous requirements
    if (!tempAuthToken) {
      return NextResponse.json(
        {
          success: false,
          message:
            "No temporary token found in cookies. Please restart the sign-up process.",
        },
        { status: 401 },
      );
    }

    const externalResponse = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}auth/register`,
      {
        email: email,
        displayName: name,
        token: tempAuthToken,
      },
      {
        headers: {
          // ADD THIS: Most APIs expect the token in the header
          Authorization: `Bearer ${tempAuthToken}`,
          "Content-Type": "application/json",
        },
      },
    );

    const data = externalResponse.data;

    // 2. Initialize the response
    const response = NextResponse.json({
      success: true,
      message: "Registration successful",
      data: data,
    });

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 10,
    };

    // response.cookies.set("user_authenticated", "true", {
    //   httpOnly: false,
    //   secure: process.env.NODE_ENV === "production",
    //   sameSite: "strict",
    //   path: "/",
    //   maxAge: 60 * 60 * 24, // 24 Hours
    // });

    response.cookies.set("registration_email", email, cookieOptions);
    response.cookies.set("registration_name", name, cookieOptions);
    response.cookies.set(
      "registration_auth_token",
      tempAuthToken,
      cookieOptions,
    );

    response.cookies.delete("temp_auth_token");
    response.cookies.delete("temp_email");
    response.cookies.delete("temp_name");

    if (data.token) {
      response.cookies.set("auth_token", data.token, {
        ...cookieOptions,
        sameSite: "strict",
      });
    }

    return response;
  } catch (error: unknown) {
    console.error("Route Error:", error);

    let status = 500;
    let message = "Internal Server Error";

    if (axios.isAxiosError(error)) {
      status = error.response?.status || 500;
      message = error.response?.data?.message || error.message;
    }

    return NextResponse.json({ success: false, message }, { status });
  }
}

export function GET() {
  return new NextResponse(null, {
    status: 405,
    headers: { Allow: "POST" },
  });
}
