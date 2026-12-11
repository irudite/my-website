import { defineConfig } from "vitest/config";

// Components live in .js files but contain JSX, which Vite only parses by default in .jsx.
export default defineConfig({
  oxc: {
    include: /src\/.*\.js$/,
    exclude: /node_modules/,
    lang: "jsx",
    jsx: { runtime: "automatic" },
  },
  test: {
    include: ["src/**/*.test.js"],
  },
});
