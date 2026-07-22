/**
 * Enterprise Common API Client
 * Wraps native fetch with logging, error normalization, retry logic, and interceptors.
 */

export interface ApiRequestOptions extends RequestInit {
  retries?: number;
  retryDelay?: number;
}

export class ApiError extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function request<T>(url: string, options: ApiRequestOptions = {}): Promise<T> {
  const { retries = 2, retryDelay = 1000, ...fetchOptions } = options;

  // Set default content type to JSON
  const headers = new Headers(fetchOptions.headers || {});
  if (!headers.has('Content-Type') && !(fetchOptions.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  fetchOptions.headers = headers;

  let attempt = 0;
  while (attempt <= retries) {
    try {
      // Request Interceptor / Logging
      console.log(`[API REQUEST] [Attempt ${attempt + 1}/${retries + 1}] ${fetchOptions.method || 'GET'} ${url}`);

      const response = await fetch(url, fetchOptions);

      // Response Interceptor
      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
        } catch {
          errorData = { error: 'Unknown server error' };
        }
        
        throw new ApiError(
          errorData.error || `HTTP error! Status: ${response.status}`,
          response.status,
          errorData
        );
      }

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return (await response.json()) as T;
      }
      
      // Return as text/blob if not JSON
      return (await response.text()) as unknown as T;

    } catch (error: any) {
      attempt++;
      
      const isNetworkError = error instanceof TypeError;
      const isServerError = error instanceof ApiError && error.status >= 500;
      
      // Retry on network errors or 5xx server errors
      if (attempt <= retries && (isNetworkError || isServerError)) {
        console.warn(`[API RETRY] Retrying in ${retryDelay}ms due to: ${error.message}`);
        await delay(retryDelay);
        continue;
      }

      // Final failure
      console.error(`[API ERROR] Final failure for ${fetchOptions.method || 'GET'} ${url}: ${error.message}`);
      throw error;
    }
  }

  throw new Error('API request failed after max retries.');
}

export const client = {
  get: <T>(url: string, options?: ApiRequestOptions) => 
    request<T>(url, { method: 'GET', ...options }),
    
  post: <T>(url: string, body?: any, options?: ApiRequestOptions) => 
    request<T>(url, { 
      method: 'POST', 
      body: body ? JSON.stringify(body) : undefined, 
      ...options 
    }),
    
  put: <T>(url: string, body?: any, options?: ApiRequestOptions) => 
    request<T>(url, { 
      method: 'PUT', 
      body: body ? JSON.stringify(body) : undefined, 
      ...options 
    }),
    
  delete: <T>(url: string, options?: ApiRequestOptions) => 
    request<T>(url, { method: 'DELETE', ...options })
};
