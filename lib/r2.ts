import { AwsClient } from "aws4fetch";

const accountId = process.env.R2_ACCOUNT_ID ?? "";
const accessKeyId = process.env.R2_ACCESS_KEY_ID ?? "";
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY ?? "";
const bucket = process.env.R2_BUCKET ?? "";

export const r2PublicUrl = (process.env.R2_PUBLIC_URL ?? "").replace(/\/$/, "");
export const isR2Configured = Boolean(accountId && accessKeyId && secretAccessKey && bucket && r2PublicUrl);

export async function presignUpload(key: string, contentType: string, size: number) {
  const client = new AwsClient({ accessKeyId, secretAccessKey, service: "s3", region: "auto" });
  const url = new URL(`https://${accountId}.r2.cloudflarestorage.com/${bucket}/${key}`);
  url.searchParams.set("X-Amz-Expires", "300");

  const headers = { "content-type": contentType, "cache-control": "public, max-age=31536000, immutable" };
  // Boyut da imzalanır; tarayıcı content-length başlığını kendisi gönderir.
  const signed = await client.sign(url.toString(), {
    method: "PUT",
    headers: { ...headers, "content-length": String(size) },
    aws: { signQuery: true, allHeaders: true },
  });

  return { uploadUrl: signed.url, publicUrl: `${r2PublicUrl}/${key}`, headers };
}
