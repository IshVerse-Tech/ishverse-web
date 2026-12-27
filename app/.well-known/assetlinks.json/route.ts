/**
 * Module: Android App Links (Digital Asset Links)
 * Context: Served at gospel.ishverse.com/.well-known/assetlinks.json.
 *
 * The IshGospel app claims /verse, /verify-email and /reset-password on
 * gospel.ishverse.com (intent filters in its app.json). Android opens those
 * links in the app only once this file names the app and its signing
 * certificate. It must be JSON, over HTTPS, with no redirect.
 * middleware.ts skips paths containing a dot, so nothing rewrites it.
 * Only the gospel host answers; other product sites get a 404.
 *
 * Exports:
 *   GET — returns the asset links JSON
 */

import { NextResponse } from "next/server";

const GOSPEL_HOST = "gospel.ishverse.com";

// Both public. The fingerprint is Google Play's app signing key, not the EAS
// upload key: Play Console → IshGospel → App signing → Digital Asset Links.
const PACKAGE_NAME = "com.ishgospel.app";
const PLAY_SIGNING_SHA256 =
  "A8:6E:45:65:23:05:76:A9:07:71:8D:0F:4D:17:00:02:22:FE:01:BF:70:F8:A3:F3:92:44:FF:B7:77:D8:16:0F";

const ASSET_LINKS = [
  {
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: PACKAGE_NAME,
      sha256_cert_fingerprints: [PLAY_SIGNING_SHA256],
    },
  },
];

export function GET(request: Request) {
  const host = (request.headers.get("host") ?? "").split(":")[0];
  if (host !== GOSPEL_HOST) return new NextResponse(null, { status: 404 });

  return NextResponse.json(ASSET_LINKS, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}
