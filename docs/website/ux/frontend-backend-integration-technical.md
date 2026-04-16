# Technical Guide: Frontend–Backend Integration

## 1. API Utility Setup
- Create `src/utils/api.ts` in the frontend.
- Use `fetch` or `Axios` for HTTP requests.
- Set backend base URL via environment variable (`NEXT_PUBLIC_API_URL`).
- Example:
  ```ts
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  export async function fetcher<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const res = await fetch(`${BASE_URL}${endpoint}`, { ...options });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
  ```

## 2. Data Fetching
- Use API utility to fetch data from backend endpoints (products, categories, cart, user).
- Fetch data in React components using hooks (`useEffect`, `useSWR`, etc.) or server components.
- Example:
  ```ts
  // Fetch products
  const products = await fetcher<Product[]>("/api/products");
  ```

## 3. Authentication
- Send login/register requests to backend (`POST /api/auth/login`).
- Store JWT token or session cookie securely.
- Include token in Authorization header for protected API calls.
- Example:
  ```ts
  fetcher('/api/orders', { headers: { Authorization: `Bearer ${token}` } });
  ```

## 4. Cart & Checkout
- Add/remove/update cart items via backend API (`POST /api/cart`, `DELETE /api/cart/:id`).
- Send order data to backend for checkout.
- Sync cart state between frontend and backend.

## 5. Error Handling
- Catch errors from API utility and display user-friendly messages.
- Example:
  ```ts
  try {
    const products = await fetcher<Product[]>("/api/products");
  } catch (error) {
    setError(error.message);
  }
  ```

## 6. Security
- Use HTTPS for all API calls in production.
- Store tokens in httpOnly cookies if possible.
- Validate all data on backend before processing.

## 7. Environment Management
- Use `.env` files to manage API URLs and secrets.
- Example:
  ```env
  NEXT_PUBLIC_API_URL=https://your-backend-url.com
  ```

## 8. Testing Integration
- Test API endpoints with tools like Postman or Insomnia.
- Write integration tests in frontend to verify data flow.

---

**Summary:**
- The frontend communicates with the backend via HTTP requests using a shared API utility.
- Authentication, cart, and product data are managed through secure API calls.
- Error handling, environment management, and testing ensure reliability and maintainability.
