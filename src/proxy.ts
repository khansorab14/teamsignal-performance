import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

async function isValidInviteToken(token: string) {
  try {
    console.log(token, "Validating Token:", token);
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}auth/validate-invite-token`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      },
    );

    const result = await response.json();
    console.log(result, "API Hit an result come");
    return result.success === true;
  } catch (error) {
    console.error("Token validation API error:", error);
    return false;
  }
}

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // const response = await proxy(request);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-current-path", request.nextUrl.pathname);

  if (pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  const token = request.nextUrl.searchParams.get("token");
  const secret = new TextEncoder().encode(process.env.NEXTAUTH_JWT_SECRET);
  // const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'your-secret-key');
  // console.log(token, 'Proxy Token')

  // const isInviteRoute = patshname.startsWith('/sign-up') || pathname.startsWith('/team-signup');

  if (pathname.startsWith("/sign-up") && token) {
    const isValid = await isValidInviteToken(token);

    console.log(isValid, "Token SignUp:", token);

    if (!isValid) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      const { payload } = await jwtVerify(token, secret);

      console.log(payload, "payloadpayloadpayloadpayloadpayloadpayload");

      const response = NextResponse.redirect(new URL("/sign-up", request.url));

      const cookieOptions = {
        httpOnly: false,
        path: "/",
        secure: process.env.NODE_ENV === "production", // Add this
        maxAge: 600,
      };

      if (payload.email)
        response.cookies.set(
          "temp_email",
          payload.email as string,
          cookieOptions,
        );
      if (payload.name)
        response.cookies.set(
          "temp_name",
          payload.name as string,
          cookieOptions,
        );

      response.cookies.set("temp_auth_token", token, {
        ...cookieOptions,
        httpOnly: true,
      });

      console.log(payload, "payloadpayloadpayloadpayloadpayload");
      return response;
    } catch (err) {
      console.log("err", err);
    }
  }

  if (pathname.startsWith("/team-signup") && token) {
    const isValid = await isValidInviteToken(token);

    console.log(isValid, "Token Team SignUp:", token);

    if (!isValid) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      const { payload } = await jwtVerify(token, secret);

      console.log(payload, "payloadpayloadpayloadpayloadpayloadpayload");

      const response = NextResponse.redirect(
        new URL("/team-signup", request.url),
      );

      const cookieOptions = {
        httpOnly: false,
        path: "/",
        secure: process.env.NODE_ENV === "production", // Add this
        maxAge: 600,
      };

      if (payload.email)
        response.cookies.set(
          "temp_email",
          payload.email as string,
          cookieOptions,
        );
      if (payload.teamName)
        response.cookies.set(
          "temp_teamName",
          payload.teamName as string,
          cookieOptions,
        );
      if (payload.teamId)
        response.cookies.set(
          "temp_teamId",
          payload.teamId as string,
          cookieOptions,
        );

      response.cookies.set("temp_auth_token", token, {
        ...cookieOptions,
        httpOnly: true,
      });

      console.log(payload, "payloadpayloadpayloadpayloadpayload");
      return response;
    } catch (err) {
      console.log("err", err);
    }
  }

  // 1. Get both potential cookies
  const registrationCookie = request.cookies.get("registration_email")?.value;
  const sessionCookie = request.cookies.get("user_session")?.value;

  const authRoutes = ["/sign-up", "/team-signup", "/login"];

  if (sessionCookie && authRoutes.some((route) => pathname.startsWith(route))) {
    // If user is already logged in, redirect them to the home/dashboard page
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 2. Define Route Categories
  const protectedRoutes = [
    "/assessment",
    "/result",
    "/set-password",
    "/onboarding",
    "/band-result",
    "/profile",
  ];
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route),
  );

  const isVerifyOtpRoute = pathname.startsWith("/verify-otp");
  // const isAuthRoute = pathname.startsWith('/sign-up') || pathname.startsWith('/login');

  if (pathname.startsWith("/band-result")) {
    const lastSubmission = request.cookies.get("last_submission_id")?.value;

    if (lastSubmission) {
      // If the submission cookie exists, allow the request to proceed
      // WITHOUT checking for a sessionCookie
      return NextResponse.next();
    } else {
      // ONLY if there is no submission cookie, redirect to leader-signal
      return NextResponse.redirect(new URL("/leader-signal", request.url));
    }
  }

  // --- LOGIC A: PROTECTED ROUTES (/assessment, /result) ---
  // If trying to access protected routes without a full session, kick to sign-up
  if (isProtectedRoute && !sessionCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // --- LOGIC B: PREVENT DIRECT HIT ON /verify-otp ---
  // If trying to access /verify-otp without having just submitted the registration email
  if (isVerifyOtpRoute && !registrationCookie && !sessionCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // --- LOGIC C: PREVENT AUTH PAGES IF ALREADY LOGGED IN ---
  // If user has a full session, don't let them go back to sign-up or verify-otp
  // if ((isAuthRoute || isVerifyOtpRoute) && sessionCookie) {
  //   return NextResponse.redirect(new URL('/assessment', request.url));
  // }

  // if (pathname === '/assessment' && sessionCookie) {
  //   const user = JSON.parse(sessionCookie);
  //   if (!user.hasPassword) {
  //     // If they verified OTP but didn't set a password, force them back
  //     return NextResponse.redirect(new URL('/set-password', request.url));
  //   }
  // }

  // --- LOGIC C: AUTH REDIRECTS (The 307 Fix) ---
  if (sessionCookie) {
    // If user has a session but NO password yet, let them go to /set-password
    const user = JSON.parse(sessionCookie);
    if (!user.hasPassword) {
      if (pathname === "/set-password") return NextResponse.next();

      // If they are on Login/Signup/Verify-OTP but have a session, force them to set password
      // if (isAuthRoute || isVerifyOtpRoute) {
      //   return NextResponse.redirect(new URL('/set-password', request.url));
      // }
    }
    // else {
    // If user is FULLY logged in (hasPassword: true), keep them away from auth pages
    // if (isAuthRoute || isVerifyOtpRoute || pathname === '/set-password') {
    //   return NextResponse.redirect(new URL('/assessments', request.url));
    // }
    // }
  }

  return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images (public images folder)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|images).*)",
  ],
};
