import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

// Optional: atur route mana saja yang perlu proteksi
export const config = {
  matcher: [
    // proteksi semua kecuali static files & API public
    "/((?!_next|.*\\..*|favicon.ico).*)",
  ],
};
