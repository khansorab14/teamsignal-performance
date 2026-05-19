import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const session = request.cookies.get("user_session")?.value;
  if (!session)
    return NextResponse.json({ authenticated: false }, { status: 401 });

  const user = JSON.parse(session);
  return NextResponse.json({
    authenticated: true,
    name: user.name,
    email: user.email,
    token: user.token,
    profileImage: user.profileImage,
  });
}
