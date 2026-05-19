import { NextResponse } from "next/server";

export async function POST() {
  try {
    const response = NextResponse.json({
      success: true,
      message: "Logged out successfully",
    });

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
      maxAge: 0, // Immediately expires the cookie
    };

    response.cookies.set("user_session", "", cookieOptions);
    response.cookies.set("teamId", "", cookieOptions);
    response.cookies.set("registration_email", "", cookieOptions);
    response.cookies.set("assessmentId", "", cookieOptions);

    response.cookies.set("temp_name", "", cookieOptions);
    response.cookies.set("temp_teamId", "", cookieOptions);
    response.cookies.set("temp_teamName", "", cookieOptions);
    response.cookies.set("temp_email", "", cookieOptions);
    response.cookies.set("temp_auth_token", "", cookieOptions);
    response.cookies.set("registration_auth_token", "", cookieOptions);

    // 1. Clear the user session cookie
    response.cookies.set("user_session", "", {
      httpOnly: true,
      expires: new Date(0), // Set expiration to the past
      path: "/",
    });

    // 2. Clear the client-readable authentication cookie
    response.cookies.set("user_authenticated", "", {
      httpOnly: false,
      expires: new Date(0),
      path: "/",
    });

    // 3. Clear any other temporary cookies
    response.cookies.set("registration_email", "", {
      httpOnly: true,
      expires: new Date(0),
      path: "/",
    });

    // Clear the teamId cookie
    response.cookies.set("teamId", "", {
      path: "/",
      maxAge: 0,
    });

    // Clear the assessmentId cookie
    response.cookies.set("assessmentId", "", {
      path: "/",
      maxAge: 0,
    });

    response.cookies.set("temp_name", "", {
      path: "/",
      maxAge: 0,
    });

    response.cookies.set("temp_teamId", "", {
      path: "/",
      maxAge: 0,
    });

    response.cookies.set("temp_teamName", "", {
      path: "/",
      maxAge: 0,
    });

    response.cookies.set("temp_email", "", {
      path: "/",
      maxAge: 0,
    });

    response.cookies.set("temp_auth_token", "", {
      path: "/",
      maxAge: 0,
    });

    response.cookies.set("registration_auth_token", "", {
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Logout failed" },
      { status: 500 },
    );
  }
}

export function GET() {
  return new NextResponse(null, {
    status: 405,
    headers: { Allow: "POST" },
  });
}
