export const origin = "https://www.souferg.com.br";
// Enable indexing only after the store owner approves launch, never on previews.
export const released =
  process.env.VERCEL_ENV === "production" &&
  process.env.FERG_INDEXING === "true";
