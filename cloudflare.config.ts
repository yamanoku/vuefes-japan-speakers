import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "vuefes-japan-speakers",
    compatibilityDate: "2026-04-25",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./dist/server/index.js",
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: "404-page",
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
