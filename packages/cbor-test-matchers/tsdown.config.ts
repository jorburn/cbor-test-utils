import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  publint: true,
  attw: { profile: "node16" },
  exports: { legacy: true },
});
