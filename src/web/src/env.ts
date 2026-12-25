import { defineEnvVars } from "@sveltejs/kit/env";

const optional = (value: string | undefined) => value;

export const variables = defineEnvVars({
	BASIC_AUTH_USER: { schema: optional },
	BASIC_AUTH_PASSWORD: { schema: optional },
	PROXY_SECRET: { schema: optional },
	PUBLIC_API_URL: { public: true, schema: optional },
	PUBLIC_TURNSTILE_SITE_KEY: { public: true, schema: optional },
});
