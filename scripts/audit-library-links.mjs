import fs from "node:fs/promises";
import { libraryCatalogue } from "../content/library/catalogue.mjs";

const input = JSON.parse((await fs.readFile(new URL("../content/library/research.json", import.meta.url), "utf8")).replace(/^\uFEFF/, ""));
const urls = new Map();
for (const record of libraryCatalogue(input)) {
  if (record.sourceUrl && !urls.has(record.sourceUrl)) urls.set(record.sourceUrl, false);
  if (record.downloadUrl) urls.set(record.downloadUrl, true);
}

async function request(url, method) {
  for (let i = 0; i < 5; i++) {
    if (new URL(url).protocol !== "https:") throw Error("Non-HTTPS redirect");
    const response = await fetch(url, {
      method, redirect: "manual", signal: AbortSignal.timeout(8000),
      headers: method === "GET" ? { Range: "bytes=0-7" } : undefined,
    });
    if (![301, 302, 303, 307, 308].includes(response.status)) return response;
    const location = response.headers.get("location");
    await response.body?.cancel();
    if (!location) throw Error("Redirect without a destination");
    url = new URL(location, url).href;
  }
  throw Error("Redirect limit exceeded");
}

let failures = 0;
for (const [url, pdf] of urls) {
  try {
    let response = await request(url, "HEAD");
    const headOnlyUnsupported = [405, 501].includes(response.status);
    if (headOnlyUnsupported || (pdf && response.ok)) response = await request(url, "GET");
    if ([403, 429].includes(response.status)) {
      console.warn("Manual review", response.status, url);
    } else if (!response.ok) {
      failures++;
      console.error("Needs review", response.status, url);
    } else if (pdf) {
      const reader = response.body?.getReader();
      const packet = reader && await reader.read();
      await reader?.cancel();
      if (!response.headers.get("content-type")?.includes("application/pdf") || !Buffer.from(packet?.value ?? []).subarray(0, 5).equals(Buffer.from("%PDF-"))) {
        failures++;
        console.error("PDF signature or MIME mismatch", url);
      }
    }
    if (!pdf) await response.body?.cancel();
  } catch (error) {
    failures++;
    console.error("Needs review", error.message, url);
  }
  await new Promise((resolve) => setTimeout(resolve, 500));
}
console.log("Checked", urls.size, "distinct source URLs.");
process.exitCode = failures ? 1 : 0;
