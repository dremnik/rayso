export const BASE_URL = {
  development: "http://localhost:3000",
  preview: `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`,
  production: `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`,
}[process.env.NEXT_PUBLIC_VERCEL_ENV || "development"] as string;
