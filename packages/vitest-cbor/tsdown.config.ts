import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    matchers: "src/matchers.ts",
    ["extend-expect"]: "src/extend-expect.ts",
  },
  format: ["cjs", "esm"],
  dts: true,
  attw: { profile: "node16" },
  publint: true,
  exports: true,
});
