import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "synai-main-website",
    entrypoint,
    compatibilityDate: "2026-12-31",
    assets: {
      directory: "./public",
      binding: "ASSETS",
      not_found_handling: "single-page-application"
    }
  }
});
