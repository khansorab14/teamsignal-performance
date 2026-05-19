import { cookies } from 'next/headers';

/**
 * Sends a POST request and stores a specific piece of the response in cookies.
 * @template T The expected response shape.
 * @template B The request body shape.
 * @param endpoint The API path.
 * @param body The data to send.
 * @param cookieKey The name of the cookie to create.
 * @param dataPath An optional key to extract a nested value from the response for the cookie.
 */
export async function postAndStoreData<T, B>(
  endpoint: string,
  body: B,
  cookieKey: string,
  dataPath?: keyof T 
): Promise<T> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`POST Error: ${response.status} ${response.statusText}`);
    }

    const result: T = await response.json();

    // Determine what value to store in the cookie
    // If dataPath is provided (e.g., 'token'), it saves result.token
    // Otherwise, it stringifies the whole object
    const rawValue = dataPath ? result[dataPath] : result;
    const cookieValue = typeof rawValue === 'string' 
      ? rawValue 
      : JSON.stringify(rawValue);

    // Save to Cookies (Server-side)
    const cookieStore = await cookies();
    cookieStore.set(cookieKey, cookieValue, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 24, // 1 day default
    });

    return result;
  } catch (error) {
    console.error(`POST & Store error for ${endpoint}:`, error);
    throw error;
  }
}