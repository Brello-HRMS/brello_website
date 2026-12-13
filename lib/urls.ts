export const DEFAULT_WEBAPP_URL =
  "http://brello-webapp.s3-website.ap-south-1.amazonaws.com";

export const DEFAULT_API_URL = "http://13.205.254.152:8000/api/v1";

export function getWebappUrl(): string {
  const raw = process.env.NEXT_PUBLIC_WEBAPP_URL || DEFAULT_WEBAPP_URL;
  return raw.replace(/\/+$/, "");
}

export function getApiUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL;
  return raw.replace(/\/+$/, "");
}

export function getLoginUrl(): string {
  return `${getWebappUrl()}/auth/login`;
}

export function getRegisterUrl(planId?: string | number): string {
  const base = `${getWebappUrl()}/auth/register`;
  return planId !== undefined && planId !== null && String(planId).trim() !== ""
    ? `${base}?plan_id=${encodeURIComponent(String(planId))}`
    : base;
}
