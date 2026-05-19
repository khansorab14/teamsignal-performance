import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email } = body;

    const cookieStore = await cookies();
    const tempAuthToken = cookieStore.get("temp_auth_token")?.value;
    // CRITICAL: Ensure the cookie name matches exactly what was set in proxy.ts
    const tempTeamId = cookieStore.get("temp_teamId")?.value;

    if (!tempAuthToken) {
      return NextResponse.json(
        { success: false, message: "Session expired." },
        { status: 401 },
      );
    }

    // 1. Call external API with a TIMEOUT
    const externalResponse = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}auth/register`,
      {
        email: email,
        displayName: name,
        teamId: tempTeamId, // Backend likely needs the UUID ID, not the name
        token: tempAuthToken,
      },
      {
        headers: {
          Authorization: `Bearer ${tempAuthToken}`,
          "Content-Type": "application/json",
        },
        timeout: 5000, // 10 seconds timeout - stops the "Pending" hang
      },
    );

    const data = externalResponse.data;

    const response = NextResponse.json({
      success: true,
      message: "Registration successful",
      data: data,
    });

    // 2. Cookie Management
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 15, // 15 mins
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

    // 3. Cleanup
    response.cookies.delete("temp_auth_token");
    // response.cookies.delete("temp_teamId");
    response.cookies.delete("temp_email");

    return response;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Route Error:", error.message);

    // Handle Timeout specifically
    if (error.code === "ECONNABORTED") {
      return NextResponse.json(
        { success: false, message: "Backend server took too long to respond." },
        { status: 504 },
      );
    }

    const status = error.response?.status || 500;
    const message = error.response?.data?.message || "Internal Server Error";
    return NextResponse.json({ success: false, message }, { status });
  }
}

export function GET() {
  return new NextResponse(null, {
    status: 405,
    headers: { Allow: "POST" },
  });
}
