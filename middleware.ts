import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  // 1. Define your secret User/Pass here
  const validUser = "revive";
  const validPass = "benoni";

  // 2. Check if the user is trying to log in
  const basicAuth = req.headers.get("authorization");

  if (basicAuth) {
    const authValue = basicAuth.split(" ")[1];
    // Decode the "user:pass" from Base64
    const [user, pwd] = atob(authValue).split(":");

    // 3. If they match, let them in!
    if (user === validUser && pwd === validPass) {
      return NextResponse.next();
    }
  }

  // 4. If not logged in, block them and ask for password
  return new NextResponse("Auth Required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Secure Area"',
    },
  });
}

// This tells Next.js to run this check on EVERY page
export const config = {
  matcher: "/:path*",
};