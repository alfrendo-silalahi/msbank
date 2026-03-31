import { crypto } from "@std/crypto/crypto";
import { encodeHex } from "@std/encoding/hex";

export async function hash(message: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return encodeHex(hash);
}
