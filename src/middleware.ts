import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/lib/jwt";

// Define public routes that don't require authentication (excluding login page)
const publicRoutes = ["/api/auth/login"];

// Define static file patterns that should be allowed
const staticFilePatterns = [
  "/_next",
  "/favicon.ico",
  "/public",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".ico",
  ".css",
  ".js",
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow static files and Next.js internal routes
  if (
    staticFilePatterns.some(
      (pattern) => pathname.startsWith(pattern) || pathname.includes(pattern)
    )
  ) {
    return NextResponse.next();
  }

  // Get the token from cookies
  const token = request.cookies.get("token")?.value;
  console.log(token, "token");

  // Handle login page specifically
  if (pathname === "/auth/login") {
    // If user has a valid token, redirect them away from login page
    if (token) {
      const payload = await verifyToken(token);
      if (payload) {
        console.log(
          "User with valid token trying to access login page, redirecting to home"
        );
        return NextResponse.redirect(new URL("/", request.url));
      }
      // If token is invalid, clear it and allow login page access
      else {
        const response = NextResponse.next();
        response.cookies.delete("token");
        return response;
      }
    }
    // If no token, allow login page access
    return NextResponse.next();
  }

  // Allow other public routes
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // For protected routes, check authentication
  // If no token, redirect to login
  if (!token) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  // Verify the token
  const payload = await verifyToken(token);
  console.log(payload, "payload", Boolean(payload));
  // If token is invalid or expired, redirect to login
  if (!payload) {
    // Clear the invalid token
    const response = NextResponse.redirect(new URL("/auth/login", request.url));
    response.cookies.delete("token");
    return response;
  }

  return NextResponse.next();
}

// Configure which routes the middleware should run on
export const config = {
  // Match all routes except static files and API routes that should be public
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (authentication routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api/auth|_next/static|_next/image|favicon.ico|public).*)",
  ],
};
