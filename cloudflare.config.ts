import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "claimmosaic-docs",
		compatibilityDate: "2026-12-01",
		// Custom domain lives in config so deploys never drop it.
		domains: ["docs.claimmosaic.com"],
		// Serve only on the custom domain (no duplicate workers.dev copy of the docs).
		workersDev: false,
		// Serve Starlight's 404 page for unknown URLs instead of an empty 404.
		assets: {
			notFoundHandling: "404-page",
		},
		observability: {
			enabled: true,
			headSamplingRate: 1,
			logs: {
				enabled: true,
				headSamplingRate: 1,
				persist: true,
				invocationLogs: true,
			},
			traces: {
				enabled: false,
				persist: true,
				headSamplingRate: 1,
			},
		},
	},
});
