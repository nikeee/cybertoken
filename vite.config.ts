import { defineConfig } from "vite-plus";

export default defineConfig({
	pack: {
		entry: ["src/index.ts", "src/cli.ts"],
		target: "esnext",
	},
	fmt: {
		ignorePatterns: ["*.md"],
		arrowParens: "avoid",
	},
});
