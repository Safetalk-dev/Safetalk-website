import release from "@/data/apk-release.json";

export interface ApkRelease {
  version: string;
  buildNumber: number;
  fileName: string;
  sizeBytes: number;
  sha256: string;
  builtAt: string;
}

export const apkRelease = release as ApkRelease;

/** Site-relative path served from `public/releases`. */
export const apkDownloadPath = `/releases/${apkRelease.fileName}`;

/** Checksum published beside the APK. */
export const apkChecksumPath = `${apkDownloadPath}.sha256`;

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return "Size pending";
  const megabytes = bytes / (1024 * 1024);
  if (megabytes >= 1) return `${megabytes.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function formatReleaseDate(iso: string): string {
  if (!iso) return "Not published yet";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Not published yet";
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
