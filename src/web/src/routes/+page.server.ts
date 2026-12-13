import { fail } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { isTurnstileRejection, TURNSTILE_FIELD } from "$lib/turnstile";

export const actions: Actions = {
	contact: async ({ request, fetch }) => {
		const data = await request.formData();
		const name = String(data.get("name") ?? "").trim();
		const email = String(data.get("email") ?? "")
			.trim()
			.toLowerCase();
		const message = String(data.get("message") ?? "").trim();
		const website = String(data.get("website") ?? "").trim();
		const privacy = data.get("privacy") === "on";

		const values = { name, email, message };

		// privacy consent is mandatory (DSGVO); honeypot is forwarded as-is (API drops bots)
		if (!name || !email || !message || !privacy) {
			return fail(400, { contactError: true, contactValues: values });
		}

		const turnstileToken = String(data.get(TURNSTILE_FIELD) ?? "");
		const response = await fetch("/api/contact", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ name, email, message, website, turnstileToken }),
		});

		if (!response.ok) {
			if (await isTurnstileRejection(response)) {
				return fail(403, { contactError: "captcha" as const, contactValues: values });
			}
			return fail(response.status === 429 ? 429 : 502, {
				contactError: true,
				contactValues: values,
			});
		}

		return { contactSuccess: true };
	},
};
