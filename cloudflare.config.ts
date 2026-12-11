import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "portfolio",
		compatibilityDate: "2025-12-29",
		assets: {
			notFoundHandling: "404-page",
		},
	},
});
