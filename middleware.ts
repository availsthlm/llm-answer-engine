import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(_request: NextRequest) {
  const response = NextResponse.next();

  // Add Content-Security-Policy header to only allow embedding from specified domains
  response.headers.set(
    "Content-Security-Policy",
    "frame-ancestors https://chef.se https://ewymsu.availsthlm.se http://127.0.0.1:5500/"
  );

  return response;
}

// Make the matcher more specific to your needs
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public/).*)",
  ],
};
