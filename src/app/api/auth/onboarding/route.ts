import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const sessionCookie = request.cookies.get("user_session");

    if (!sessionCookie) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const session = JSON.parse(sessionCookie.value);

    const token = session.token;

    const externalResponse = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}team-complete/complete`,
      body,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return NextResponse.json({
      success: true,
      data: externalResponse.data,
    });
  } catch (error: any) {
    console.error("Onboarding Error:", error.response?.data || error.message);

    return NextResponse.json(
      {
        success: false,
        message:
          error.response?.data?.message ||
          "Something went wrong while submitting onboarding",
      },
      { status: error.response?.status || 500 },
    );
  }
}

export function GET() {
  return new NextResponse(null, {
    status: 405,
    headers: { Allow: "POST" },
  });
}
