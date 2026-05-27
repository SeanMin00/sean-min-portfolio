const fallbackSiteUrl = "https://your-domain.vercel.app";

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
}

