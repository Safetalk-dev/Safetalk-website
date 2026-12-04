import QRCode from "qrcode";
import { apkDownloadPath } from "@/lib/release";

export const runtime = "nodejs";

/**
 * Renders the QR code for the current site's APK link.
 *
 * Building the URL from the request instead of a hard-coded domain keeps the
 * code correct on preview deployments and custom domains.
 */
export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const host = forwardedHost ?? request.headers.get("host") ?? requestUrl.host;
  const protocol = forwardedProto ?? requestUrl.protocol.replace(":", "");
  const origin = `${protocol}://${host}`;

  const svg = await QRCode.toString(`${origin}${apkDownloadPath}`, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
    width: 384,
    color: {
      dark: "#142421",
      light: "#ffffff",
    },
  });

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
