/**
 * Module: iOS Universal Links (Apple App Site Association)
 * Context: Served at gospel.ishverse.com/.well-known/apple-app-site-association.
 *
 * The IshGospel app claims `applinks:gospel.ishverse.com`. iOS opens these
 * links in the app only once this file names the app. It must be JSON, over
 * HTTPS, with no redirect and no file extension, so it is a route handler.
 * middleware.ts skips paths containing a dot, so nothing rewrites it.
 * Only the gospel host answers; other product sites get a 404.
 *
 * Exports:
 *   GET — returns the association JSON
 */

import { NextResponse } from "next/server";

const GOSPEL_HOST = "gospel.ishverse.com";

// <Apple team ID>.<bundle ID>, both public. Match app.json in ishgospel-frontend.
const APP_ID = "H6GC8CFN9R.com.ishgospel.app";

const ASSOCIATION = {
  applinks: {
    apps: [],
    details: [
      {
        appID: APP_ID,
        // Add /verify-email and /reset-password when the app has accounts.
        paths: ["/verse", "/verse/*"],
      },
    ],
  },
};

export function GET(request: Request) {
  const host = (request.headers.get("host") ?? "").split(":")[0];
  if (host !== GOSPEL_HOST) return new NextResponse(null, { status: 404 });

  return NextResponse.json(ASSOCIATION, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}
