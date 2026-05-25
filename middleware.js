import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;

    // If accessing /dashboard and not admin, redirect to home
    if (req.nextUrl.pathname.startsWith("/dashboard")) {
      if (!token?.isAdmin) {
        return NextResponse.redirect(new URL("/", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      // Allow middleware to run even for unauthenticated users
      // (so we can redirect them ourselves)
      authorized: () => true,
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*"],
};
