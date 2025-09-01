export { auth as middleware } from "next-auth";

export const config = {
  matcher: ["/dashboard/:path*", "/orders/:path*", "/stats/:path*"]
};
