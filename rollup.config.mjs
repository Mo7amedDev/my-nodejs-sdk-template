import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import json from "@rollup/plugin-json"; // ✅ Add this line
import dts from "rollup-plugin-dts";

export default [
  {
    input: "src/index.ts",
    output: [
      {
        file: "dist/sdk-template.cjs.js",
        format: "cjs",
      },
      {
        file: "dist/sdk-template.esm.js",
        format: "esm",
      },
      {
        file: "dist/sdk-template.umd.js",
        format: "umd",
        name: "MyChatbotSDK",
      },
    ],
    plugins: [
      resolve(),
      commonjs(),
      json(), // ✅ Add this plugin
      typescript({ tsconfig: "./tsconfig.json" }),
    ],
  },
  {
    // ✅ Type definitions build
    input: "src/index.ts",
    output: { file: "dist/types/index.d.ts", format: "es" },
    plugins: [dts()],
  },
];
