import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { PHASE_PRODUCTION_BUILD } from "next/constants.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default function config(phase) {
  // Cloudflare は npm の postbuild を通さず next build を直接実行するため、書き出しの後処理はここで行う
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.MANAPICK_EMAIL_OFF_HOOK) {
    process.env.MANAPICK_EMAIL_OFF_HOOK = "1";
    process.once("exit", (code) => {
      if (code !== 0 || !fs.existsSync("out/index.html")) return;
      try {
        execFileSync(process.execPath, ["scripts/email-off.mjs"], { stdio: "inherit" });
      } catch (error) {
        console.error("email-off を実行できなかった（ページはそのまま公開できる）", error.message);
      }
    });
  }
  return nextConfig;
}
