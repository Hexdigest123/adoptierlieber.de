import { bindings, defineConfig } from "cf/config";

export default defineConfig(({ mode }) => {
	const staging = mode === "staging";
	const local = mode === "development" || mode === "test";

	return {
		worker: {
			name: staging ? "adoptierlieber-web-staging" : "adoptierlieber-web",
			compatibilityDate: "2026-08-14",
			compatibilityFlags: ["nodejs_als"],
			workersDev: false,
			previewUrls: false,
			domains: staging
				? ["staging.adoptierlieber.de"]
				: ["adoptierlieber.de", "www.adoptierlieber.de"],
			observability: {
				enabled: false,
				headSamplingRate: 1,
				logs: { enabled: true, headSamplingRate: 1, persist: true, invocationLogs: true },
				traces: { enabled: false, headSamplingRate: 1, persist: true },
			},
			env: {
				ASSETS: bindings.assets(),
				BASIC_AUTH_USER: staging && bindings.text("staging"),
				BASIC_AUTH_PASSWORD: staging && bindings.secret(),
				PUBLIC_API_URL:
					!local &&
					bindings.text(
						staging ? "https://api.staging.adoptierlieber.de" : "https://api.adoptierlieber.de",
					),
				PUBLIC_TURNSTILE_SITE_KEY: !local && bindings.text("0x4AAAAAAFSl1zboe_x5xMIF"),
			},
		},
	};
});
