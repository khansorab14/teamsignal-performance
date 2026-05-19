import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // 1. Parse the body from the client request
    const body = await request.json();
    const { teamId, assessmentId, questionId, selectedAnswerIds } = body;

    // 2. Validate the required fields
    if (!teamId || !assessmentId || !questionId || !selectedAnswerIds) {
      return NextResponse.json(
        { error: "Missing required fields in payload" },
        { status: 400 },
      );
    }

    /** * 3. Forward the data to your actual backend/database.
     * Replace the URL with your internal API endpoint.
     */
    const BACKEND_URL = `${process.env.NEXT_PUBLIC_BASE_URL}assessments/save-answer`;

    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // 'Authorization': `Bearer ${request.headers.get('Authorization')}` // Forward auth if needed
      },
      body: JSON.stringify({
        teamId,
        assessmentId,
        questionId,
        selectedAnswerIds,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || "Failed to save answer to backend" },
        { status: response.status },
      );
    }

    // 4. Return success to the client
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("API_ROUTE_ERROR:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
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
