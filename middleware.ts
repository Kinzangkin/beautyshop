import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;

  // Redirect pengguna yang belum login jika mengakses halaman yang memerlukan auth
  const protectedPaths = ["/cart", "/checkout", "/orders"];
  const isProtected = protectedPaths.some((p) => pathname.startsWith(p));

  if (!session && isProtected) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Redirect pengguna yang belum login jika mengakses halaman admin
  if (!session && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Tolak akses ke /admin jika bukan ADMIN
  if (session && pathname.startsWith("/admin") && session.user.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/cart", "/checkout/:path*", "/orders/:path*"],
};
