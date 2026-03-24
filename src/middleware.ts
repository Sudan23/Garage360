import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    // Admin & Owner only routes
    if (path.startsWith("/admin")) {
      if (token?.role !== "ADMIN" && token?.role !== "OWNER") {
        return NextResponse.rewrite(new URL("/unauthorized", req.url))
      }
    }

    // Role-based logic for inventory
    if (path.startsWith("/inventory")) {
      // Allow Owner, Admin, Manager, Mechanic
      if (token?.role === "CASHIER" || token?.role === "CUSTOMER") {
        return NextResponse.rewrite(new URL("/unauthorized", req.url))
      }
    }
  },
  {
    callbacks: {
      authorized: ({ req, token }) => {
        // Require auth for these paths
        if (
          req.nextUrl.pathname.startsWith("/admin") ||
          req.nextUrl.pathname.startsWith("/dashboard") ||
          req.nextUrl.pathname.startsWith("/inventory") ||
          req.nextUrl.pathname.startsWith("/job-order")
        ) {
          return !!token
        }
        return true
      },
    },
  }
)

export const config = {
  matcher: [
    // "/admin/:path*", temporarily disabled for UI verification
    "/dashboard/:path*",
    "/inventory/:path*",
    "/job-order/:path*"
  ]
}
