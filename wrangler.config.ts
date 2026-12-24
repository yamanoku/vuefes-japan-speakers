import { defineWranglerConfig } from "wrangler/experimental-config";

// vuerend は cf が自動セットアップできない。ビルド成果物の場所と alias だけここに残す。
export default defineWranglerConfig({
  assetsDirectory: "./dist/client",
  alias: {
    "@vuerend/core": "./node_modules/@vuerend/core/dist/runtime.mjs",
  },
});
