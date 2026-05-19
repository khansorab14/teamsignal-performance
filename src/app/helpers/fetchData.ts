/**
 * A generic fetch utility for API calls.
 * @template T The expected shape of the data returned by the API.
 * @param endpoint The API path or full URL.
 * @returns A promise that resolves to the data object of type T.
 */
import { notFound } from 'next/navigation';

export async function fetchData<T>(endpoint: string, token?:string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
  
  try {

    const url = new URL(`${process.env.NEXT_PUBLIC_BASE_URL}${endpoint}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        // Add Authorization headers here if needed
      },
    });

    // 1. Handle 404 - Not Found
    if (response.status === 404) {
      notFound(); // This triggers the closest not-found.tsx page
    }

    // 2. Handle 500 - Server Error
    if (response.status >= 500) {
      // Throwing here will trigger the closest error.tsx (Server Error) page
      throw new Error("Internal Server Error");
    }

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status} - ${response.statusText}`);
    }

    const result = await response.json();

    // If your API wraps data in a { "data": ... } object, return result.data
    // Otherwise, return the result directly.
    return result.data ?? result; 
    
  } catch (error) {
    console.error(`Fetch error for ${endpoint}:`, error);
    throw error;
  }
}