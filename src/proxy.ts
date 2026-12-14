import { NextResponse, type NextRequest } from "next/server";
import { decideCheckinRoute, isCheckinApp } from "@/lib/app-mode";

const PRODUCTION_MARKETING_HOST = "www.thebirthwave.in";

/**
 * In marketing mode, mark non-production hosts (`localhost`, `*.vercel.app`,
 * apex/preview domains) with `X-Robots-Tag: noindex, nofollow`. In check-in mode
 * (`CLINIC_APP=checkin`), `/` opens the registration experience in place and
 * hides every marketing route behind a plain 404.
 */
export function proxy(request: NextRequest) {
  if (!isCheckinApp()) {
    const response = NextResponse.next();
    if (request.headers.get("host") !== PRODUCTION_MARKETING_HOST) {
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return response;
  }

  const decision = decideCheckinRoute(request.nextUrl.pathname);
  if (decision.action === "rewrite") {
    // Keep the query string: `/?kiosk=1` must reach the page as `?kiosk=1`.
    const target = request.nextUrl.clone();
    target.pathname = decision.to;
    return NextResponse.rewrite(target);
  }
  if (decision.action === "notfound") {
    return new NextResponse("Not found", {
      status: 404,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
